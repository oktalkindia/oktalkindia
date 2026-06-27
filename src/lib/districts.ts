export type District = {
  slug: string;
  name: string;
  nameEn: string;
  focus?: boolean;
};

export const DEFAULT_DISTRICT_SLUG = "siddharthnagar";

export const UP_DISTRICTS: District[] = [
  { slug: "agra", name: "आगरा", nameEn: "Agra" },
  { slug: "aligarh", name: "अलीगढ़", nameEn: "Aligarh" },
  { slug: "prayagraj", name: "प्रयागराज", nameEn: "Prayagraj" },
  { slug: "ambedkar-nagar", name: "अम्बेडकर नगर", nameEn: "Ambedkar Nagar" },
  { slug: "amethi", name: "अमेठी", nameEn: "Amethi" },
  { slug: "amroha", name: "अमरोहा", nameEn: "Amroha" },
  { slug: "auraiya", name: "औरैया", nameEn: "Auraiya" },
  { slug: "azamgarh", name: "आजमगढ़", nameEn: "Azamgarh" },
  { slug: "baghpat", name: "बागपत", nameEn: "Baghpat" },
  { slug: "bahraich", name: "बहराइच", nameEn: "Bahraich" },
  { slug: "ballia", name: "बलिया", nameEn: "Ballia" },
  { slug: "balrampur", name: "बलरामपुर", nameEn: "Balrampur", focus: true },
  { slug: "banda", name: "बांदा", nameEn: "Banda" },
  { slug: "barabanki", name: "बाराबंकी", nameEn: "Barabanki" },
  { slug: "bareilly", name: "बरेली", nameEn: "Bareilly" },
  { slug: "basti", name: "बस्ती", nameEn: "Basti", focus: true },
  { slug: "bhadohi", name: "भदोही", nameEn: "Bhadohi" },
  { slug: "bijnor", name: "बिजनौर", nameEn: "Bijnor" },
  { slug: "budaun", name: "बदायूं", nameEn: "Budaun" },
  { slug: "bulandshahr", name: "बुलंदशहर", nameEn: "Bulandshahr" },
  { slug: "chandauli", name: "चंदौली", nameEn: "Chandauli" },
  { slug: "chitrakoot", name: "चित्रकूट", nameEn: "Chitrakoot" },
  { slug: "deoria", name: "देवरिया", nameEn: "Deoria", focus: true },
  { slug: "etah", name: "एटा", nameEn: "Etah" },
  { slug: "etawah", name: "इटावा", nameEn: "Etawah" },
  { slug: "ayodhya", name: "अयोध्या", nameEn: "Ayodhya" },
  { slug: "farrukhabad", name: "फर्रुखाबाद", nameEn: "Farrukhabad" },
  { slug: "fatehpur", name: "फतेहपुर", nameEn: "Fatehpur" },
  { slug: "firozabad", name: "फिरोजाबाद", nameEn: "Firozabad" },
  { slug: "gautam-buddha-nagar", name: "गौतम बुद्ध नगर", nameEn: "Gautam Buddha Nagar" },
  { slug: "ghaziabad", name: "गाजियाबाद", nameEn: "Ghaziabad" },
  { slug: "ghazipur", name: "गाजीपुर", nameEn: "Ghazipur" },
  { slug: "gonda", name: "गोंडा", nameEn: "Gonda", focus: true },
  { slug: "gorakhpur", name: "गोरखपुर", nameEn: "Gorakhpur", focus: true },
  { slug: "hamirpur", name: "हमीरपुर", nameEn: "Hamirpur" },
  { slug: "hapur", name: "हापुड़", nameEn: "Hapur" },
  { slug: "hardoi", name: "हरदोई", nameEn: "Hardoi" },
  { slug: "hathras", name: "हाथरस", nameEn: "Hathras" },
  { slug: "jalaun", name: "जालौन", nameEn: "Jalaun" },
  { slug: "jaunpur", name: "जौनपुर", nameEn: "Jaunpur" },
  { slug: "jhansi", name: "झांसी", nameEn: "Jhansi" },
  { slug: "kannauj", name: "कन्नौज", nameEn: "Kannauj" },
  { slug: "kanpur-dehat", name: "कानपुर देहात", nameEn: "Kanpur Dehat" },
  { slug: "kanpur-nagar", name: "कानपुर नगर", nameEn: "Kanpur Nagar" },
  { slug: "kasganj", name: "कासगंज", nameEn: "Kasganj" },
  { slug: "kaushambi", name: "कौशांबी", nameEn: "Kaushambi" },
  { slug: "kushinagar", name: "कुशीनगर", nameEn: "Kushinagar", focus: true },
  { slug: "lakhimpur-kheri", name: "लखीमपुर खीरी", nameEn: "Lakhimpur Kheri" },
  { slug: "lalitpur", name: "ललितपुर", nameEn: "Lalitpur" },
  { slug: "lucknow", name: "लखनऊ", nameEn: "Lucknow" },
  { slug: "maharajganj", name: "महाराजगंज", nameEn: "Maharajganj", focus: true },
  { slug: "mahoba", name: "महोबा", nameEn: "Mahoba" },
  { slug: "mainpuri", name: "मैनपुरी", nameEn: "Mainpuri" },
  { slug: "mathura", name: "मथुरा", nameEn: "Mathura" },
  { slug: "mau", name: "मऊ", nameEn: "Mau" },
  { slug: "meerut", name: "मेरठ", nameEn: "Meerut" },
  { slug: "mirzapur", name: "मिर्जापुर", nameEn: "Mirzapur" },
  { slug: "moradabad", name: "मुरादाबाद", nameEn: "Moradabad" },
  { slug: "muzaffarnagar", name: "मुजफ्फरनगर", nameEn: "Muzaffarnagar" },
  { slug: "pilibhit", name: "पीलीभीत", nameEn: "Pilibhit" },
  { slug: "pratapgarh", name: "प्रतापगढ़", nameEn: "Pratapgarh" },
  { slug: "raebareli", name: "रायबरेली", nameEn: "Raebareli" },
  { slug: "rampur", name: "रामपुर", nameEn: "Rampur" },
  { slug: "saharanpur", name: "सहारनपुर", nameEn: "Saharanpur" },
  { slug: "sambhal", name: "संभल", nameEn: "Sambhal" },
  { slug: "sant-kabir-nagar", name: "संत कबीर नगर", nameEn: "Sant Kabir Nagar", focus: true },
  { slug: "shahjahanpur", name: "शाहजहांपुर", nameEn: "Shahjahanpur" },
  { slug: "shamli", name: "शामली", nameEn: "Shamli" },
  { slug: "shravasti", name: "श्रावस्ती", nameEn: "Shravasti", focus: true },
  { slug: "siddharthnagar", name: "सिद्धार्थनगर", nameEn: "Siddharthnagar", focus: true },
  { slug: "sitapur", name: "सीतापुर", nameEn: "Sitapur" },
  { slug: "sonbhadra", name: "सोनभद्र", nameEn: "Sonbhadra" },
  { slug: "sultanpur", name: "सुल्तानपुर", nameEn: "Sultanpur" },
  { slug: "unnao", name: "उन्नाव", nameEn: "Unnao" },
  { slug: "varanasi", name: "वाराणसी", nameEn: "Varanasi" },
];

