import type { Metadata } from "next";
import { Bodoni_Moda, Tenor_Sans } from "next/font/google";
import { houseConfig } from "@/config/site.config";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap"
});

const tenor = Tenor_Sans({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-sans",
  display: "swap"
});

const OG_IMAGE_URL = "https://apoorv-xs.github.io/boutique-resort/og-image.png";

export const metadata: Metadata = {
  title: `${houseConfig.houseName} | ${houseConfig.tagline}`,
  description: houseConfig.heroSubtitle,
  openGraph: {
    type: "website",
    title: `${houseConfig.houseName} | ${houseConfig.tagline}`,
    description: houseConfig.heroSubtitle,
    url: "https://apoorv-xs.github.io/boutique-resort/",
    siteName: houseConfig.houseName,
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: `${houseConfig.houseName} heritage kasavu hero`
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: `${houseConfig.houseName} | ${houseConfig.tagline}`,
    description: houseConfig.heroSubtitle,
    images: [OG_IMAGE_URL]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const key = houseConfig.themeStorageKey;
  return (
    <html
      lang="en"
      data-theme="night"
      className={`${bodoni.variable} ${tenor.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preload" as="image" href="/boutique-resort/images/craft-study.webp" />
        <link rel="preload" as="image" href="/boutique-resort/images/craft-finished.webp" />
      </head>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('${key}');if(t==='day'||t==='night'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`
          }}
        />
        {children}
      </body>
    </html>
  );
}
