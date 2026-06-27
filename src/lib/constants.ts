import { DEFAULT_CITIES, resolveDistrictName, DEFAULT_DISTRICT_SLUG } from "@/lib/districts";
import { Lang } from "@/lib/i18n";
import { slugify } from "@/lib/slug";

export { DEFAULT_CITIES };

const NAV_ITEMS_HI = [
  "होम",
  "ताज़ा",
  "ब्रेकिंग",
  "राष्ट्रीय",
  "दुनिया",
  "राशिफल",
  "क्रिकेट",
  "बिजनेस",
  "मनोरंजन",
  "अन्य",
  "जिला चुनें",
  "वीडियो",
  "लाइव न्यूज़",
  "मौसम",
];

const NAV_ITEMS_EN = [
  "Home",
  "Latest",
  "Breaking",
  "National",
  "World",
  "Horoscope",
  "Cricket",
  "Business",
  "Entertainment",
  "Others",
  "Choose District",
  "Video",
  "Live News",
  "Weather",
];

export function getNavItems(lang: Lang): string[] {
  return lang === "en" ? NAV_ITEMS_EN : NAV_ITEMS_HI;
}

function normalizeLookup(value: string): string {
  return value.toLowerCase().replace(/\s+/g, " ").trim();
}

const CATEGORY_ALIASES: Record<string, string> = {
  "ताजा खबरें": "ताजा खबरें",
  "ताज़ा खबरें": "ताजा खबरें",
  "ताज़ा": "ताजा खबरें",
  "ताजा": "ताजा खबरें",
  latest: "ताजा खबरें",
  "latest news": "ताजा खबरें",
  breaking: "ताजा खबरें",
  "उत्तर प्रदेश": "उत्तर प्रदेश",
  "uttar pradesh": "उत्तर प्रदेश",
  up: "उत्तर प्रदेश",
  "संपादकीय": "संपादकीय",
  editorial: "संपादकीय",
  other: "संपादकीय",
  others: "संपादकीय",
  "अन्य": "संपादकीय",
  "देश": "देश",
  national: "देश",
  "दुनिया": "दुनिया",
  world: "दुनिया",
  "खेल": "खेल",
  cricket: "खेल",
  sports: "खेल",
  "मनोरंजन": "मनोरंजन",
  entertainment: "मनोरंजन",
  "बिजनेस": "बिजनेस",
  business: "बिजनेस",
};

const CITY_ALIASES: Record<string, string> = {
  "कानपुर": "कानपुर नगर",
  kanpur: "कानपुर नगर",
  "कानपुर नगर": "कानपुर नगर",
  "kanpur nagar": "कानपुर नगर",
  "लखनऊ": "लखनऊ",
  lucknow: "लखनऊ",
  "मेरठ": "मेरठ",
  meerut: "मेरठ",
  "वाराणसी": "वाराणसी",
  varanasi: "वाराणसी",
  "प्रयागराज": "प्रयागराज",
  prayagraj: "प्रयागराज",
  allahabad: "प्रयागराज",
  "गोरखपुर": "गोरखपुर",
  gorakhpur: "गोरखपुर",
  "आगरा": "आगरा",
  agra: "आगरा",
  "अलीगढ़": "अलीगढ़",
  aligarh: "अलीगढ़",
  "सिद्धार्थनगर": "सिद्धार्थनगर",
  siddharthnagar: "सिद्धार्थनगर",
  badni: "सिद्धार्थनगर",
  "बडनी": "सिद्धार्थनगर",
};

const NAV_DESTINATION: Record<string, string> = {
  "होम": "/",
  home: "/",
  "ताज़ा": `/category/${slugify("ताजा खबरें")}`,
  latest: `/category/${slugify("ताजा खबरें")}`,
  "ब्रेकिंग": "/search?q=breaking",
  breaking: "/search?q=breaking",
  "राष्ट्रीय": `/category/${slugify("देश")}`,
  national: `/category/${slugify("देश")}`,
  "दुनिया": `/category/${slugify("दुनिया")}`,
  world: `/category/${slugify("दुनिया")}`,
  "राशिफल": "/search?q=राशिफल",
  horoscope: "/search?q=horoscope",
  "क्रिकेट": `/category/${slugify("खेल")}`,
  cricket: `/category/${slugify("खेल")}`,
  "बिजनेस": `/category/${slugify("बिजनेस")}`,
  business: `/category/${slugify("बिजनेस")}`,
  "मनोरंजन": `/category/${slugify("मनोरंजन")}`,
  entertainment: `/category/${slugify("मनोरंजन")}`,
  "अन्य": `/category/${slugify("संपादकीय")}`,
  others: `/category/${slugify("संपादकीय")}`,
  "जिला चुनें": "/siddharthnagar",
  "choose district": "/siddharthnagar",
  "वीडियो": "/search?q=video",
  video: "/search?q=video",
  "लाइव न्यूज़": "/search?q=live",
  "live news": "/search?q=live",
  "मौसम": "/search?q=weather",
  weather: "/search?q=weather",
};

