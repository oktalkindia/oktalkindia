import { Lang } from "@/lib/i18n";
import { NewsItem } from "@/lib/types";

export function newsTitle(item: NewsItem, lang: Lang): string {
  const localized = lang === "en" ? item.title_en || item.title : item.title;
  return localized?.trim() || (lang === "en" ? "Demo news update" : "डेमो समाचार अपडेट");
}

export function newsShortDesc(item: NewsItem, lang: Lang): string {
  const localized = lang === "en" ? item.short_desc_en || item.short_desc : item.short_desc;
  return localized?.trim() || (lang === "en" ? "Details are being updated." : "विवरण अपडेट किया जा रहा है।");
}

export function newsContent(item: NewsItem, lang: Lang): string {
  const localized = lang === "en" ? item.content_en || item.content : item.content;
  return localized?.trim() || (lang === "en" ? "<p>Full report will be updated shortly.</p>" : "<p>पूरी रिपोर्ट जल्द अपडेट की जाएगी।</p>");
}
