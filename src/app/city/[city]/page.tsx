import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import DistrictPage from "@/components/district-page";
import { resolveCityName } from "@/lib/constants";
import { getDistrictByName, getDistrictBySlug, getDistrictSlug } from "@/lib/districts";
import { buildDistrictMetadata } from "@/lib/seo";

interface Props {
  params: { city: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const district = getDistrictBySlug(params.city) || getDistrictByName(resolveCityName(params.city));
  const name = district?.name || resolveCityName(params.city);
  const slug = district?.slug || getDistrictSlug(name);
  return district
    ? buildDistrictMetadata(district.name, district.nameEn, district.slug)
    : buildDistrictMetadata(name, name, slug);
}

export default function CityPage({ params }: Props) {
  const bySlug = getDistrictBySlug(params.city);
  if (bySlug) {
    redirect(`/${bySlug.slug}`);
  }

  const name = resolveCityName(params.city);
  const byName = getDistrictByName(name);
  if (byName) {
    redirect(`/${byName.slug}`);
  }

  const slug = getDistrictSlug(name);
  if (!getDistrictBySlug(slug)) {
    notFound();
  }

  return <DistrictPage slug={slug} />;
}