const SLUG_LOOKUP = new Map(UP_DISTRICTS.map((district) => [district.slug, district]));
const NAME_LOOKUP = new Map(UP_DISTRICTS.map((district) => [district.name, district]));

export const FOCUS_DISTRICTS = UP_DISTRICTS.filter((district) => district.focus);

export const DEFAULT_CITIES = FOCUS_DISTRICTS.map((district) => district.name);

export function getDistrictBySlug(slug: string): District | undefined {
  const normalized = decodeURIComponent(slug).trim().toLowerCase();
  return SLUG_LOOKUP.get(normalized);
}

export function getDistrictByName(name: string): District | undefined {
  return NAME_LOOKUP.get(name.trim());
}

export function getDistrictSlug(name: string): string {
  return getDistrictByName(name)?.slug ?? name.trim().toLowerCase().replace(/\s+/g, "-");
}

export function getDistrictHref(slug: string): string {
  return `/${slug}`;
}

export function resolveDistrictName(input: string): string {
  const decoded = decodeURIComponent(input).trim();
  const bySlug = getDistrictBySlug(decoded);
  if (bySlug) return bySlug.name;

  const byName = getDistrictByName(decoded);
  if (byName) return byName.name;

  return decoded;
}

export function isDistrictSlug(slug: string): boolean {
  return Boolean(getDistrictBySlug(slug));
}