export function resolveCategoryName(input: string): string {
  const normalized = normalizeLookup(input);
  return CATEGORY_ALIASES[normalized] || input.trim();
}

export function resolveCityName(input: string): string {
  const districtName = resolveDistrictName(input);
  const normalized = normalizeLookup(districtName);
  return CITY_ALIASES[normalized] || districtName;
}

export function getNavHref(item: string): string {
  const normalized = normalizeLookup(item);
  return NAV_DESTINATION[normalized] || `/category/${slugify(resolveCategoryName(item))}`;
}

export type SidebarNavItem =
  | {
      type: "link";
      id: string;
      label: string;
      href: string;
      accent?: boolean;
    }
  | {
      type: "district";
      id: "choose_district";
      label: string;
    };

const MOBILE_BURGER_MENU = [
  { id: "home", labelEn: "Home", labelHi: "होम", href: "/" },
  { id: "latest", labelEn: "Latest", labelHi: "ताज़ा", hrefKey: "latest" },
  { id: "breaking", labelEn: "Breaking", labelHi: "ब्रेकिंग", hrefKey: "breaking" },
  { id: "national", labelEn: "National", labelHi: "राष्ट्रीय", hrefKey: "national" },
  { id: "world", labelEn: "World", labelHi: "दुनिया", hrefKey: "world" },
  { id: "horoscope", labelEn: "Horoscope", labelHi: "राशिफल", hrefKey: "horoscope" },
  { id: "cricket", labelEn: "Cricket", labelHi: "क्रिकेट", hrefKey: "cricket" },
  { id: "business", labelEn: "Business", labelHi: "बिजनेस", hrefKey: "business" },
  { id: "entertainment", labelEn: "Entertainment", labelHi: "मनोरंजन", hrefKey: "entertainment" },
  { id: "others", labelEn: "Others", labelHi: "अन्य", hrefKey: "others" },
  { id: "choose_district", labelEn: "Choose district", labelHi: "जिला चुनें", district: true },
  { id: "siddharthnagar", labelEn: "Siddharthnagar", labelHi: "सिद्धार्थनगर", href: `/${DEFAULT_DISTRICT_SLUG}`, accent: true },
  { id: "video", labelEn: "Video", labelHi: "वीडियो", hrefKey: "video" },
  { id: "live_news", labelEn: "Live News", labelHi: "लाइव न्यूज़", hrefKey: "live news" },
  { id: "weather", labelEn: "Weather", labelHi: "मौसम", hrefKey: "weather" },
] as const;

export function getSidebarNavItems(lang: Lang): SidebarNavItem[] {
  return MOBILE_BURGER_MENU.map((item) => {
    const label = lang === "hi" ? item.labelHi : item.labelEn;

    if ("district" in item && item.district) {
      return { type: "district", id: "choose_district", label };
    }

    const href =
      "href" in item && item.href
        ? item.href
        : getNavHref("hrefKey" in item && item.hrefKey ? item.hrefKey : item.labelEn);

    return {
      type: "link",
      id: item.id,
      label,
      href,
      accent: "accent" in item ? item.accent : undefined,
    };
  });
}

/** @deprecated Use getSidebarNavItems instead */
export type SidebarNavLink = {
  label: string;
  href: string;
  accent?: boolean;
};

export function getSidebarNavLinks(lang: Lang): SidebarNavLink[] {
  return getSidebarNavItems(lang)
    .filter((item): item is Extract<SidebarNavItem, { type: "link" }> => item.type === "link")
    .map(({ label, href, accent }) => ({ label, href, accent }));
}

export const CATEGORY_BLOCKS = [
  "ताजा खबरें",
  "संपादकीय",
  "उत्तर प्रदेश",
  "देश",
  "दुनिया",
  "खेल",
  "मनोरंजन",
  "बिजनेस",
];
