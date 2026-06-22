import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "CreatorHub SG — TikTok Content Intelligence for Singapore Creators",
    template: "%s | CreatorHub SG",
  },
  description:
    "Discover trending products, get TikTok script ideas, and access content templates built for Singapore creators. Product inspiration, case studies, and content strategy for SG TikTok KOLs.",
  keywords: [
    "Singapore TikTok",
    "TikTok creator",
    "SG KOL",
    "content strategy",
    "product review",
    "TikTok templates",
    "creator economy",
    "Singapore influencer",
  ],
  openGraph: {
    title: "CreatorHub SG — TikTok Content Intelligence",
    description:
      "Content strategy, product inspiration, and script templates for Singapore TikTok creators.",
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
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
