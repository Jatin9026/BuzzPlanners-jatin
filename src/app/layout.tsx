
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Itim, Inria_Sans, Roboto, Inter } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import { ExperienceProvider } from "@/context/ExperienceContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const itim = Itim({
  subsets: ["latin"],
  variable: "--font-itim",
  weight: "400", 
});

const inria = Inria_Sans({
  subsets: ["latin"],
  variable: "--font-inria-sans",
  weight: ["400", "700"],
});

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  weight: ["400", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Buzz Planners",
  description: "Plan weddings, travel & celebrations with ease",
  icons: {
    icon: [{ url: "/buzz-small-logo.png", sizes: "any" }],
    apple: [{ url: "/buzz-small-logo.png" }],
    shortcut: ["/buzz-small-logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${itim.variable} ${inria.variable} ${roboto.variable} ${inter.variable}`}
    >
      <head>
        <link rel="icon" href="/buzz-small-logo.png" sizes="any" />
        <link rel="apple-touch-icon" href="/buzz-small-logo.png" />
      </head>
      <body>
        <ExperienceProvider>{children}</ExperienceProvider>
      </body>
    </html>
  );
}
