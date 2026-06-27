import Link from "next/link";
import { Lang } from "@/lib/i18n";
import { newsShortDesc, newsTitle } from "@/lib/localize-news";
import { NewsItem } from "@/lib/types";
import { formatDateTime } from "@/lib/time";

export default function NewsListRow({
  item,
  lang,
  showDesc = false,
  index,
}: {
  item: NewsItem;
  lang: Lang;
  showDesc?: boolean;
  index?: number;
}) {
  const title = newsTitle(item, lang);

  return (
    <article className="group overflow-hidden rounded-xl border border-gray-200/80 bg-white transition hover:border-red-200 hover:shadow-md">
      <Link href={`/news/${item.slug}`} className="flex gap-3 p-3 sm:gap-4">
        {typeof index === "number" ? (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-600 text-sm font-black text-white">
            {index}
          </span>
        ) : null}
        {item.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.image}
            alt={title}
            loading="lazy"
            className="h-20 w-28 shrink-0 rounded-lg object-cover sm:h-24 sm:w-32"
          />
        ) : (
          <div className="flex h-20 w-28 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-xs text-gray-400 sm:h-24 sm:w-32">
            No image
          </div>
        )}
        <div className="min-w-0 flex-1 py-0.5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-red-600">{item.category}</p>
          <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-gray-900 group-hover:text-red-700 sm:text-base">
            {title}
          </h3>
          {showDesc ? (
            <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-gray-600">{newsShortDesc(item, lang)}</p>
          ) : null}
          <p className="mt-2 text-xs text-gray-500">
            {item.city} • {formatDateTime(item.publish_date)}
          </p>
        </div>
      </Link>
    </article>
  );
}
