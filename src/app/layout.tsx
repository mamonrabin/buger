import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
const sans = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
export const metadata: Metadata = {
  title: "Tall Order — burgers built by you",
  description: "A burger bar on one screen: tap a layer and it drops onto the stack, the receipt adds it up, and the top bun crowns the order. Built from the SmartDuke Studio prompt.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0f3327" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${serif.variable}`}>
      <body>
        
        {children}
        </body>
    </html>
  );
}
