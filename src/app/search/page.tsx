import type { Metadata } from "next";
import { cookies } from "next/headers";
import Breadcrumb from "@/components/breadcrumb";
import NewsCard from "@/components/news-card";
import PageShell from "@/components/page-shell";
import { parseLang, t } from "@/lib/i18n";
import { getPublishedNews, searchPublishedNews } from "@/lib/repository";
import { buildSearchMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

interface SearchPageProps {
  searchParams: {
    q?: string;
  };
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const query = typeof searchParams.q === "string" ? searchParams.q.trim() : "";
  return buildSearchMetadata(query || undefined);
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const lang = parseLang(cookies().get("site_lang")?.value);
  const txt = t(lang);
  const query = typeof searchParams.q === "string" ? searchParams.q.trim() : "";
  const results = query ? await searchPublishedNews(query, 60) : await getPublishedNews(60);
  const suggestions = !results.length ? await getPublishedNews(12) : [];

  return (
    <PageShell lang={lang}>
      <Breadcrumb items={[{ label: txt.home, href: "/" }, { label: txt.searchResults }]} />

      <div className="mb-5 rounded-2xl border border-gray-200/80 bg-white p-4 shadow-sm sm:p-5">
        <h1 className="text-2xl font-black text-gray-900 sm:text-3xl">{txt.searchResults}</h1>
        <p className="mt-2 text-sm text-gray-600">
          {query ? `${txt.showingResultsFor}: "${query}"` : txt.viewAllLatest}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {results.map((item) => (
          <NewsCard key={item.id} item={item} lang={lang} />
        ))}
      </div>

      {!results.length ? (
        <section className="mt-6 space-y-4">
          <p className="rounded-2xl border border-dashed border-gray-300 bg-white p-4 text-sm text-gray-600">{txt.noResults}</p>
          <h2 className="text-xl font-bold text-gray-900">{txt.viewAllLatest}</h2>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {suggestions.map((item) => (
              <NewsCard key={item.id} item={item} lang={lang} />
            ))}
          </div>
        </section>
      ) : null}
    </PageShell>
  );
}
