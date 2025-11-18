import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Netwave Networks",
  description:
    "Networking solutions, equipment sales, and insights for modern infrastructures.",
  keywords: [
    "networking equipment",
    "routers",
    "switches",
    "network design",
    "infrastructure",
  ],
  metadataBase: new URL("https://agentic-6580cbb6.vercel.app"),
  openGraph: {
    title: "Netwave Networks",
    description:
      "Future-ready networking gear, expert services, and in-depth articles.",
    url: "https://agentic-6580cbb6.vercel.app",
    siteName: "Netwave Networks",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Netwave Networks",
    description:
      "Future-ready networking gear, expert services, and in-depth articles.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
