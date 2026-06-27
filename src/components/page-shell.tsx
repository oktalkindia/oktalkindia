import AdSlot, { adFromBanner } from "@/components/ad-slot";
import MainNav from "@/components/main-nav";
import { SponsoredRail, SponsoredStrip } from "@/components/sponsored-ads";
import SiteFooter from "@/components/site-footer";
import { DEFAULT_DISTRICT_SLUG } from "@/lib/districts";
import { Lang, t } from "@/lib/i18n";
import { getActiveBanners } from "@/lib/repository";

export default async function PageShell({
  lang,
  selectedDistrictSlug = DEFAULT_DISTRICT_SLUG,
  children,
}: {
  lang: Lang;
  selectedDistrictSlug?: string;
  children: React.ReactNode;
}) {
  const txt = t(lang);
  const banners = await getActiveBanners();
  const topBanner = banners.find((item) => item.placement === "top");
  const railBanners = banners.filter((item) => item.placement === "sidebar" || item.placement === "article_sidebar");
  const stripBanners = [...banners.filter((item) => item.placement === "top"), ...railBanners];

  const topAd = adFromBanner(topBanner, "Top Banner");

  return (
    <div className="min-h-screen bg-[#f4f6f8]">
      <MainNav lang={lang} selectedDistrictSlug={selectedDistrictSlug} />

      <main className="mx-auto max-w-7xl px-4 py-5">
        <AdSlot
          label={txt.sponsoredAd}
          variant="leaderboard"
          className="mb-5"
          image={topAd.image}
          title={topAd.title}
          linkUrl={topAd.linkUrl}
        />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="min-w-0">{children}</div>

          <aside className="hidden lg:block">
            <div className="sticky top-[6.5rem]">
              <SponsoredRail banners={railBanners} label={txt.sponsoredAd} count={4} />
            </div>
          </aside>
        </div>

        <SponsoredStrip banners={stripBanners} label={txt.sponsoredAd} count={4} className="mt-8 lg:hidden" />
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
