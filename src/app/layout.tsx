import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "A & J Crawford Construction | Award-Winning Builders in Newcastle",
    template: "%s | A & J Crawford Construction",
  },
  description:
    "Award-winning builders with over 30 years of experience in Newcastle upon Tyne. Extensions, new builds, renovations, and commercial projects. FMB members.",
  keywords: [
    "builders Newcastle",
    "construction Newcastle",
    "extensions Newcastle",
    "home renovations Newcastle",
    "loft conversions Newcastle",
    "builders Tyneside",
    "FMB builders",
    "award winning builders",
  ],
  authors: [{ name: "A & J Crawford Construction" }],
  creator: "A & J Crawford Construction",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://ajcrawford-construction.vercel.app",
    siteName: "A & J Crawford Construction",
    title: "A & J Crawford Construction | Award-Winning Builders in Newcastle",
    description:
      "Award-winning builders with over 30 years of experience in Newcastle upon Tyne. Extensions, new builds, renovations, and commercial projects.",
  },
  twitter: {
    card: "summary_large_image",
    title: "A & J Crawford Construction | Award-Winning Builders in Newcastle",
    description:
      "Award-winning builders with over 30 years of experience in Newcastle upon Tyne.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
