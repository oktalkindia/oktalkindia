# Ozair Khan News Portal (Existing App Rebuilt)

This existing project has been rebuilt into an Ozair Khan News full stack news portal.

## Stack

- Next.js 14 (App Router)
- Tailwind CSS
- PostgreSQL (`pg` pool)
- JWT auth (`jsonwebtoken`)
- Admin password hashing support (`bcryptjs`)
- Image upload: local (`/public/uploads`) + optional Cloudinary

## Main Features Implemented

- Top header bar with language buttons, IST datetime, network links, subscribe, e-paper, search icon
- Main navigation with required Hindi menu items
- Hero section with breaking slider, featured story, side stories, ad slots
- City-wise section for required cities with 5 news + "और पढ़े"
- Category blocks for required sections
- Single news page with title, image, date/time, city tag, content, share buttons, related news, sidebar ads
- Footer links: About, Advertise, Privacy, Contact, Other Ozair Khan News sites
- Admin panel: add/edit/delete news, search, category management, city management, image upload
- Admin panel: add/edit/delete news, search, category management, city management, image upload, advertise banner management
- Required API endpoints and JWT admin login
- SSR pages + metadata SEO + breadcrumbs + lazy images

## Required Endpoints

- `GET /api/news`
- `GET /api/news/[slug]`
- `GET /api/city/[city]`
- `GET /api/category/[cat]`
- `POST /api/admin/news`
- `PUT /api/admin/news/[id]`
- `DELETE /api/admin/news/[id]`
- `POST /api/admin/login`

Additional helpers:
- `GET/POST /api/admin/categories`
- `GET/POST /api/admin/cities`
- `POST /api/admin/upload`
- `GET/POST /api/admin/banners`
- `PUT/DELETE /api/admin/banners/[id]`

## Folder Structure (Important)

```txt
src/
  app/
    page.tsx
    news/[slug]/page.tsx
    city/[city]/page.tsx
    category/[cat]/page.tsx
    admin/page.tsx
    admin/login/page.tsx
    api/news/route.ts
    api/news/[slug]/route.ts
    api/city/[city]/route.ts
    api/category/[cat]/route.ts
    api/admin/login/route.ts
    api/admin/news/route.ts
    api/admin/news/[id]/route.ts
    api/admin/categories/route.ts
    api/admin/cities/route.ts
    api/admin/upload/route.ts
  components/
    top-header.tsx
    main-nav.tsx
    breaking-slider.tsx
    city-block.tsx
    category-block.tsx
    breadcrumb.tsx
    news-card.tsx
    ad-slot.tsx
    site-footer.tsx
    admin/
      login-form.tsx
      dashboard.tsx
  lib/
    db.ts
    auth.ts
    repository.ts
    validation.ts
    constants.ts
    slug.ts
    time.ts
    types.ts
  proxy.ts

database/schema.sql
```

## Database Setup (PostgreSQL)

Create database and user:

```bash
sudo -u postgres psql <<'SQL'
CREATE USER news_app WITH PASSWORD 'change_me_in_production';
CREATE DATABASE news_portal OWNER news_app;
SQL
```

Apply schema and seed data (includes bcrypt-hashed admin in `admins` table):

```bash
export DB_HOST=127.0.0.1
export DB_PORT=5432
export DB_USER=news_app
export DB_PASSWORD=change_me_in_production
export DB_NAME=news_portal
npm run db:init
```

`database/schema.sql` creates:
- `news`
- `categories`
- `admins`
- `cities`
- `advertise_banners` (with 3 demo ad banners)

Default admin (stored in PostgreSQL, not `.env`):
- username: `admin`
- password: `Admin@123`

Change the admin password in production:

```bash
npm run hash-password -- "your-new-password"
# then UPDATE admins SET password='...' WHERE username='admin';
```

## Environment Setup

```bash
cp .env.example .env.local
```

Set values in `.env.local`:

```env
DB_HOST=127.0.0.1
DB_PORT=5432
DB_USER=news_app
DB_PASSWORD=change_me_in_production
DB_NAME=news_portal
JWT_SECRET=replace_with_long_secure_secret_32_plus_chars
USE_CLOUDINARY=false
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_UPLOAD_PRESET=
```

## Install & Run

```bash
npm install
npm run dev
```

Open:
- Home: `http://localhost:3000`
- Admin login: `http://localhost:3000/admin/login`

## Deploy On Cloudflare (Workers + D1 + R2)

This project now supports Cloudflare deployment with free-tier services:
- Runtime: Cloudflare Workers
- Database: Cloudflare D1 (SQLite)
- Upload storage: Cloudflare R2

### 1. Install deps

```bash
npm install
```

### 2. Create Cloudflare resources

```bash
npx wrangler d1 create ozair-khan-news-db
npx wrangler r2 bucket create ozair-khan-news-assets
```

Copy the returned D1 `database_id` into [`wrangler.toml`](./wrangler.toml).

### 3. Initialize D1 schema

```bash
npx wrangler d1 execute ozair-khan-news-db --file=database/schema.d1.sql --remote
```

### 4. Configure Worker variables/secrets

Set these in Cloudflare dashboard (Worker settings) or via Wrangler secrets/vars:
- `JWT_SECRET` (secret)
- `USE_R2_UPLOADS=true`
- `USE_CLOUDINARY=false` (unless you prefer Cloudinary)
 
Uploaded files are served via app route `/api/uploads/*`, so you do not need a separate public R2 domain.

### 5. Deploy

```bash
npm run cf:deploy
```

### Local Cloudflare preview

```bash
cp .dev.vars.example .dev.vars
npm run cf:preview
```

## Deploy on AWS EC2 (PostgreSQL + GitHub Actions)

### 1. Bootstrap EC2 (Ubuntu)

```bash
sudo bash deploy/ec2-setup.sh
```

### 2. Clone and configure

```bash
sudo mkdir -p /var/www/ok-talk-india
sudo chown -R ubuntu:ubuntu /var/www/ok-talk-india
git clone <your-repo-url> /var/www/ok-talk-india
cd /var/www/ok-talk-india
cp .env.example .env
# edit .env with production DB + JWT_SECRET
npm ci
npm run build
npm run db:init
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup
```

### 3. GitHub Actions auto-deploy

Add repository secrets:

- `EC2_HOST` — public IP or domain
- `EC2_USER` — usually `ubuntu`
- `EC2_SSH_KEY` — private SSH key contents
- `EC2_APP_DIR` — optional, default `/var/www/ok-talk-india`

Push to `main` triggers [`.github/workflows/deploy-ec2.yml`](./.github/workflows/deploy-ec2.yml).

### Docker (optional)

```bash
cp .env.example .env
docker compose up -d --build
```

## Notes

- Local uploads are stored in `public/uploads`.
- Set `USE_CLOUDINARY=true` with cloud vars to switch uploads to Cloudinary.
- For Cloudflare uploads, set `USE_R2_UPLOADS=true`.
- For production, replace default admin password with a bcrypt hash in DB.
