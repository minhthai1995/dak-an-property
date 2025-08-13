import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import StructuredData from "@/components/structured-data";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Đak An Property - Premium Coastal Real Estate Da Nang | 7,990m² Development Land",
  description: "Exclusive 7,990m² coastal development land on Vo Nguyen Giap Street, Da Nang. Adjacent to Four Seasons Resort, 450m from Ha My Beach. Full legal documentation, tourism development rights, premium investment opportunity.",
  keywords: "Da Nang real estate, coastal property Vietnam, Four Seasons Nam Hai, Ha My beach property, Vietnam land investment, Dien Ban Dong property, tourism development land, beachfront real estate",
  authors: [{ name: "Đak An Tourism and Service Co., Ltd." }],
  creator: "Đak An Property",
  publisher: "Đak An Property",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://dakanproperty.com",
    title: "Đak An Property - Premium Coastal Real Estate Da Nang",
    description: "Exclusive 7,990m² coastal development land adjacent to Four Seasons Resort. Premium investment opportunity in Da Nang's luxury resort district.",
    siteName: "Đak An Property",
    images: [
      {
        url: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "Đak An Property - Luxury Coastal Development Land"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Đak An Property - Premium Coastal Real Estate Da Nang",
    description: "Exclusive 7,990m² coastal development land adjacent to Four Seasons Resort. Premium investment opportunity.",
    images: ["https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&h=630&fit=crop"]
  },
  alternates: {
    languages: {
      'en': '/en',
      'vi': '/vi',
    }
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <StructuredData />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
