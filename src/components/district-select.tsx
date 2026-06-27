"use client";

import { useRouter } from "next/navigation";
import { ChangeEvent } from "react";
import { DEFAULT_DISTRICT_SLUG, UP_DISTRICTS } from "@/lib/districts";
import { Lang } from "@/lib/i18n";

type Props = {
  lang: Lang;
  id?: string;
  className?: string;
  selectedSlug?: string;
  onNavigate?: () => void;
};

export default function DistrictSelect({
  lang,
  id = "district",
  className = "",
  selectedSlug = DEFAULT_DISTRICT_SLUG,
  onNavigate,
}: Props) {
  const router = useRouter();

  function onChange(event: ChangeEvent<HTMLSelectElement>) {
    const value = event.target.value;
    if (value) {
      onNavigate?.();
      router.push(value);
    }
  }

  return (
    <div className={className}>
      <label htmlFor={id} className="sr-only">
        {lang === "hi" ? "जिला चुनें" : "Choose district"}
      </label>
      <select
        id={id}
        value={`/${selectedSlug}`}
        onChange={onChange}
        className="w-full rounded-full border border-red-200 bg-white px-3 py-2 text-sm font-semibold text-gray-800 shadow-sm outline-none transition hover:border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100"
      >
        {UP_DISTRICTS.map((district) => (
          <option key={district.slug} value={`/${district.slug}`}>
            {lang === "en" ? district.nameEn : district.name}
          </option>
        ))}
      </select>
    </div>
  );
}
