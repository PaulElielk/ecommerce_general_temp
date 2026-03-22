import type { Metadata } from "next";
import localFont from "next/font/local";

import { CartProvider } from "@/components/providers/CartProvider";

import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistSans.woff2",
  variable: "--font-sans-local",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMono.woff2",
  variable: "--font-mono-local",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Common Goods",
    template: "%s | Common Goods",
  },
  description:
    "A neutral, reusable Next.js e-commerce storefront template for general-purpose online retail.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={`${geistSans.variable} ${geistMono.variable}`} lang="en">
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
