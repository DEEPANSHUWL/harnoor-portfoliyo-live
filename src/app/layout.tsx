import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/data/site";
import { works, thumb } from "@/data/works";

const title = `${site.name} — ${site.role}`;
const description = `${site.intro} Portfolio of ${site.name}.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  keywords: [
    "Harnoor waraich",
    "videographer",
    "video editor",
    "brand ads",
    "event videography",
    "reels",
    "Punjab",
    "Mohali",
  ],
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: thumb(works[0].id, 1200) }],
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#050507" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    url: site.url,
  };
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Inter:wght@400;500;600&display=swap"
        />
        <link rel="preconnect" href="https://drive.google.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="grain">{children}</body>
    </html>
  );
}
