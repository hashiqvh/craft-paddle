import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CraftPaddle — Software solutions studio",
  description:
    "CraftPaddle designs and ships operational software — CRM, ERP, HRMS, web, and mobile — with a clear first slice and a clean handoff.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/fonts/fonts.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
