import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://edurover-data.example"),
  title: {
    default: "Edurover Data — Data Analytics & Visualization Platform",
    template: "%s | Edurover Data",
  },
  description:
    "Transform raw data into actionable insights with advanced analytics, data visualization, and business intelligence tools.",
  keywords: [
    "data analytics",
    "visualization",
    "business intelligence",
    "data insights",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    siteName: "Edurover Data",
    locale: "en_US",
    title: "Edurover Data — Data Analytics & Visualization Platform",
    description:
      "Transform raw data into actionable insights with advanced analytics, data visualization, and business intelligence tools.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Edurover Data — Data Analytics & Visualization Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Edurover Data — Data Analytics & Visualization Platform",
    description:
      "Transform raw data into actionable insights with advanced analytics, data visualization, and business intelligence tools.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col font-sans bg-slate-50 text-slate-900"
        suppressHydrationWarning
      >
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
