import type { Metadata, Viewport } from "next";
import { buildDefaultMetadata } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = buildDefaultMetadata();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#d71920",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hi">
      <body className="font-sans">{children}</body>
    </html>
  );
}
