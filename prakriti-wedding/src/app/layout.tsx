import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prakhar & Akriti | Shubh Vivah",
  description: "With the blessings of our families, join us in celebrating the wedding of Prakhar and Akriti.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
