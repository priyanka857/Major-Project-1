"""
Safely loads all 110 products from fixtures/products.json into a fresh DB
(even when no auth_user rows exist yet, avoiding FK errors).
"""
import json
import os
import sys
from decimal import Decimal

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "project.settings")

import django

django.setup()

from django.contrib.auth.models import User
from app.models import Product


def main():
    if Product.objects.count() > 0:
        print(f"Skipping seed: {Product.objects.count()} products already exist.")
        return

    fixture_path = os.path.join(
        os.path.dirname(os.path.abspath(__file__)), "fixtures", "products.json"
    )
    with open(fixture_path, "r", encoding="utf-8") as f:
        records = json.load(f)

    admin = User.objects.filter(is_staff=True).first()
    created = 0

    for entry in records:
        fields = entry.get("fields", {})
        Product.objects.create(
            user=admin,
            name=fields.get("name"),
            image=fields.get("image") or "",
            brand=fields.get("brand"),
            category=fields.get("category"),
            description=fields.get("description"),
            price=Decimal(str(fields.get("price", "0.00"))),
            countInStock=int(fields.get("countInStock", 0)),
            rating=Decimal(str(fields.get("rating", "0.0"))),
            numReviews=int(fields.get("numReviews", 0)),
        )
        created += 1

    print(f"Loaded {created} products into database successfully!")


if __name__ == "__main__":
    main()
