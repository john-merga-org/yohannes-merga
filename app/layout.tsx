import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { profile } from "@/content/profile";
import "./globals.css";

/**
 * Fonts are downloaded at build time and served from our own origin, so the
 * page makes no third-party requests and there is no render-blocking CSS from
 * a font host. `display: swap` keeps text visible while they load.
 */
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
  weight: ["400", "500"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://yohannes-merga.vercel.app";
const description =
  "Full-stack engineer working in TypeScript: Express microservices and Next.js front ends. " +
  "Nearly five years shipping production payments, auth and AWS infrastructure for " +
  "online gaming, HR-tech and ERP platforms.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} · ${profile.role}`,
    template: `%s · ${profile.name}`,
  },
  description,
  applicationName: `${profile.name} portfolio`,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  keywords: [
    "full-stack engineer",
    "TypeScript developer",
    "Node.js developer",
    "Express.js",
    "Next.js",
    "React",
    "microservices",
    "authentication and authorization",
    "PostgreSQL",
    "RabbitMQ",
    "gRPC",
    "Terraform",
    "AWS",
    "ClickHouse",
    "payments engineer",
    "software engineer Addis Ababa",
    "full-stack engineer Ethiopia",
    profile.name,
    ...profile.alternateNames,
  ],
  openGraph: {
    type: "profile",
    url: siteUrl,
    title: `${profile.name} · ${profile.role}`,
    description,
    siteName: `${profile.name} portfolio`,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} · ${profile.role}`,
    description,
  },
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "technology",
  // Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION after adding the property in Search Console.
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6f5f1",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body>
        <a
          href="#main"
          className="no-print sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:border focus:border-ink focus:bg-paper-2 focus:px-3 focus:py-2 focus:font-mono focus:text-[12px]"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
