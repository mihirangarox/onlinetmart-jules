import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyContact from "@/components/StickyContact";
import { websiteSchema } from "@/lib/schema";

import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: "Online Tmart | #1 Custom T-Shirt Printing & Embroidery in Sri Lanka",
  description: "Sri Lanka’s leading provider of custom t-shirt printing and embroidery services. High-quality custom apparel, t-shirts, hoodies, caps, and uniforms.",
  keywords: "custom t-shirt printing Sri Lanka, t-shirt printing online Sri Lanka, embroidery services Sri Lanka, personalised t-shirts Sri Lanka",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} antialiased min-h-screen flex flex-col`}
      >
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <StickyContact />
        <Footer />
      </body>
    </html>
  );
}
