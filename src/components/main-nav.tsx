"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import DistrictSelect from "@/components/district-select";
import SiteLogo from "@/components/site-logo";
import { getNavHref, getNavItems, getSidebarNavItems } from "@/lib/constants";
import { Lang, t } from "@/lib/i18n";
import { getIstDateTime } from "@/lib/time";

const DISTRICT_NAV_LABELS = new Set(["जिला चुनें", "choose district"]);

export default function MainNav({
  lang,
  selectedDistrictSlug,
}: {
  lang: Lang;
  selectedDistrictSlug?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [now, setNow] = useState(getIstDateTime());
  const [searchTerm, setSearchTerm] = useState(searchParams.get("q") || "");
  const items = getNavItems(lang);
  const sidebarItems = getSidebarNavItems(lang);
  const linkItems = sidebarItems.filter((item) => item.type === "link");
  const txt = t(lang);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setNow(getIstDateTime()), 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setSearchTerm(searchParams.get("q") || "");
  }, [searchParams]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  function changeLang(next: Lang) {
    document.cookie = `site_lang=${next}; path=/; max-age=${60 * 60 * 24 * 365}`;
    router.refresh();
  }

  function onSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = searchTerm.trim();
    if (!q) {
      router.push(pathname === "/search" ? pathname : "/search");
      return;
    }
    router.push(`/search?q=${encodeURIComponent(q)}`);
  }

  function closeMenu() {
    setOpen(false);
  }

  function isActiveLink(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const searchForm = (className: string, inputClassName: string) => (
    <form
      onSubmit={onSearchSubmit}
      className={`flex items-center gap-1 rounded-full border border-gray-300 bg-white px-2 py-1 shadow-sm ${className}`}
    >
      <input
        type="search"
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        aria-label={txt.search}
        placeholder={txt.searchPlaceholder}
        className={`bg-transparent text-[11px] text-gray-700 outline-none ${inputClassName}`}
      />
      <button type="submit" aria-label={txt.search} className="shrink-0 rounded-full px-1.5 text-sm text-gray-600 hover:text-red-700">
        🔍
      </button>
    </form>
  );

  const utilityBar = (
    <div className="border-b border-gray-100 bg-slate-50/90 text-xs text-gray-700">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-end gap-2 px-4 py-1.5 sm:gap-3">
        <span className="mr-auto rounded-full bg-gray-100 px-2 py-1 text-[11px] font-medium text-gray-600 sm:mr-0">
          IST: {now}
        </span>

        <div className="flex items-center rounded-full border border-gray-300 bg-white p-0.5 shadow-sm">
          <button
            type="button"
            onClick={() => changeLang("hi")}
            className={`rounded-full px-2.5 py-1 font-semibold ${lang === "hi" ? "bg-red-600 text-white" : "text-gray-700"}`}
          >
            हिंदी
          </button>
          <button
            type="button"
            onClick={() => changeLang("en")}
            className={`rounded-full px-2.5 py-1 font-semibold ${lang === "en" ? "bg-red-600 text-white" : "text-gray-700"}`}
          >
            English
          </button>
        </div>

        {searchForm("hidden lg:flex", "w-28 sm:w-40")}
      </div>
    </div>
  );

  const mobileMenu =
    open && mounted
      ? createPortal(
          <div className="fixed inset-0 z-[200] lg:hidden" role="dialog" aria-modal="true" aria-label={txt.menu}>
            <button
              type="button"
              aria-label={txt.closeMenu}
              className="fixed inset-0 bg-black/50"
              onClick={closeMenu}
            />

            <aside className="fixed inset-y-0 right-0 flex h-[100dvh] w-[min(92vw,340px)] flex-col bg-white shadow-2xl">
              <div className="flex shrink-0 items-center justify-between border-b border-gray-200 px-4 py-3">
                <span className="text-sm font-black text-gray-900">{txt.menu}</span>
                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label={txt.closeMenu}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              <div className="shrink-0 border-b border-red-100 bg-gradient-to-br from-red-50 to-orange-50 px-4 py-3">
                <p className="mb-2 text-sm font-black text-red-700">{txt.chooseDistrict}</p>
                <DistrictSelect
                  lang={lang}
                  id="mobile-nav-district"
                  selectedSlug={selectedDistrictSlug}
                  onNavigate={closeMenu}
                />
              </div>

              <div className="relative min-h-0 flex-1">
                <div className="h-full overflow-y-auto overscroll-y-contain px-2 pb-6 pt-2 [-webkit-overflow-scrolling:touch]">
                  <nav>
                    {linkItems.map((item) => {
                      const active = isActiveLink(item.href);
                      return (
                        <Link
                          href={item.href}
                          key={item.id}
                          onClick={closeMenu}
                          className={`flex items-center justify-between border-b border-gray-100 px-3 py-3 text-sm font-bold transition ${
                            active
                              ? "bg-red-50 text-red-700"
                              : item.accent
                                ? "text-red-700 hover:bg-red-50"
                                : "text-gray-800 hover:bg-gray-50 hover:text-red-700"
                          }`}
                        >
                          <span>{item.label}</span>
                          {active ? <span className="text-[10px] font-black uppercase text-red-600">•</span> : null}
                        </Link>
                      );
                    })}
                  </nav>
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-white to-transparent" />
              </div>
            </aside>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur">
        {utilityBar}

        <nav className="mx-auto max-w-7xl px-4">
          <div className="flex items-center gap-2 py-2 lg:hidden">
            <SiteLogo priority imageClassName="h-8 w-auto max-w-[100px] shrink-0 object-contain object-left sm:max-w-[120px]" />
            {searchForm("min-w-0 flex-1", "min-w-0 w-full")}
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={txt.menu}
              aria-expanded={open}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-800 shadow-sm transition hover:border-red-300 hover:bg-red-50"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="hidden items-center gap-3 py-2 lg:flex">
            <SiteLogo priority imageClassName="h-10 w-auto max-w-[170px] shrink-0 object-contain" />
            <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto text-sm font-bold whitespace-nowrap">
              {items.map((item, idx) => {
                if (DISTRICT_NAV_LABELS.has(item.toLowerCase())) {
                  return (
                    <div key={item} className="min-w-[200px] max-w-[260px] shrink-0">
                      <DistrictSelect lang={lang} id="nav-district" selectedSlug={selectedDistrictSlug} />
                    </div>
                  );
                }

                return (
                  <Link
                    href={idx === 0 ? "/" : getNavHref(item)}
                    key={item}
                    className="rounded-full border border-transparent px-3 py-1.5 text-gray-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                  >
                    {item}
                  </Link>
                );
              })}
            </div>
          </div>
        </nav>
      </header>

      {mobileMenu}
    </>
  );
}
