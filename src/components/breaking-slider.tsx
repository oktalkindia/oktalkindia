"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Lang, t } from "@/lib/i18n";
import { newsTitle } from "@/lib/localize-news";
import { NewsItem } from "@/lib/types";

export default function BreakingSlider({ items, lang }: { items: NewsItem[]; lang: Lang }) {
  const [active, setActive] = useState(0);
  const txt = t(lang);

  useEffect(() => {
    if (items.length < 2) return;
    const timer = setInterval(() => {
      setActive((value) => (value + 1) % items.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [items.length]);

  if (!items.length) return null;

  return (
    <section className="overflow-hidden rounded-2xl border border-red-200/70 bg-gradient-to-r from-red-50 via-white to-red-50 px-4 py-3 shadow-sm">
      <div className="mb-2 flex items-center gap-2 text-red-700">
        <span className="rounded-full bg-red-600 px-2.5 py-0.5 text-[10px] font-black tracking-wide text-white">BREAKING</span>
        <span className="text-xs font-bold sm:text-sm">{txt.breakingTop}</span>
      </div>

      <Link href={`/news/${items[active].slug}`} className="block text-lg font-black leading-snug text-gray-900 hover:text-red-700 sm:text-xl">
        {newsTitle(items[active], lang)}
      </Link>

      <div className="mt-3 flex gap-2">
        {items.map((item, index) => (
          <button
            key={item.id}
            onClick={() => setActive(index)}
            className={`h-1.5 flex-1 rounded-full ${index === active ? "bg-red-600" : "bg-red-200"}`}
            aria-label={`Show story ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
