import Link from "next/link";
import { Lang, t } from "@/lib/i18n";
import { newsTitle } from "@/lib/localize-news";
import { getDistrictHref, getDistrictSlug } from "@/lib/districts";
import { formatDateTime } from "@/lib/time";
import { NewsItem } from "@/lib/types";

export default function CityBlock({ city, items, lang }: { city: string; items: NewsItem[]; lang: Lang }) {
  const txt = t(lang);
  const topItems = items.slice(0, 5);

  return (
    <section className="rounded-xl border border-gray-200 bg-slate-50/60 p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-xl font-black text-gray-900">{city}</h2>
        <Link href={getDistrictHref(getDistrictSlug(city))} className="rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white hover:bg-red-700">
          {txt.readMore}
        </Link>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {topItems.map((item) => (
          <Link key={item.id} href={`/news/${item.slug}`} className="block rounded-lg border border-gray-200 bg-white p-2.5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            {item.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={item.image} alt={newsTitle(item, lang)} loading="lazy" className="mb-2 h-24 w-full rounded object-cover" />
            ) : (
              <div className="mb-2 h-24 w-full rounded bg-gray-100" />
            )}
            <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-gray-900 hover:text-red-700">{newsTitle(item, lang)}</h3>
            <p className="mt-1 text-[11px] text-gray-500">{formatDateTime(item.publish_date)}</p>
          </Link>
        ))}
      </div>
      {!topItems.length ? (
        <p className="mt-3 rounded-lg border border-dashed border-gray-300 bg-white p-3 text-sm text-gray-600">{txt.noCityNews}</p>
      ) : null}
    </section>
  );
}
