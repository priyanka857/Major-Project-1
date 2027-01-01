"""
Syncs every downloaded dummyjson product (`uniq_p*_r<REMOTE_ID>.*`) so its
name, brand, description, price, rating, stock, and category match its exact photo.
"""
import json
import os
import re
import sys
import urllib.request
from decimal import Decimal

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "project.settings")

import django

django.setup()

from app.models import Product

REMOTE_TO_LOCAL_CAT = {
    "smartphones": "Phones",
    "mobile-accessories": "Electronics",
    "laptops": "Electronics",
    "tablets": "Electronics",
    "mens-watches": "Accessories",
    "womens-watches": "Accessories",
    "sunglasses": "Accessories",
    "womens-jewellery": "Accessories",
    "womens-bags": "Handbags",
    "mens-shoes": "Shoes",
    "womens-shoes": "Shoes",
    "beauty": "Cosmetics",
    "skin-care": "Skincare",
    "fragrances": "Fragrance",
    "mens-shirts": "Fashion",
    "womens-dresses": "Fashion",
    "tops": "Kids Fashion",
    "home-decoration": "Home & Living",
    "kitchen-accessories": "Home & Living",
    "furniture": "Home & Living",
    "groceries": "Home & Living",
    "sports-accessories": "Accessories",
    "motorcycle": "Accessories",
    "vehicle": "Accessories",
}

PATTERN = re.compile(r"uniq_p\d+_r(\d+)\.")


def main():
    req = urllib.request.Request(
        "https://dummyjson.com/products?limit=200",
        headers={"User-Agent": "NovaKart-Sync/1.0"},
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        remote_products = json.loads(resp.read().decode("utf-8")).get("products", [])

    by_id = {rp["id"]: rp for rp in remote_products}
    print(f"Loaded {len(by_id)} remote product records.")

    updated = 0
    for product in Product.objects.all().order_by("id"):
        filename = os.path.basename(product.image.name) if product.image else ""
        match = PATTERN.search(filename)
        if not match:
            continue

        rid = int(match.group(1))
        rp = by_id.get(rid)
        if not rp:
            print(f"WARN: Remote id {rid} not found for product {product.id}")
            continue

        product.name = rp["title"][:200]
        product.brand = (rp.get("brand") or rp.get("category", "NovaKart").replace("-", " ").title())[:200]
        product.category = REMOTE_TO_LOCAL_CAT.get(rp.get("category", ""), product.category)
        product.description = rp.get("description") or product.description
        product.price = Decimal(str(round(float(rp.get("price", product.price)), 2)))
        rating_val = max(0.0, min(5.0, float(rp.get("rating", product.rating))))
        product.rating = Decimal(str(round(rating_val, 1)))
        product.countInStock = max(0, int(rp.get("stock", product.countInStock)))
        product.numReviews = len(rp.get("reviews") or []) or product.numReviews
        product.save()
        updated += 1

    print(f"Synced {updated} products to match their exact downloaded photo!")
    print("Total products:", Product.objects.count())
    cats = sorted(set(Product.objects.values_list("category", flat=True)))
    for c in cats:
        print(f"  {c}: {Product.objects.filter(category=c).count()}")


if __name__ == "__main__":
    main()
