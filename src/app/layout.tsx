import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { portfolioConfig } from "@/config/portfolio.config";

export const metadata: Metadata = {
  title: {
    default: portfolioConfig.site.title,
    template: `%s — ${portfolioConfig.site.title}`,
  },
  description: portfolioConfig.site.description,
  authors: [{ name: portfolioConfig.site.author }],

  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.ico", type: "image/x-icon" },
    ],
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },

  openGraph: {
    title: portfolioConfig.site.title,
    description: portfolioConfig.site.description,
    url: portfolioConfig.site.url,
    siteName: portfolioConfig.site.title,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: portfolioConfig.site.title,
    description: portfolioConfig.site.description,
  },
};

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-[rgba(26,26,26,0.7)] selection:bg-[#297acc] selection:text-white">
      <Navbar />
      <main className="flex-1 pt-24 md:pt-28">
        {children}
      </main>
      <Footer />
      </body>
      </html>
  );
}