import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { company, hero } from "@/content/site";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: `${company.name}: ${hero.title.join(" ")}`,
  description: hero.lead,
  openGraph: { title: company.name, description: hero.lead, url: company.url, siteName: company.name, type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-dvh font-sans">{children}</body>
    </html>
  );
}
