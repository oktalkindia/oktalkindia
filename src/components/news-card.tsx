import Link from "next/link";
import { Lang } from "@/lib/i18n";
import { newsTitle } from "@/lib/localize-news";
import { NewsItem } from "@/lib/types";
import { formatDateTime } from "@/lib/time";

export default function NewsCard({
  item,
  compact = false,
  lang = "hi",
}: {
  item: NewsItem;
  compact?: boolean;
  lang?: Lang;
}) {
  const title = newsTitle(item, lang);

  return (
    <article className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link href={`/news/${item.slug}`} className="block">
        {item.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.image}
            alt={title}
            loading="lazy"
            className={`${compact ? "h-32" : "h-44"} w-full object-cover`}
          />
        ) : (
          <div className={`${compact ? "h-32" : "h-44"} flex items-center justify-center bg-gray-100 text-gray-500`}>No image</div>
        )}
        <div className="p-3.5">
          <p className="mb-1 text-xs font-medium text-gray-500">{item.city} • {formatDateTime(item.publish_date)}</p>
          <h3 className={`${compact ? "text-sm" : "text-base"} line-clamp-2 font-bold leading-snug text-gray-900 hover:text-red-700`}>
            {title}
          </h3>
        </div>
      </Link>
    </article>
  );
}
