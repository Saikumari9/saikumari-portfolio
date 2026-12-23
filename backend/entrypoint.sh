#!/bin/sh
set -e

echo "Applying database migrations..."
flask --app run.py db upgrade

echo "Running idempotent database seed..."
flask --app run.py seed

echo "Starting Gunicorn server..."
exec gunicorn \
    --bind 0.0.0.0:5000 \
    --workers "${GUNICORN_WORKERS:-2}" \
    --threads "${GUNICORN_THREADS:-4}" \
    --timeout 60 \
    --access-logfile - \
    --error-logfile - \
    run:app
