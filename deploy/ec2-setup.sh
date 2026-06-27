#!/usr/bin/env bash
set -euo pipefail

# One-time EC2 bootstrap for Ubuntu 22.04/24.04
# Run as root: sudo bash deploy/ec2-setup.sh

APP_DIR="/var/www/ok-talk-india"
APP_USER="ubuntu"
NODE_MAJOR=20
DOMAIN="${DOMAIN:-oktalkindia.com}"

if [[ "${EUID}" -ne 0 ]]; then
  echo "Run as root: sudo bash deploy/ec2-setup.sh"
  exit 1
fi

apt-get update
apt-get install -y curl git nginx postgresql postgresql-contrib ufw

curl -fsSL "https://deb.nodesource.com/setup_${NODE_MAJOR}.x" | bash -
apt-get install -y nodejs
npm install -g pm2

mkdir -p "${APP_DIR}/public/uploads"
chown -R "${APP_USER}:${APP_USER}" "${APP_DIR}"

sudo -u postgres psql <<SQL
DO \$\$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'news_app') THEN
    CREATE ROLE news_app LOGIN PASSWORD 'change_me_in_production';
  END IF;
END
\$\$;

SELECT 'CREATE DATABASE news_portal OWNER news_app'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'news_portal')\gexec
SQL

ufw allow OpenSSH
ufw allow 'Nginx Full'
ufw --force enable

cat > /etc/nginx/sites-available/ok-talk-india <<NGINX
server {
    listen 80;
    server_name ${DOMAIN} www.${DOMAIN};

    client_max_body_size 20M;

    location /uploads/ {
        alias ${APP_DIR}/public/uploads/;
        expires 30d;
        add_header Cache-Control "public";
    }

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
    }
}
NGINX

ln -sf /etc/nginx/sites-available/ok-talk-india /etc/nginx/sites-enabled/ok-talk-india
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl enable nginx
systemctl restart nginx

cat > "${APP_DIR}/ecosystem.config.cjs" <<'PM2'
module.exports = {
  apps: [
    {
      name: "ok-talk-india",
      cwd: "/var/www/ok-talk-india",
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3000",
      instances: 1,
      autorestart: true,
      max_memory_restart: "512M",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
      },
    },
  ],
};
PM2

chown "${APP_USER}:${APP_USER}" "${APP_DIR}/ecosystem.config.cjs"

echo ""
echo "EC2 base setup complete."
echo "Next steps:"
echo "  1. Clone repo into ${APP_DIR}"
echo "  2. Create ${APP_DIR}/.env from .env.example"
echo "  3. Run: sudo -u ${APP_USER} bash -lc 'cd ${APP_DIR} && npm ci && npm run build'"
echo "  4. Run: sudo -u ${APP_USER} bash -lc 'cd ${APP_DIR} && bash scripts/init-db.sh'"
echo "  5. Run: sudo -u ${APP_USER} pm2 start ${APP_DIR}/ecosystem.config.cjs && pm2 save"
echo "  6. Optional TLS: certbot --nginx -d ${DOMAIN} -d www.${DOMAIN}"
