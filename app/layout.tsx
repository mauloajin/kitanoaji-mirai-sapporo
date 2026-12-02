import "./google-name.css";
import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://kitanoaji-mirai-sapporo.vercel.app";
const storeName = "北の味 海来";
const description =
  "札幌駅・さっぽろ駅から徒歩約5分の北の味 海来。旬の海鮮、刺身、握り寿司、北海道の地酒、コース、予約、営業時間、アクセスをご案内します。";

const originalMetadata: Metadata = {
  verification: { google: "ayHXvvh7MAYyEd0yabm5xYrI98qeN_1bfcLkvUPkbrM" },
  metadataBase: new URL(siteUrl),
  title: `${storeName}｜札幌駅徒歩約5分`,
  description,
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: `${storeName}｜札幌駅徒歩約5分`,
    description,
    url: siteUrl,
    siteName: storeName,
    locale: "ja_JP",
    type: "website", images: [{url:"/images/sashimi.webp",width:1400,height:933,alt:"北の味 海来の刺身盛り合わせ"}]
  },
  twitter: {
    card: "summary_large_image",
    title: `${storeName}｜札幌駅徒歩約5分`,
    description
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}

export const metadata = {...originalMetadata, title:"北の味 海来｜和食海鮮居酒屋 札幌駅", openGraph:{...originalMetadata.openGraph,title:"北の味 海来｜和食海鮮居酒屋 札幌駅"},twitter:{...originalMetadata.twitter,title:"北の味 海来｜和食海鮮居酒屋 札幌駅"}};
