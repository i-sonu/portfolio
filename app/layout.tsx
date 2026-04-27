import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Adarsh H Pillai · Robotics & Computer Vision",
  description:
    "Project showcase — autonomous underwater vehicles, computer vision, embedded systems. VIT Chennai, B.Tech CSE (AI & Robotics).",
  metadataBase: new URL("https://adarshhpillai.dev"),
  openGraph: {
    title: "Adarsh H Pillai · Robotics & Computer Vision",
    description:
      "Project showcase — autonomous underwater vehicles, computer vision, embedded systems.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0c",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
