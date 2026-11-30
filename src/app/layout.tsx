import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CraftPaddle — Software solutions for operations",
  description:
    "CraftPaddle builds CRM, ERP, HRMS, websites, mobile apps, and custom software that solve real operational problems.",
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
