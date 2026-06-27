import Breadcrumb from "@/components/breadcrumb";
import NewsCard from "@/components/news-card";
import PageShell from "@/components/page-shell";
import { getDistrictBySlug } from "@/lib/districts";
import { parseLang, t } from "@/lib/i18n";
import { getNewsByCity, getPublishedNews } from "@/lib/repository";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";

export default async function DistrictPage({ slug }: { slug: string }) {
  const district = getDistrictBySlug(slug);
  if (!district) {
    notFound();
  }

  const items = await getNewsByCity(district.name, 40);
  const latest = !items.length ? await getPublishedNews(8) : [];
  const lang = parseLang(cookies().get("site_lang")?.value);
  const txt = t(lang);

  return (
    <PageShell lang={lang} selectedDistrictSlug={district.slug}>
      <Breadcrumb items={[{ label: txt.home, href: "/" }, { label: district.name }]} />

      <div className="mb-5 rounded-2xl border border-gray-200/80 bg-white p-4 shadow-sm sm:p-5">
        <h1 className="text-3xl font-black text-gray-900">{district.name}</h1>
        <p className="mt-2 text-sm text-gray-600">
          {lang === "hi"
            ? `${district.name} और आसपास की ताज़ा खबरें`
            : `Latest news from ${district.nameEn} and nearby areas`}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <NewsCard key={item.id} item={item} lang={lang} />
        ))}
      </div>

      {!items.length ? (
        <div className="mt-6 space-y-4">
          <p className="rounded-2xl border border-dashed border-gray-300 bg-white p-4 text-sm text-gray-600">{txt.noCityNews}</p>
          <h2 className="text-xl font-bold text-gray-900">{txt.viewAllLatest}</h2>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {latest.map((item) => (
              <NewsCard key={item.id} item={item} lang={lang} />
            ))}
          </div>
        </div>
      ) : null}
    </PageShell>
  );
}
