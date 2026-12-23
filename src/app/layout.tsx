import "./globals.css";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Manrope, Raleway } from "next/font/google";
import NavigationButton from "./components/Navigation";
import { ImagePopUpProvider } from "./components/ClickableImage";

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
  metadataBase: new URL("https://filippodude.com"),
  title: "Filippo Grochala · Front-end Developer & 3D Artist",
  description:
    "Filippo Grochala, front-end developer (React, Next.js, Angular) and 3D artist, based in Sicily, Italy.",
  openGraph: {
    title: "Filippo Grochala · Front-end Developer & 3D Artist",
    description:
    "Filippo Grochala, front-end developer (React, Next.js, Angular) and 3D artist, based in Sicily, Italy.",
    url: "/",
    siteName: "Filippo's Portfolio",
    images: [
      {
        url: "/logo.jpg",
        width: 640,
        height: 640,
        alt: "Filippo's Logo",
      },
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`bg-black! ${geistSans.variable} ${geistMono.variable} ${manropeSans.variable} ${raleywaySans.variable} antialiased`}
      >
        <ImagePopUpProvider>
          <NavigationButton />
          {children}
        </ImagePopUpProvider>
      </body>
    </html>
  );
}
