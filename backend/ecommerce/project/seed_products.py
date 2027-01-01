"""
Idempotent product seeder: ensures every category has at least 10 realistic products.
Run from project root:
    python seed_products.py
"""
import os
import sys
from decimal import Decimal

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "project.settings")

import django

django.setup()

from django.contrib.auth.models import User
from app.models import Product

CATALOG = {
    "Accessories": {
        "image": "products/sunglases.png",
        "items": [
            ("Aviator Classic Polarized Sunglasses", "Ray-Ban", "139.99", 28, "4.8", 64),
            ("UV400 Cat-Eye Sunglasses", "Vogue", "69.99", 42, "4.5", 31),
            ("Minimalist Stainless Watch Strap", "Fossil", "29.99", 55, "4.4", 19),
            ("Retro Round Frame Blue-Light Glasses", "Lenskart", "44.99", 60, "4.6", 48),
            ("Genuine Leather Slim Card Wallet", "Tommy Hilfiger", "49.99", 36, "4.7", 52),
            ("Tortoiseshell Wayfarer Shades", "Carrera", "94.99", 22, "4.6", 27),
            ("Gold-Tone Hoop Earrings Set", "Accessorize", "24.99", 70, "4.3", 23),
            ("Reversible Classic Dress Belt", "Allen Solly", "34.99", 40, "4.5", 35),
            ("Silk Print Neck Scarf", "Zara", "39.99", 30, "4.4", 18),
        ],
    },
    "Cosmetics": {
        "image": "products/lipstick.jpg",
        "items": [
            ("Velvet Matte Liquid Lipstick - Rose", "MAC", "21.99", 80, "4.7", 74),
            ("Long-Wear Satin Lipstick - Nude", "Maybelline", "12.99", 110, "4.5", 89),
            ("Waterproof Lengthening Mascara", "L'Oreal", "15.99", 95, "4.6", 62),
            ("Flawless Matte Compact Powder", "Lakme", "14.49", 85, "4.4", 51),
            ("HD Precision Gel Eyeliner", "Nykaa", "9.99", 120, "4.5", 66),
            ("Dewy Blush & Highlighter Duo", "Benefit", "32.99", 45, "4.8", 43),
            ("12-Shade Neutral Eyeshadow Palette", "Huda Beauty", "49.99", 30, "4.9", 57),
            ("Tinted Lip Balm SPF 15 - Berry", "Clinique", "18.99", 75, "4.6", 39),
            ("Full-Coverage Liquid Foundation", "Estee Lauder", "42.99", 38, "4.7", 48),
        ],
    },
    "Electronics": {
        "image": "products/headphones.jpg",
        "items": [
            ("True Wireless Earbuds Pro", "Sony", "179.99", 34, "4.7", 92),
            ("Bluetooth Portable Party Speaker", "JBL", "129.99", 28, "4.6", 68),
            ("Smart Fitness Band OLED", "Xiaomi", "49.99", 65, "4.5", 84),
            ("Compact Mechanical Keyboard RGB", "Logitech", "139.99", 22, "4.8", 55),
            ("Ergonomic Wireless Mouse", "Logitech", "59.99", 48, "4.7", 71),
            ("USB-C 100W Fast Charging Hub", "Anker", "64.99", 50, "4.6", 44),
            ("Ultra HD 4K Action Camera", "GoPro", "329.99", 16, "4.9", 63),
            ("20000mAh Fast Power Bank", "Samsung", "44.99", 70, "4.6", 59),
        ],
    },
    "Fashion": {
        "image": "products/denim_jacket.jpg",
        "items": [
            ("Slim Fit Cotton Chino Trousers", "Levis", "59.99", 45, "4.5", 37),
            ("Oversized Graphic Streetwear Hoodie", "H&M", "49.99", 52, "4.6", 61),
            ("Tailored Linen Casual Shirt", "Zara", "54.99", 38, "4.7", 42),
            ("Classic Crewneck Cotton Tee Pack", "Uniqlo", "34.99", 90, "4.6", 83),
            ("Ribbed Knit Pullover Sweater", "Mango", "64.99", 30, "4.5", 29),
            ("High-Waist Straight Fit Jeans", "Levis", "69.99", 44, "4.7", 54),
            ("Lightweight Bomber Windbreaker", "Puma", "74.99", 26, "4.6", 33),
            ("Pleated Midi Wrap Dress", "Only", "59.99", 32, "4.5", 26),
            ("Formal Slim Fit Blazer - Navy", "Van Heusen", "119.99", 18, "4.8", 21),
        ],
    },
    "Fragrance": {
        "image": "products/perfume.jpg",
        "items": [
            ("Ocean Breeze Eau de Toilette", "Davidoff", "64.99", 40, "4.6", 58),
            ("Velvet Oud Reserve Parfum", "Tom Ford", "189.99", 12, "4.9", 41),
            ("Fresh Citrus Daily Mist", "Zara", "29.99", 65, "4.4", 34),
            ("Midnight Amber Eau de Parfum", "YSL", "134.99", 20, "4.8", 49),
            ("Vanilla Jasmine Body Perfume", "Victoria's Secret", "49.99", 50, "4.6", 62),
            ("Classic Woody Vetiver Cologne", "Hugo Boss", "84.99", 30, "4.7", 37),
            ("Rose Petals Pocket Atomizer", "Dior", "44.99", 48, "4.7", 28),
            ("Musk & Sandalwood Intense Spray", "Calvin Klein", "74.99", 33, "4.5", 45),
            ("Spiced Cedar Gift Edition", "Armani", "149.99", 15, "4.9", 32),
        ],
    },
    "Handbags": {
        "image": "products/handbag.png",
        "items": [
            ("Quilted Crossbody Chain Bag", "Gucci", "199.99", 12, "4.8", 47),
            ("Structured Office Tote Bag", "Michael Kors", "149.99", 22, "4.7", 56),
            ("Minimalist Vegan Leather Satchel", "Aldo", "79.99", 35, "4.5", 38),
            ("Evening Clutch with Gold Clasp", "Charles & Keith", "64.99", 28, "4.6", 29),
            ("Everyday Canvas Shoulder Tote", "Coach", "119.99", 24, "4.7", 41),
            ("Compact Mini Backpack Purse", "Fossil", "129.99", 19, "4.6", 33),
            ("Woven Boho Beach Handbag", "Zara", "54.99", 40, "4.4", 22),
            ("Classic Tan Saddle Sling Bag", "Caprese", "69.99", 30, "4.5", 36),
            ("Soft Pebble Leather Hobo Bag", "Kate Spade", "169.99", 14, "4.8", 27),
        ],
    },
    "Home & Living": {
        "image": "products/mug_set.jpg",
        "items": [
            ("Nordic Matte Ceramic Dinner Plates", "IKEA", "49.99", 38, "4.7", 43),
            ("Handwoven Cotton Throw Blanket", "West Elm", "59.99", 25, "4.8", 35),
            ("Aromatic Soy Wax Candle Trio", "Bath & Body Works", "34.99", 60, "4.7", 67),
            ("Bamboo Desk Organizer Tray", "IKEA", "29.99", 48, "4.5", 29),
            ("Glass French Press Coffee Maker", "Bodum", "39.99", 32, "4.8", 54),
            ("Minimalist Wall Clock Silent Sweep", "Seiko", "44.99", 26, "4.6", 31),
            ("Double-Wall Espresso Glass Set", "Borosil", "27.99", 55, "4.6", 46),
            ("Velvet Cushion Cover Set of 4", "FabIndia", "32.99", 42, "4.5", 24),
        ],
    },
    "Kids Fashion": {
        "image": "products/frock.png",
        "items": [
            ("Cotton Striped Summer Playsuit", "Zara Kids", "24.99", 60, "4.6", 32),
            ("Denim Dungaree Overall Set", "H&M Kids", "34.99", 45, "4.7", 41),
            ("Soft Printed Graphic Tee Pack", "Carter's", "22.99", 80, "4.5", 53),
            ("Festive Embroidered Kurta Set", "FabIndia Kids", "39.99", 35, "4.8", 29),
            ("Cozy Fleece Zip Hoodie", "Gap Kids", "32.99", 50, "4.6", 37),
            ("Pastel Tulle Party Dress", "Zara Kids", "44.99", 28, "4.8", 44),
            ("Breathable Jogger Pants Trio", "Marks & Spencer", "29.99", 55, "4.5", 26),
            ("Polka Dot Bow Headband Dress", "Next Kids", "27.99", 42, "4.6", 21),
            ("Warm Quilted Winter Jacket", "Uniqlo Kids", "49.99", 24, "4.7", 35),
        ],
    },
    "Phones": {
        "image": "products/electric.png",
        "items": [
            ("iPhone 15 128GB - Midnight", "Apple", "799.99", 20, "4.8", 118),
            ("Galaxy S24 Ultra 256GB", "Samsung", "1099.99", 14, "4.8", 96),
            ("Pixel 9 Pro 128GB", "Google", "899.99", 18, "4.7", 74),
            ("OnePlus 12R 5G 256GB", "OnePlus", "549.99", 30, "4.6", 83),
            ("iPhone 13 128GB - Starlight", "Apple", "599.99", 26, "4.7", 142),
            ("Galaxy A55 5G 128GB", "Samsung", "389.99", 40, "4.5", 67),
            ("Nothing Phone (2a) 256GB", "Nothing", "349.99", 32, "4.6", 59),
            ("Redmi Note 13 Pro+ 5G", "Xiaomi", "329.99", 45, "4.5", 71),
            ("Realme GT 6T 5G", "Realme", "369.99", 28, "4.6", 48),
        ],
    },
    "Shoes": {
        "image": "products/shoes.jpg",
        "items": [
            ("Air Zoom Pegasus Trainers", "Nike", "119.99", 32, "4.8", 88),
            ("Ultraboost Light Running Shoes", "Adidas", "139.99", 24, "4.8", 76),
            ("Classic White Court Sneakers", "Puma", "69.99", 50, "4.6", 64),
            ("Breathable Knit Walking Shoes", "Skechers", "74.99", 42, "4.7", 59),
            ("Retro Suede Low-Top Sneakers", "New Balance", "94.99", 28, "4.7", 52),
            ("Trail Grip Outdoor Running Shoes", "ASICS", "109.99", 22, "4.6", 41),
            ("Canvas High-Top Street Sneakers", "Converse", "64.99", 38, "4.5", 69),
            ("Slip-On Comfort Casual Loafers", "Clarks", "84.99", 26, "4.6", 33),
            ("Cushioned Everyday Gym Shoes", "Reebok", "79.99", 36, "4.5", 47),
        ],
    },
    "Skincare": {
        "image": "products/facecream.jpg",
        "items": [
            ("Vitamin C Brightening Serum 30ml", "Minimalist", "18.99", 90, "4.7", 86),
            ("Niacinamide 10% Pore Control Serum", "The Ordinary", "16.99", 85, "4.8", 112),
            ("Daily Gel Sunscreen SPF 50+", "Neutrogena", "19.99", 100, "4.7", 94),
            ("Gentle Foaming Hydrating Cleanser", "CeraVe", "17.49", 95, "4.8", 105),
            ("Hyaluronic Acid Moisture Gel", "L'Oreal", "21.99", 72, "4.6", 63),
            ("Retinol Night Repair Cream", "Olay", "29.99", 55, "4.7", 58),
            ("Soothing Aloe Vera Gel 200ml", "Innisfree", "12.99", 110, "4.5", 71),
            ("AHA BHA Exfoliating Toner", "COSRX", "22.99", 64, "4.8", 79),
            ("Ceramide Barrier Repair Lotion", "Cetaphil", "18.49", 88, "4.7", 92),
        ],
    },
}


def seed():
    admin = User.objects.filter(is_staff=True).first()
    created_count = 0

    for category, data in CATALOG.items():
        img = data["image"]
        for name, brand, price, stock, rating, reviews in data["items"]:
            description = (
                f"Genuine {brand} {name} in the {category} collection. "
                f"Quality-checked for everyday durability, style, and great value."
            )
            _, created = Product.objects.get_or_create(
                name=name,
                defaults={
                    "user": admin,
                    "image": img,
                    "brand": brand,
                    "category": category,
                    "description": description,
                    "price": Decimal(price),
                    "countInStock": stock,
                    "rating": Decimal(rating),
                    "numReviews": reviews,
                },
            )
            if created:
                created_count += 1

    print(f"Seeded {created_count} new products.")
    print(f"Total products in DB: {Product.objects.count()}")
    for cat in sorted(CATALOG.keys()):
        print(f"  {cat}: {Product.objects.filter(category=cat).count()}")


if __name__ == "__main__":
    seed()
