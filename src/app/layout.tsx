import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": "https://ajcrawford-construction.vercel.app/#business",
  name: "A & J Crawford Construction",
  alternateName: "AJ Crawford Construction",
  description:
    "Award-winning builders with over 30 years of experience serving Newcastle upon Tyne and the North East. Specialists in extensions, new builds, loft conversions, renovations, and commercial construction projects.",
  url: "https://ajcrawford-construction.vercel.app",
  telephone: "+441912676266",
  email: "crawfordconstruction@blueyonder.co.uk",
  foundingDate: "1994",
  priceRange: "££",
  address: {
    "@type": "PostalAddress",
    streetAddress: "9 Loraine Terrace",
    addressLocality: "Newcastle upon Tyne",
    addressRegion: "Tyne and Wear",
    postalCode: "NE15 8EA",
    addressCountry: "GB",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 54.9783,
    longitude: -1.6892,
  },
  areaServed: [
    {
      "@type": "City",
      name: "Newcastle upon Tyne",
    },
    {
      "@type": "City",
      name: "Gateshead",
    },
    {
      "@type": "AdministrativeArea",
      name: "Tyneside",
    },
    {
      "@type": "AdministrativeArea",
      name: "North East England",
    },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "08:00",
      closes: "18:00",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Construction Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Home Extensions",
          description:
            "Single and double storey extensions to expand your living space",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "New Builds",
          description:
            "Complete new build construction from foundation to finishing",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Loft Conversions",
          description:
            "Convert unused attic space into beautiful living areas",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Property Renovations",
          description:
            "Full house renovations and period property restoration",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Commercial Construction",
          description: "Office fit-outs, factory refurbishments, and shop fit-outs",
        },
      },
    ],
  },
  award: "Northern Heavenly Builder Award",
  memberOf: {
    "@type": "Organization",
    name: "Federation of Master Builders",
    alternateName: "FMB",
  },
  sameAs: [],
  image: "https://ajcrawford-construction.vercel.app/og-image.jpg",
};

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
      <head>
        <Script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
