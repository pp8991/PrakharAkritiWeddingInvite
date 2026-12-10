import type { Metadata, Viewport } from "next";
import "./globals.css";
 
export const metadata: Metadata = {
  title: "Akriti & Prakhar | Shubh Vivah 2027",
  description: "With the blessings of our families, join us in celebrating the wedding of Akriti and Prakhar. 22 February 2027.",
};
 
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#f7f1e7",
};
 
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
