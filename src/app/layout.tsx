import "./globals.css";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Manrope, Raleway } from "next/font/google";
import NavigationButton from "./components/Navigation";
import { ImagePopUpProvider } from "./components/ClickableImage";
import { BIO, GITHUB_URL, LINKEDIN_URL, SITE_URL } from "./site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const raleywaySans = Raleway({
  variable: "--font-raleway-sans",
  subsets: ["latin"],
});

const manropeSans = Manrope({
  variable: "--font-manrope-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Filippo Grochala · Front-end Developer & 3D Artist",
  description:
    "Filippo Grochala, front-end developer (React, Next.js, Angular) and 3D artist, based in Sicily, Italy.",
  // "./" is resolved against each page's own path, so every page gets its own canonical.
  // Title and description are left out of openGraph so each page's own ones are used.
  alternates: { canonical: "./" },
  verification: { other: { "msvalidate.01": "AE1A172A00E23DDF0B325A0C049C9603" } },
  openGraph: {
    url: "./",
    siteName: "Filippo Grochala",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Filippo Grochala",
      jobTitle: "Front-end Developer & 3D Artist",
      url: SITE_URL,
      image: `${SITE_URL}/logo.jpg`,
      description: BIO,
      sameAs: [GITHUB_URL, LINKEDIN_URL],
      knowsAbout: [
        "React",
        "Next.js",
        "Angular",
        "TypeScript",
        "Flutter",
        "Blender",
        "Roblox UGC",
      ],
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "Università di Catania",
      },
      address: {
        "@type": "PostalAddress",
        addressRegion: "Sicily",
        addressCountry: "IT",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Filippo Grochala",
      url: SITE_URL,
      inLanguage: "en",
      author: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`bg-black! print:bg-white! ${geistSans.variable} ${geistMono.variable} ${manropeSans.variable} ${raleywaySans.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ImagePopUpProvider>
          <NavigationButton />
          {children}
        </ImagePopUpProvider>
      </body>
    </html>
  );
}
