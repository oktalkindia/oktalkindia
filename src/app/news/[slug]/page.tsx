import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import AdSlot, { adFromBanner } from "@/components/ad-slot";
import Breadcrumb from "@/components/breadcrumb";
import MainNav from "@/components/main-nav";
import NewsCard from "@/components/news-card";
import { SponsoredRail, SponsoredStrip } from "@/components/sponsored-ads";
import SiteFooter from "@/components/site-footer";
import JsonLd from "@/components/json-ld";
import { DEFAULT_DISTRICT_SLUG } from "@/lib/districts";
import { parseLang, t } from "@/lib/i18n";
import { newsContent, newsTitle } from "@/lib/localize-news";
import {
  getActiveBanners,
  getNewsBySlug,
  getRelatedNews,
  incrementViews,
} from "@/lib/repository";
import { buildNewsMetadata, breadcrumbJsonLd, newsArticleJsonLd, pageTitle } from "@/lib/seo";
import { formatDateTime } from "@/lib/time";

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = params;
  const item = await getNewsBySlug(slug);

  if (!item) {
    return { title: pageTitle("News Not Found") };
  }

  return buildNewsMetadata(item);
}

export default async function NewsPage({ params }: Props) {
  const { slug } = params;
  const item = await getNewsBySlug(slug);

  if (!item) {
    notFound();
  }

  await incrementViews(item.id);
  const [related, banners] = await Promise.all([getRelatedNews(item.category, item.id), getActiveBanners()]);
  const lang = parseLang(cookies().get("site_lang")?.value);
  const txt = t(lang);
  const localizedTitle = newsTitle(item, lang);
  const localizedContent = newsContent(item, lang);

  const topBanner = banners.find((entry) => entry.placement === "top");
  const railBanners = banners.filter((entry) => entry.placement === "sidebar" || entry.placement === "article_sidebar");
  const stripBanners = [...banners.filter((entry) => entry.placement === "top"), ...railBanners];
  const topAd = adFromBanner(topBanner, "Article Top Banner");

  return (
    <div className="min-h-screen bg-[#f4f6f8]">
      <JsonLd
        data={[
          newsArticleJsonLd(item),
          breadcrumbJsonLd([
            { name: txt.home, href: "/" },
            { name: item.category },
            { name: localizedTitle },
          ]),
        ]}
      />
      <MainNav lang={lang} selectedDistrictSlug={DEFAULT_DISTRICT_SLUG} />

      <main className="mx-auto max-w-7xl px-4 py-5">
        <AdSlot
          label={txt.sponsoredAd}
          variant="leaderboard"
          className="mb-5"
          image={topAd.image}
          title={topAd.title}
          linkUrl={topAd.linkUrl}
        />

        <Breadcrumb items={[{ label: txt.home, href: "/" }, { label: item.category }, { label: localizedTitle }]} />

        <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
          <article className="rounded-2xl border border-gray-200/80 bg-white p-4 shadow-sm sm:p-6">
            <h1 className="text-2xl font-black leading-tight text-gray-900 sm:text-4xl">{localizedTitle}</h1>
            <p className="mb-4 mt-3 text-sm text-gray-600">{item.city} • {formatDateTime(item.publish_date)}</p>

            {item.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={item.image} alt={localizedTitle} className="mb-5 w-full rounded-xl object-cover" />
            ) : null}

            <div className="mb-5 flex flex-wrap items-center gap-2 text-sm">
              <span className="rounded-full bg-red-100 px-3 py-1 font-semibold text-red-700">{item.category}</span>
              <span className="rounded-full bg-gray-100 px-3 py-1 text-gray-600">{item.city}</span>
              <span className="text-gray-500">{txt.views}: {item.views + 1}</span>
            </div>

            <div className="prose-content text-base leading-8 text-gray-800" dangerouslySetInnerHTML={{ __html: localizedContent }} />

            <div className="mt-8 flex flex-wrap gap-2">
              <button className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white">{txt.shareFb}</button>
              <button className="rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-white">{txt.shareX}</button>
              <button className="rounded-full bg-green-600 px-4 py-2 text-sm font-semibold text-white">{txt.shareWa}</button>
            </div>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-[6.5rem]">
              <SponsoredRail banners={railBanners} label={txt.sponsoredAd} count={4} />
            </div>
          </aside>
        </div>

        <SponsoredStrip banners={stripBanners} label={txt.sponsoredAd} count={4} className="mt-8" />

        <section className="mt-10">
          <h2 className="mb-4 text-2xl font-black text-gray-900">{txt.relatedNews}</h2>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {related.map((news) => (
              <NewsCard key={news.id} item={news} lang={lang} />
            ))}
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
