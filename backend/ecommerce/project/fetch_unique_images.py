"""
Downloads unique real product images from dummyjson.com and assigns a distinct
local image file to every product in the DB that currently shares a duplicate image.
"""
import json
import os
import sys
import urllib.request
from collections import defaultdict
from urllib.parse import urlparse

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "project.settings")

import django

django.setup()

from django.conf import settings
from app.models import Product

CATEGORY_MAP = {
    "Electronics": ["mobile-accessories", "tablets", "laptops", "mens-watches", "womens-watches"],
    "Phones": ["smartphones", "mobile-accessories"],
    "Shoes": ["mens-shoes", "womens-shoes"],
    "Handbags": ["womens-bags", "womens-jewellery"],
    "Cosmetics": ["beauty", "skin-care"],
    "Skincare": ["skin-care", "beauty"],
    "Fragrance": ["fragrances"],
    "Accessories": ["sunglasses", "womens-jewellery", "mens-watches", "womens-watches"],
    "Fashion": ["mens-shirts", "womens-dresses", "tops"],
    "Kids Fashion": ["tops", "womens-dresses", "mens-shirts"],
    "Home & Living": ["home-decoration", "kitchen-accessories", "furniture"],
}


def fetch_catalog():
    req = urllib.request.Request(
        "https://dummyjson.com/products?limit=200",
        headers={"User-Agent": "NOVA-Ecommerce-Seeder/1.0"},
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
    return payload.get("products", [])


def download_image(url, dest_path):
    req = urllib.request.Request(
        url, headers={"User-Agent": "NOVA-Ecommerce-Seeder/1.0"}
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        data = resp.read()
    if len(data) < 500:
        raise ValueError(f"Image too small ({len(data)} bytes) for {url}")
    with open(dest_path, "wb") as f:
        f.write(data)


def main():
    media_dir = os.path.join(settings.MEDIA_ROOT, "products")
    os.makedirs(media_dir, exist_ok=True)

    print("Fetching catalog from dummyjson.com...")
    remote_products = fetch_catalog()
    print(f"Fetched {len(remote_products)} remote products.")

    # Pool strictly ONE thumbnail per DISTINCT remote product (no alternate angles!)
    by_remote_cat = defaultdict(list)
    for rp in remote_products:
        rcat = rp.get("category", "")
        thumb = rp.get("thumbnail")
        if thumb:
            by_remote_cat[rcat].append((rp["id"], thumb))

    # Build a flat fallback pool
    all_remote_images = []
    for rcat, entries in by_remote_cat.items():
        all_remote_images.extend(entries)

    used_images = set()
    used_remote_ids = set()
    updated = 0
    skipped_unique = 0

    products = list(Product.objects.all().order_by("id"))

    for product in products:
        current_img = product.image.name if product.image else ""
        # Keep the 13 original non-dummyjson studio photos untouched
        is_original = (
            current_img
            and not os.path.basename(current_img).startswith("nova_p")
            and current_img not in used_images
            and os.path.exists(os.path.join(settings.MEDIA_ROOT, current_img))
        )
        if is_original:
            used_images.add(current_img)
            skipped_unique += 1
            continue

        # Find an unused DISTINCT remote product matching this category
        preferred_cats = CATEGORY_MAP.get(product.category, [])
        chosen = None
        for rcat in preferred_cats:
            for rid, url in by_remote_cat.get(rcat, []):
                if rid not in used_remote_ids:
                    chosen = (rid, url)
                    break
            if chosen:
                break

        # Fallback to any unused DISTINCT remote product
        if not chosen:
            for rid, url in all_remote_images:
                if rid not in used_remote_ids:
                    chosen = (rid, url)
                    break

        if not chosen:
            print(f"WARN: No unused remote product left for {product.id}: {product.name}")
            continue

        rid, url = chosen
        ext = os.path.splitext(urlparse(url).path)[1].lower() or ".webp"
        if ext not in {".jpg", ".jpeg", ".png", ".webp"}:
            ext = ".webp"
        filename = f"uniq_p{product.id}_r{rid}{ext}"
        rel_path = f"products/{filename}"
        abs_path = os.path.join(media_dir, filename)

        try:
            download_image(url, abs_path)
            product.image = rel_path
            product.save(update_fields=["image"])
            used_remote_ids.add(rid)
            used_images.add(rel_path)
            updated += 1
        except Exception as exc:
            print(f"FAIL: Product {product.id} ({url}): {exc}")

    # Final uniqueness audit
    all_imgs = [p.image.name for p in Product.objects.all()]
    unique_imgs = set(all_imgs)
    missing = [
        p.id
        for p in Product.objects.all()
        if not p.image or not os.path.exists(p.image.path)
    ]

    print(f"Kept original studio images: {skipped_unique}")
    print(f"Downloaded & assigned DISTINCT product images: {updated}")
    print(f"Unique remote product IDs used: {len(used_remote_ids)}")
    print(f"Total products: {len(all_imgs)} | Unique images: {len(unique_imgs)} | Missing files: {len(missing)}")


if __name__ == "__main__":
    main()
