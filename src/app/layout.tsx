import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  title: "Oleg Zhamoida — Product Marketing & Growth",
  description: "Futuristic personal website of Oleg Zhamoida: Product Marketing Manager, growth, SaaS, SEO, content and product strategy.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${inter.variable} ${space.variable}`}><body className="font-sans">{children}</body></html>;
}
