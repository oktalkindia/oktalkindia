import AdSlot, { adFromBanner } from "@/components/ad-slot";
import { BannerItem } from "@/lib/types";

type Props = {
  banners: BannerItem[];
  label: string;
  count?: number;
  variant?: "compact" | "sidebar" | "leaderboard" | "square";
  className?: string;
  fallbackPrefix?: string;
};

export function SponsoredRail({
  banners,
  label,
  count = 4,
  variant = "sidebar",
  className = "",
  fallbackPrefix = "Ad",
}: Props) {
  const slots = Array.from({ length: count }, (_, index) => banners[index]);

  return (
    <div className={`space-y-3 ${className}`}>
      {slots.map((banner, index) => {
        const ad = adFromBanner(banner, `${fallbackPrefix} ${index + 1}`);
        return (
          <AdSlot
            key={banner?.id ?? index}
            label={label}
            variant={variant}
            image={ad.image}
            title={ad.title}
            linkUrl={ad.linkUrl}
          />
        );
      })}
    </div>
  );
}

export function SponsoredStrip({
  banners,
  label,
  count = 4,
  className = "",
  fallbackPrefix = "Sponsored",
}: Omit<Props, "variant">) {
  const slots = Array.from({ length: count }, (_, index) => banners[index]);

  return (
    <div className={`grid gap-3 sm:grid-cols-2 xl:grid-cols-4 ${className}`}>
      {slots.map((banner, index) => {
        const ad = adFromBanner(banner, `${fallbackPrefix} ${index + 1}`);
        return (
          <AdSlot
            key={banner?.id ?? index}
            label={label}
            variant="compact"
            image={ad.image}
            title={ad.title}
            linkUrl={ad.linkUrl}
          />
        );
      })}
    </div>
  );
}
