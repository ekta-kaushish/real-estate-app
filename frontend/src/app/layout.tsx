import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Prime Lands & Homes",
    default: "Prime Lands & Homes | Premium Real Estate Dealer",
  },
  description: "Browse verified residential plots, houses, commercial spaces, and farm lands in Chandigarh, Mohali, Kharar, and Zirakpur. Direct dealing, premium locations.",
  metadataBase: new URL("http://localhost:3000"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Prime Lands & Homes | Real Estate Property Dealer",
    description: "Browse verified residential plots, houses, commercial spaces, and farm lands in Chandigarh, Mohali, Kharar, and Zirakpur.",
    url: "http://localhost:3000",
    siteName: "Prime Lands & Homes",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prime Lands & Homes | Real Estate Property Dealer",
    description: "Browse verified residential plots, houses, commercial spaces, and farm lands in Chandigarh, Mohali, Kharar, and Zirakpur.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className={`${outfit.variable} ${inter.variable} font-sans min-h-full bg-background text-foreground antialiased`}>
        {children}
      </body>
    </html>
  );
}
