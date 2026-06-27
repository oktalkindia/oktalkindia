import Image from "next/image";
import Link from "next/link";

const LOGO_WIDTH = 1448;
const LOGO_HEIGHT = 1086;

type SiteLogoProps = {
  className?: string;
  imageClassName?: string;
  priority?: boolean;
};

export default function SiteLogo({
  className = "",
  imageClassName = "h-9 w-auto sm:h-10",
  priority = false,
}: SiteLogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex shrink-0 items-center ${className}`}
      aria-label="OK Talk India home"
    >
      <Image
        src="/logo.webp"
        alt="OK Talk India"
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        className={imageClassName}
        priority={priority}
      />
    </Link>
  );
}
