import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://www.craftpaddle.com";

export const metadata: Metadata = {
  // Must match the canonical host (apex 308s → www; crawlers often skip OG redirects)
  metadataBase: new URL(siteUrl),
  title: "CraftPaddle — Software solutions studio",
  description:
    "CraftPaddle designs and ships operational software — CRM, ERP, HRMS, web, and mobile — with a clear first slice and a clean handoff.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "CraftPaddle",
    title: "CraftPaddle — Software solutions studio",
    description:
      "Operational software for growing teams — CRM, ERP, HRMS, web, and mobile, built with a clear first slice and a clean handoff.",
    images: [
      {
        url: `${siteUrl}/og.png`,
        secureUrl: `${siteUrl}/og.png`,
        type: "image/png",
        width: 1200,
        height: 630,
        alt: "CraftPaddle — Software solutions studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CraftPaddle — Software solutions studio",
    description:
      "Operational software for growing teams — CRM, ERP, HRMS, web, and mobile, built with a clear first slice and a clean handoff.",
    images: [`${siteUrl}/og.png`],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
