import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "@/components/layout/ClientLayout";

export const metadata: Metadata = {
  title: {
    default: "CreatorHub SG — Anker TikTok Content Hub for Singapore KOLs",
    template: "%s | CreatorHub SG",
  },
  description:
    "Anker Singapore TikTok KOL content intelligence hub. Discover Soundcore, Anker, eufy products, get TikTok script ideas, and access bilingual shooting guides built for SG creators.",
  keywords: [
    "Singapore TikTok",
    "Anker KOL",
    "Soundcore SG",
    "TikTok creator",
    "eufy SG",
    "Anker Singapore",
    "content strategy",
    "TikTok templates",
    "creator economy",
  ],
  openGraph: {
    title: "CreatorHub SG — Anker TikTok Content Hub",
    description:
      "Bilingual content strategy, product inspiration, and script templates for Singapore Anker KOLs. Soundcore, Anker, eufy products.",
    type: "website",
    locale: "en_SG",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-SG">
      <body className="min-h-screen flex flex-col">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
