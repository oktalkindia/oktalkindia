import Link from "next/link";
import NewsCard from "@/components/news-card";
import NewsListRow from "@/components/news-list-row";
import { Lang, t } from "@/lib/i18n";
import { slugify } from "@/lib/slug";
import { NewsItem } from "@/lib/types";

export default function CategoryBlock({
  title,
  items,
  lang,
  variant = "default",
}: {
  title: string;
  items: NewsItem[];
  lang: Lang;
  variant?: "default" | "home";
}) {
  const txt = t(lang);

  if (variant === "home") {
    return (
      <section className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3 sm:px-5">
          <h2 className="text-lg font-black text-gray-900 sm:text-xl">{title}</h2>
          <Link
            href={`/category/${slugify(title)}`}
            className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-700 transition hover:bg-red-100"
          >
            {txt.readMore}
          </Link>
        </div>

        <div className="divide-y divide-gray-100">
          {items.slice(0, 4).map((item, index) => (
            <NewsListRow key={item.id} item={item} lang={lang} index={index + 1} />
          ))}
        </div>

        {!items.length ? (
          <p className="p-4 text-sm text-gray-600">{txt.noCategoryNews}</p>
        ) : null}
      </section>
    );
  }

  return (
    <section className="rounded-xl border border-gray-200 bg-slate-50/60 p-4">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-black text-gray-900">{title}</h2>
        <Link href={`/category/${slugify(title)}`} className="rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-bold text-red-700 hover:bg-red-100">
          {txt.readMore}
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.slice(0, 4).map((item) => (
          <NewsCard key={item.id} item={item} lang={lang} />
        ))}
      </div>
      {!items.length ? (
        <p className="rounded-lg border border-dashed border-gray-300 bg-white p-3 text-sm text-gray-600">{txt.noCategoryNews}</p>
      ) : null}
    </section>
  );
}
