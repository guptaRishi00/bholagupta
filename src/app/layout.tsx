import type { Metadata } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const siteUrl = "https://bholagupta.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Bhola Gupta — Builders, Financial & Tax Consultant | Kolkata",
  description:
    "Bhola Gupta of Maa Vidyalaxmi Nandini Enterprise — 360+ services across Banking, Loans, GST, ITR, CA Services, Company Registration, Builders, Travel & IT solutions in Kolkata.",
  keywords: [
    "Bhola Gupta",
    "Maa Vidyalaxmi Nandini Enterprise",
    "financial consultant Kolkata",
    "GST filing Kolkata",
    "income tax return ITR",
    "company registration",
    "CA services",
    "loan services Kolkata",
    "builders Kolkata",
  ],
  authors: [{ name: "Bhola Gupta" }],
  openGraph: {
    title: "Bhola Gupta — Builders, Financial & Tax Consultant",
    description:
      "360+ services in Finance & Taxation. Banking, Loans, GST, ITR, CA, Company Registration, Builders, Travel & IT — Jessore Road, Kolkata.",
    type: "website",
    locale: "en_IN",
    siteName: "Maa Vidyalaxmi Nandini Enterprise",
  },
  icons: {
    icon: "/favicon.ico",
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
      className={`${geistSans.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        {children}
      </body>
    </html>
  );
}
