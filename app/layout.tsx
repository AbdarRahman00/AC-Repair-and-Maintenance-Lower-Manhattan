import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileCTA from "@/components/layout/MobileCTA";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "AC Repair & Maintenance Lower Manhattan | NYC HVAC Experts",
    template: "%s | AC Repair and Maintenance Lower Manhattan",
  },
  description:
    "Fast, reliable cooling & heating experts in Lower Manhattan, NYC. Same-day emergency service, 4.4 Google rating, licensed HVAC technicians for AC repair, maintenance, and PTAC systems. Call (646) 921-4202!",
  metadataBase: new URL("https://emergency-ac.org"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "AC Repair & Maintenance Lower Manhattan | NYC HVAC Experts",
    description: "Fast, reliable cooling & heating experts in Lower Manhattan, NYC. Same-day emergency service, 4.4 Google rating.",
    url: "/",
    siteName: "AC Repair and Maintenance Lower Manhattan",
    locale: "en_US",
    type: "website",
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
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Local Business Schema Markups */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HVACBusiness",
              "name": "AC Repair and Maintenance Lower Manhattan",
              "image": "https://emergency-ac.org/hero-image.jpg",
              "telephone": "(646) 921-4202",
              "email": "dispatch@emergency-ac.org",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "240 Mott St",
                "addressLocality": "New York",
                "addressRegion": "NY",
                "postalCode": "10012",
                "addressCountry": "US"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "40.723145",
                "longitude": "-73.997232"
              },
              "url": "https://emergency-ac.org",
              "priceRange": "$$",
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday"
                ],
                "opens": "00:00",
                "closes": "23:59"
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.4",
                "reviewCount": "89"
              }
            }),
          }}
        />
      </head>
      <body
        className={`${poppins.variable} ${inter.variable} font-sans antialiased bg-white text-slate-900 min-h-screen flex flex-col`}
      >
        <div className="flex-grow flex flex-col w-full relative min-h-screen">
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
        <MobileCTA />
      </body>
    </html>
  );
}
