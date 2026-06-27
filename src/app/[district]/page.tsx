import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DistrictPage from "@/components/district-page";
import { getDistrictBySlug } from "@/lib/districts";
import { buildDistrictMetadata, pageTitle, SITE_NAME } from "@/lib/seo";

interface Props {
  params: { district: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const district = getDistrictBySlug(params.district);
  if (!district) {
    return { title: pageTitle(SITE_NAME) };
  }

  return buildDistrictMetadata(district.name, district.nameEn, district.slug);
}

export default function DistrictRoutePage({ params }: Props) {
  const district = getDistrictBySlug(params.district);
  if (!district) {
    notFound();
  }

  return <DistrictPage slug={district.slug} />;
}
