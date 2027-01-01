#!/usr/bin/env bash
set -o errexit

pip install -r requirements.txt

cd backend/ecommerce/project
python manage.py collectstatic --no-input
python manage.py migrate --no-input

# Auto-seed all 110 products + unique image paths on a fresh empty database
python -c "import os, django; os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'project.settings'); django.setup(); from app.models import Product; from django.core.management import call_command; call_command('loaddata', 'fixtures/products.json') if Product.objects.count() == 0 else print(f'Skipping seed: {Product.objects.count()} products already exist.')"
