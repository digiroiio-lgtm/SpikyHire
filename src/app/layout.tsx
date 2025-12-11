import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://spikytalent.com"),
  title: "SpikyTalent Candidate Screener™",
  description:
    "Real work simulations and SpikyScore™ to help hiring teams identify sharp operators with confidence.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "SpikyTalent Candidate Screener™",
    description:
      "Generate real-world work simulations, capture candidate outputs, and let AI scoring surface your strongest talent.",
    url: "https://spikytalent.com",
    siteName: "SpikyTalent",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "SpikyTalent Candidate Screener dashboard preview",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} bg-background text-foreground`}>
        <ThemeProvider attribute="class">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
