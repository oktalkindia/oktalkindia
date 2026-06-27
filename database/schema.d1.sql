PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS news (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  title_en TEXT,
  slug TEXT NOT NULL UNIQUE,
  content TEXT NOT NULL,
  content_en TEXT,
  short_desc TEXT NOT NULL,
  short_desc_en TEXT,
  category TEXT NOT NULL,
  city TEXT NOT NULL,
  image TEXT,
  author TEXT NOT NULL,
  publish_date TEXT,
  is_breaking INTEGER NOT NULL DEFAULT 0,
  is_featured INTEGER NOT NULL DEFAULT 0,
  views INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_news_slug ON news (slug);
CREATE INDEX IF NOT EXISTS idx_news_city ON news (city);
CREATE INDEX IF NOT EXISTS idx_news_category ON news (category);
CREATE INDEX IF NOT EXISTS idx_news_publish ON news (publish_date);

CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS admins (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'editor'
);

CREATE TABLE IF NOT EXISTS cities (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS advertise_banners (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  image TEXT NOT NULL,
  link_url TEXT,
  placement TEXT NOT NULL DEFAULT 'top' CHECK (placement IN ('top','sidebar','article_sidebar')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_banner_placement ON advertise_banners (placement, is_active, sort_order);

INSERT OR IGNORE INTO categories (name, slug) VALUES
('ताजा खबरें','ताजा-खबरें'),
('संपादकीय','संपादकीय'),
('उत्तर प्रदेश','उत्तर-प्रदेश'),
('देश','देश'),
('दुनिया','दुनिया'),
('खेल','खेल'),
('मनोरंजन','मनोरंजन'),
('बिजनेस','बिजनेस');

INSERT OR IGNORE INTO cities (name, slug) VALUES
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
('वाराणसी','varanasi');

-- Default admin password is plain text for first login: Admin@123
INSERT OR IGNORE INTO admins (username, password, role) VALUES
('admin', 'Admin@123', 'superadmin');

INSERT OR IGNORE INTO advertise_banners (id, title, image, link_url, placement, sort_order, is_active) VALUES
(1, 'Top Headline Banner', 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80', 'https://example.com/advertise/top-offer', 'top', 1, 1),
(2, 'Sidebar App Download Ad', 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80', 'https://example.com/app-download', 'sidebar', 1, 1),
(3, 'Article Sidebar Promotion', 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80', 'https://example.com/promo', 'article_sidebar', 1, 1);
