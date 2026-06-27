import type { Metadata } from "next";
import { cookies } from "next/headers";
import Breadcrumb from "@/components/breadcrumb";
import NewsCard from "@/components/news-card";
import PageShell from "@/components/page-shell";
import { resolveCategoryName } from "@/lib/constants";
import { parseLang, t } from "@/lib/i18n";
import { getNewsByCategory, getPublishedNews } from "@/lib/repository";
import { buildCategoryMetadata } from "@/lib/seo";
import { decodeSlug, slugify } from "@/lib/slug";

interface Props {
  params: { cat: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { cat } = params;
  const name = resolveCategoryName(decodeSlug(cat));
  return buildCategoryMetadata(name, slugify(name));
}

export default async function CategoryPage({ params }: Props) {
  const { cat } = params;
  const name = resolveCategoryName(decodeSlug(cat));
  const items = await getNewsByCategory(name, 40);
  const latest = !items.length ? await getPublishedNews(8) : [];
  const lang = parseLang(cookies().get("site_lang")?.value);
  const txt = t(lang);

  return (
    <PageShell lang={lang}>
      <Breadcrumb items={[{ label: txt.home, href: "/" }, { label: name }]} />

      <div className="mb-5 rounded-2xl border border-gray-200/80 bg-white p-4 shadow-sm sm:p-5">
        <h1 className="text-3xl font-black text-gray-900">{name}</h1>
        <p className="mt-2 text-sm text-gray-600">{txt.categoryStreams}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <NewsCard key={item.id} item={item} lang={lang} />
        ))}
      </div>

      {!items.length ? (
        <div className="mt-6 space-y-4">
          <p className="rounded-2xl border border-dashed border-gray-300 bg-white p-4 text-sm text-gray-600">{txt.noCategoryNews}</p>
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
