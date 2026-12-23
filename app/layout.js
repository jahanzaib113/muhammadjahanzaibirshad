import fs from "node:fs";
import path from "node:path";
import localFont from "next/font/local";
import "./globals.css";

import ThemeProvider from "@/components/ThemeProvider";
import { site } from "@/config/site";
import { defaultTheme, themeColors, STORAGE_KEYS } from "@/config/theme";
import { themeVars } from "@/lib/color";

// Self-hosted variable fonts (Latin subset only), preloaded by Next.js with
// metric-matched fallbacks so text doesn't jump when the font arrives.
const sora = localFont({
  src: "./fonts/sora.woff2",
  weight: "100 800",
  variable: "--ff-display",
  display: "swap",
  preload: true,
});
const manrope = localFont({
  src: "./fonts/manrope.woff2",
  weight: "200 800",
  variable: "--ff-body",
  display: "swap",
  preload: true,
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.seoTitle,
    template: `%s | ${site.seoName}`,
  },
  applicationName: `${site.shortName}.dev`,
  description: site.description,
  keywords: [
    "Full Stack Developer", "React Developer", "Next.js Developer", "Node.js",
    "MongoDB", "Remote Developer", "Freelance Web Developer", "Karachi", "Pakistan",
  ],
  authors: [{ name: site.seoName, url: site.github }],
  creator: site.seoName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: site.seoTitle,
    description: site.description,
    siteName: `${site.shortName}.dev`,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: site.seoTitle,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

// Applies the saved colour + lamp state before first paint (prevents a colour flash).
const bootScript = `(function(){try{
var colors=${JSON.stringify(themeColors.map((c) => ({ hex: c.hex, secondary: c.secondary })))};
var def=${JSON.stringify(defaultTheme)};
var tv=${themeVars.toString()};
var i=parseInt(localStorage.getItem(${JSON.stringify(STORAGE_KEYS.color)})||"-1",10);
var c=(i>=0&&i<colors.length)?colors[i]:def;
var v=tv(c.hex,c.secondary),r=document.documentElement;
for(var k in v)r.style.setProperty(k,v[k]);
r.dataset.theme=(i>=0&&i<colors.length)?"luxury":"signature";
r.dataset.mode=String(c.hex).toLowerCase()==="#ffffff"?"light":"dark";
r.dataset.lamp=localStorage.getItem(${JSON.stringify(STORAGE_KEYS.lamp)})==="0"?"off":"on";
}catch(e){}})();`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.seoName,
  alternateName: site.name,
  description: site.description,
  image: `${site.url}${site.images.portrait}`,
  telephone: site.phoneInternational.replace(/\s/g, ""),
  knowsAbout: ["React", "Next.js", "JavaScript", "TypeScript", "Node.js", "Express.js", "MongoDB", "MySQL", "PostgreSQL"],
  seeks: { "@type": "Demand", description: "International remote software developer jobs and freelance projects" },
  jobTitle: site.title,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
  url: site.url,
  sameAs: [site.github, site.linkedin],
};

export default function RootLayout({ children }) {
  // Checked at build time: only link the CV if the PDF really exists.
  const cvAvailable = fs.existsSync(path.join(process.cwd(), "public", site.resumePath));
  const initial = themeVars(defaultTheme.hex, defaultTheme.secondary);

  return (
    <html
      lang="en"
      data-lamp="on"
      data-theme="signature"
      className={`${sora.variable} ${manrope.variable}`}
      style={initial}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <ThemeProvider cvAvailable={cvAvailable}>{children}</ThemeProvider>
      </body>
    </html>
  );
}
