import Link from "next/link";
import SiteLogo from "@/components/site-logo";
import { Lang, t } from "@/lib/i18n";

export default function SiteFooter({ lang }: { lang: Lang }) {
  const txt = t(lang);

  return (
    <footer className="mt-10 border-t border-gray-200 bg-gradient-to-b from-white to-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <SiteLogo imageClassName="h-10 w-auto max-w-[200px] object-contain" />
          <span className="text-xs text-gray-500">{txt.footerTag}</span>
        </div>

        <div className="grid gap-4 text-sm text-gray-700 sm:grid-cols-2 lg:grid-cols-5">
          <Link href="#" className="hover:text-red-700">{txt.about}</Link>
          <Link href="#" className="hover:text-red-700">{txt.advertise}</Link>
          <Link href="#" className="hover:text-red-700">{txt.privacy}</Link>
          <Link href="#" className="hover:text-red-700">{txt.contact}</Link>
          <span>{txt.otherSites}</span>
        </div>

        <p className="mt-6 text-xs text-gray-500">© {new Date().getFullYear()} OK Talk India. All rights reserved.</p>
      </div>
    </footer>
  );
}
