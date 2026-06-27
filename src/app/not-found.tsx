import type { Metadata } from "next";
import Link from "next/link";
import { pageTitle } from "@/lib/seo";

export const metadata: Metadata = {
  title: pageTitle("Page Not Found"),
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-100 px-4 text-center">
      <h1 className="text-4xl font-black text-gray-900">404</h1>
      <p className="mt-3 text-lg text-gray-600">यह पेज नहीं मिला | Page not found</p>
      <Link href="/" className="mt-6 rounded-lg bg-red-600 px-5 py-2 font-semibold text-white hover:bg-red-700">
        OK Talk India Home
      </Link>
    </div>
  );
}
