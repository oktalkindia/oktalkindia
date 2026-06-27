import { BannerItem } from "@/lib/types";

type AdVariant = "compact" | "sidebar" | "leaderboard" | "square";

interface AdSlotProps {
  label?: string;
  image?: string | null;
  title?: string;
  linkUrl?: string | null;
  variant?: AdVariant;
  className?: string;
}

const VARIANT_STYLES: Record<AdVariant, { shell: string; image: string; placeholder: string }> = {
  compact: {
    shell: "p-2",
    image: "h-20 rounded-md object-cover",
    placeholder: "h-20 rounded-md",
  },
  sidebar: {
    shell: "p-2.5",
    image: "h-36 rounded-lg object-cover",
    placeholder: "h-36 rounded-lg",
  },
  leaderboard: {
    shell: "p-3",
    image: "h-24 sm:h-28 rounded-lg object-cover",
    placeholder: "h-24 sm:h-28 rounded-lg",
  },
  square: {
    shell: "p-2.5",
    image: "aspect-square rounded-lg object-cover",
    placeholder: "aspect-square rounded-lg",
  },
};

export default function AdSlot({
  label = "Advertisement",
  image,
  title = "Banner Ad",
  linkUrl,
  variant = "sidebar",
  className = "",
}: AdSlotProps) {
  const styles = VARIANT_STYLES[variant];

  const content = image ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={image} alt={title} loading="lazy" className={`w-full ${styles.image}`} />
  ) : (
    <div
      className={`flex w-full items-center justify-center border border-dashed border-amber-300 bg-white/80 text-center text-xs font-medium text-amber-700 ${styles.placeholder}`}
    >
      {title}
    </div>
  );

  return (
    <aside className={`rounded-xl border border-amber-200/80 bg-gradient-to-br from-amber-50 to-orange-50/60 shadow-sm ${styles.shell} ${className}`}>
      <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-amber-700/90">{label}</p>
      {linkUrl ? (
        <a href={linkUrl} target="_blank" rel="noopener noreferrer" className="block overflow-hidden">
          {content}
        </a>
      ) : (
        content
      )}
    </aside>
  );
}

export function adFromBanner(banner: BannerItem | undefined, fallbackTitle: string) {
  return {
    image: banner?.image ?? null,
    title: banner?.title ?? fallbackTitle,
    linkUrl: banner?.link_url ?? null,
  };
}
