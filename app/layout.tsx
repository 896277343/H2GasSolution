import "./globals.css";

import { ThemeProvider } from "@/components/theme/theme-provider";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { JsonLd } from "@/components/seo/json-ld";
import { Analytics } from "@vercel/analytics/react";

import { siteConfig } from "@/site.config";
import { cn } from "@/lib/utils";
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
} from "@/lib/structured-data";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "H2 Gas Solution | Full Life-Cycle Hydrogen Gas Solutions Provider",
  description:
    "Relations Instruments is a full life-cycle hydrogen gas solutions provider with 30 years of manufacturing experience in sensors, leak detection devices, analyzers, sample conditioning units, and control systems.",
  metadataBase: new URL(siteConfig.site_domain),
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "H2 Gas Solution",
    description: siteConfig.site_description,
    url: siteConfig.site_domain,
    siteName: siteConfig.site_name,
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationSchema = buildOrganizationSchema();
  const websiteSchema = buildWebSiteSchema();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <JsonLd data={[organizationSchema, websiteSchema]} />
      </head>
      <body className={cn("min-h-screen font-sans antialiased")}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Nav />
          {children}
          <Footer />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
