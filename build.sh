#!/usr/bin/env bash
set -o errexit

pip install -r requirements.txt

cd backend/ecommerce/project
python manage.py collectstatic --no-input
python manage.py migrate --no-input
python load_products_safe.py
