import type { Metadata } from "next";
import { cookies } from "next/headers";
import {
  organizationJsonLd,
  pageTitle,
  SITE_DESCRIPTION_HI,
  SITE_NAME,
} from "@/lib/seo";
import JsonLd from "@/components/json-ld";
import Link from "next/link";
import AdSlot, { adFromBanner } from "@/components/ad-slot";
import BreakingSlider from "@/components/breaking-slider";
import CategoryBlock from "@/components/category-block";
import MainNav from "@/components/main-nav";
import NewsCard from "@/components/news-card";
import NewsListRow from "@/components/news-list-row";
import { SponsoredRail, SponsoredStrip } from "@/components/sponsored-ads";
import SiteFooter from "@/components/site-footer";
import { CATEGORY_BLOCKS } from "@/lib/constants";
import { DEFAULT_DISTRICT_SLUG } from "@/lib/districts";
import { parseLang, t } from "@/lib/i18n";
import { newsShortDesc, newsTitle } from "@/lib/localize-news";
import {
  getActiveBanners,
  getBreakingNews,
  getFeaturedNews,
  getNewsByCategory,
  getPublishedNews,
} from "@/lib/repository";
import { formatDateTime } from "@/lib/time";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: pageTitle("Uttar Pradesh Hindi News"),
  description: SITE_DESCRIPTION_HI,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${SITE_NAME} | Uttar Pradesh Hindi News`,
    description: SITE_DESCRIPTION_HI,
    url: "/",
  },
};

export default async function HomePage() {
  const lang = parseLang(cookies().get("site_lang")?.value);
  const txt = t(lang);

  const [breaking, featured, latest, banners] = await Promise.all([
    getBreakingNews(5),
    getFeaturedNews(6),
    getPublishedNews(30),
    getActiveBanners(),
  ]);

  const lead = featured[0] || latest[0];
  const trending = (featured.length ? featured : latest).slice(1, 6);
  const latestGrid = latest.slice(0, 8);
  const latestList = latest.slice(8, 14);

  const categoryMap = await Promise.all(
    CATEGORY_BLOCKS.map(async (category) => ({ category, items: await getNewsByCategory(category, 4) })),
  );

  const topBanner = banners.find((item) => item.placement === "top");
  const railBanners = banners.filter((item) => item.placement === "sidebar" || item.placement === "article_sidebar");
  const stripBanners = [...banners.filter((item) => item.placement === "top"), ...railBanners];
  const topAd = adFromBanner(topBanner, "Leaderboard Banner");

  return (
    <div className="min-h-screen bg-[#f4f6f8]">
      <JsonLd data={organizationJsonLd()} />
      <MainNav lang={lang} selectedDistrictSlug={DEFAULT_DISTRICT_SLUG} />

      <main className="mx-auto max-w-7xl px-4 py-5">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="min-w-0 space-y-7">
            <BreakingSlider items={breaking} lang={lang} />

            <section className="grid gap-4 lg:grid-cols-[1.45fr_1fr]">
              <div>
                {lead ? (
                  <article className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm">
                    <Link href={`/news/${lead.slug}`} className="block">
                      <div className="relative">
                        {lead.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={lead.image}
                            alt={newsTitle(lead, lang)}
                            loading="eager"
                            className="h-56 w-full object-cover sm:h-72"
                          />
                        ) : (
                          <div className="h-56 bg-gray-100 sm:h-72" />
                        )}
                        <span className="absolute left-4 top-4 rounded-full bg-red-600 px-3 py-1 text-[11px] font-black tracking-wide text-white">
                          {txt.featured}
                        </span>
                      </div>
                      <div className="space-y-3 p-4 sm:p-5">
                        <p className="text-xs font-semibold text-gray-500">
                          {lead.city} • {formatDateTime(lead.publish_date)}
                        </p>
                        <h1 className="text-2xl font-black leading-tight text-gray-900 transition hover:text-red-700 sm:text-3xl">
                          {newsTitle(lead, lang)}
                        </h1>
                        <p className="text-sm leading-relaxed text-gray-700 sm:text-base">{newsShortDesc(lead, lang)}</p>
                      </div>
                    </Link>
                  </article>
                ) : (
                  <p className="rounded-2xl bg-white p-4 text-gray-600">{txt.noFeatured}</p>
                )}
              </div>

              <div className="rounded-2xl border border-gray-200/80 bg-white p-3 shadow-sm sm:p-4">
                <div className="mb-3 flex items-center justify-between border-b border-gray-100 pb-3">
                  <h2 className="text-base font-black text-gray-900 sm:text-lg">{txt.trendingNow}</h2>
                  <Link href="/search" className="text-xs font-bold text-red-700 hover:text-red-800">
                    {txt.viewAllLatest}
                  </Link>
                </div>
                <div className="space-y-2">
                  {trending.map((item, index) => (
                    <NewsListRow key={item.id} item={item} lang={lang} index={index + 1} />
                  ))}
                </div>
              </div>
            </section>

            <AdSlot
              label={txt.sponsoredAd}
              variant="leaderboard"
              image={topAd.image}
              title={topAd.title}
              linkUrl={topAd.linkUrl}
            />

            <section className="space-y-4">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-black text-gray-900">{txt.latestNews}</h2>
                  <p className="mt-1 text-sm text-gray-600">{txt.topStories}</p>
                </div>
                <Link href="/search" className="rounded-full bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700">
                  {txt.viewAllLatest}
                </Link>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {latestGrid.map((item) => (
                  <NewsCard key={item.id} item={item} lang={lang} />
                ))}
              </div>

              <div className="space-y-2 rounded-2xl border border-gray-200/80 bg-white p-3 shadow-sm sm:p-4">
                {latestList.map((item) => (
                  <NewsListRow key={item.id} item={item} lang={lang} showDesc />
                ))}
              </div>
            </section>

            <SponsoredStrip banners={stripBanners} label={txt.sponsoredAd} count={4} />

            <section className="space-y-5">
              <div>
                <h2 className="text-2xl font-black text-gray-900">{txt.exploreCategories}</h2>
                <p className="mt-1 text-sm text-gray-600">{txt.categoryStreams}</p>
              </div>

              {categoryMap.map(({ category, items }, index) => (
                <div key={category} className="space-y-5">
                  <CategoryBlock title={category} items={items} lang={lang} variant="home" />
                  {index === 2 ? (
                    <AdSlot
                      label={txt.sponsoredAd}
                      variant="leaderboard"
                      {...adFromBanner(stripBanners[0], "Mid-page Banner")}
                    />
                  ) : null}
                </div>
              ))}
            </section>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-[6.5rem]">
              <SponsoredRail banners={railBanners} label={txt.sponsoredAd} count={4} />
            </div>
          </aside>
        </div>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
