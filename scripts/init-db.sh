#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SCHEMA_FILE="${ROOT_DIR}/database/schema.sql"

DB_HOST="${DB_HOST:-127.0.0.1}"
DB_PORT="${DB_PORT:-5432}"
DB_USER="${DB_USER:-news_app}"
DB_NAME="${DB_NAME:-news_portal}"

if [[ -z "${DB_PASSWORD:-}" && -z "${DATABASE_URL:-}" ]]; then
  echo "Set DB_PASSWORD or DATABASE_URL before running db init."
  exit 1
fi

if [[ -n "${DATABASE_URL:-}" ]]; then
  echo "Applying schema via DATABASE_URL..."
  psql "${DATABASE_URL}" -v ON_ERROR_STOP=1 -f "${SCHEMA_FILE}"
else
  echo "Applying schema to ${DB_NAME} on ${DB_HOST}:${DB_PORT}..."
  export PGPASSWORD="${DB_PASSWORD}"
  psql -h "${DB_HOST}" -p "${DB_PORT}" -U "${DB_USER}" -d "${DB_NAME}" -v ON_ERROR_STOP=1 -f "${SCHEMA_FILE}"
fi

echo "Database schema applied."
