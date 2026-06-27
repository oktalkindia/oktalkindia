#!/usr/bin/env bash
set -euo pipefail

APP_DIR="${APP_DIR:-/var/www/ok-talk-india}"
BRANCH="${BRANCH:-main}"

cd "${APP_DIR}"

git fetch origin "${BRANCH}"
git checkout "${BRANCH}"
git pull origin "${BRANCH}"

npm ci
npm run build

if [[ -f scripts/init-db.sh ]]; then
  bash scripts/init-db.sh
fi

pm2 restart ok-talk-india || pm2 start ecosystem.config.cjs
pm2 save

echo "Deploy finished."
