-- PostgreSQL schema for OK Talk India (EC2 / production)

CREATE TABLE IF NOT EXISTS news (
  id SERIAL PRIMARY KEY,
  title VARCHAR(300) NOT NULL,
  title_en VARCHAR(300),
  slug VARCHAR(350) NOT NULL UNIQUE,
  content TEXT NOT NULL,
  content_en TEXT,
  short_desc TEXT NOT NULL,
  short_desc_en TEXT,
  category VARCHAR(100) NOT NULL,
  city VARCHAR(100) NOT NULL,
  image VARCHAR(255),
  author VARCHAR(100) NOT NULL,
  publish_date TIMESTAMPTZ,
  is_breaking BOOLEAN NOT NULL DEFAULT FALSE,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  views INTEGER NOT NULL DEFAULT 0,
  status VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_news_slug ON news (slug);
CREATE INDEX IF NOT EXISTS idx_news_city ON news (city);
CREATE INDEX IF NOT EXISTS idx_news_category ON news (category);
CREATE INDEX IF NOT EXISTS idx_news_publish ON news (publish_date);

CREATE TABLE IF NOT EXISTS categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL UNIQUE,
  slug VARCHAR(160) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS admins (
  id SERIAL PRIMARY KEY,
  username VARCHAR(80) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(40) NOT NULL DEFAULT 'editor'
);

CREATE TABLE IF NOT EXISTS cities (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL UNIQUE,
  slug VARCHAR(160) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS advertise_banners (
  id SERIAL PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  image VARCHAR(400) NOT NULL,
  link_url VARCHAR(500),
  placement VARCHAR(32) NOT NULL DEFAULT 'top' CHECK (placement IN ('top', 'sidebar', 'article_sidebar')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_banner_placement ON advertise_banners (placement, is_active, sort_order);

INSERT INTO categories (name, slug) VALUES
('ताजा खबरें','ताजा-खबरें'),
('संपादकीय','संपादकीय'),
('उत्तर प्रदेश','उत्तर-प्रदेश'),
('देश','देश'),
('दुनिया','दुनिया'),
('खेल','खेल'),
('मनोरंजन','मनोरंजन'),
('बिजनेस','बिजनेस')
ON CONFLICT (name) DO NOTHING;

INSERT INTO cities (name, slug) VALUES
('सिद्धार्थनगर','siddharthnagar'),
('महाराजगंज','maharajganj'),
('बस्ती','basti'),
('गोरखपुर','gorakhpur'),
('श्रावस्ती','shravasti'),
('बलरामपुर','balrampur'),
('गोंडा','gonda'),
('संत कबीर नगर','sant-kabir-nagar'),
('कुशीनगर','kushinagar'),
('देवरिया','deoria'),
('आगरा','agra'),
('अलीगढ़','aligarh'),
('प्रयागराज','prayagraj'),
('अम्बेडकर नगर','ambedkar-nagar'),
('अमेठी','amethi'),
('अमरोहा','amroha'),
('औरैया','auraiya'),
('आजमगढ़','azamgarh'),
('बागपत','baghpat'),
('बहराइच','bahraich'),
('बलिया','ballia'),
('बांदा','banda'),
('बाराबंकी','barabanki'),
('बरेली','bareilly'),
('भदोही','bhadohi'),
('बिजनौर','bijnor'),
('बदायूं','budaun'),
('बुलंदशहर','bulandshahr'),
('चंदौली','chandauli'),
('चित्रकूट','chitrakoot'),
('एटा','etah'),
('इटावा','etawah'),
('अयोध्या','ayodhya'),
('फर्रुखाबाद','farrukhabad'),
('फतेहपुर','fatehpur'),
('फिरोजाबाद','firozabad'),
('गौतम बुद्ध नगर','gautam-buddha-nagar'),
('गाजियाबाद','ghaziabad'),
('गाजीपुर','ghazipur'),
('हमीरपुर','hamirpur'),
('हापुड़','hapur'),
('हरदोई','hardoi'),
('हाथरस','hathras'),
('जालौन','jalaun'),
('जौनपुर','jaunpur'),
('झांसी','jhansi'),
('कन्नौज','kannauj'),
('कानपुर देहात','kanpur-dehat'),
('कानपुर नगर','kanpur-nagar'),
('कासगंज','kasganj'),
('कौशांबी','kaushambi'),
('लखीमपुर खीरी','lakhimpur-kheri'),
('ललितपुर','lalitpur'),
('लखनऊ','lucknow'),
('महोबा','mahoba'),
('मैनपुरी','mainpuri'),
('मथुरा','mathura'),
('मऊ','mau'),
('मेरठ','meerut'),
('मिर्जापुर','mirzapur'),
('मुरादाबाद','moradabad'),
('मुजफ्फरनगर','muzaffarnagar'),
('पीलीभीत','pilibhit'),
('प्रतापगढ़','pratapgarh'),
('रायबरेली','raebareli'),
('रामपुर','rampur'),
('सहारनपुर','saharanpur'),
('संभल','sambhal'),
('शाहजहांपुर','shahjahanpur'),
('शामली','shamli'),
('सीतापुर','sitapur'),
('सोनभद्र','sonbhadra'),
('सुल्तानपुर','sultanpur'),
('उन्नाव','unnao'),
('वाराणसी','varanasi')
ON CONFLICT (name) DO NOTHING;

-- Default admin: username `admin`, password `Admin@123` (bcrypt hash stored in DB)
INSERT INTO admins (username, password, role) VALUES
('admin', '$2b$12$HhjN0.GPKwAc2kHzhwqmC.ofkE8PfQyTazM5/58K079RUktkMOlua', 'superadmin')
ON CONFLICT (username) DO NOTHING;

INSERT INTO advertise_banners (id, title, image, link_url, placement, sort_order, is_active) VALUES
(1, 'Top Headline Banner', 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80', 'https://example.com/advertise/top-offer', 'top', 1, TRUE),
(2, 'Sidebar App Download Ad', 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80', 'https://example.com/app-download', 'sidebar', 1, TRUE),
(3, 'Article Sidebar Promotion', 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80', 'https://example.com/promo', 'article_sidebar', 1, TRUE)
ON CONFLICT (id) DO NOTHING;

SELECT setval(pg_get_serial_sequence('advertise_banners', 'id'), (SELECT COALESCE(MAX(id), 1) FROM advertise_banners));
