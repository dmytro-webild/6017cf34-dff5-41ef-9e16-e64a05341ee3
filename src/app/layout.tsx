import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Libre_Baskerville } from "next/font/google";



export const metadata: Metadata = {
  title: 'فاما | فروشگاه لباس حرفه ای',
  description: 'جدیدترین ترندهای لباس زنانه و مردانه را در فروشگاه فاما کشف کنید. خرید آسان، کیفیت بالا و استایل منحصر به فرد را تجربه کنید.',
  keywords: ["فروشگاه لباس, فاما, خرید لباس, مد روز, پوشاک زنانه, پوشاک مردانه, استایل شیک, کیفیت بالا"],
  openGraph: {
    "title": "فاما | فروشگاه لباس حرفه ای",
    "description": "جدیدترین ترندهای لباس زنانه و مردانه را در فروشگاه فاما کشف کنید. خرید آسان، کیفیت بالا و استایل منحصر به فرد را تجربه کنید.",
    "url": "https://www.fama.com",
    "siteName": "Fama",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/vertical-shot-suit-chair-shoes-briefcase_181624-10463.jpg",
        "alt": "Fama clothing collection"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "فاما | فروشگاه لباس حرفه ای",
    "description": "جدیدترین ترندهای لباس زنانه و مردانه را در فروشگاه فاما کشف کنید.",
    "images": [
      "http://img.b2bpic.net/free-photo/vertical-shot-suit-chair-shoes-briefcase_181624-10463.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"]
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"]
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${libreBaskerville.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
