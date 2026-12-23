import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Akriti & Prakhar — Shubh Vivah",
  description: "एक पवित्र बंधन, एक सुंदर शुरुआत",
  openGraph: {
    title: "Akriti & Prakhar — Shubh Vivah",
    description: "एक पवित्र बंधन, एक सुंदर शुरुआत",
    images: [{ url: "/images/preview.jpg", width: 1200, height: 630, alt: "Akriti & Prakhar Wedding Invitation" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Akriti & Prakhar — Shubh Vivah",
    description: "एक पवित्र बंधन, एक सुंदर शुरुआत",
    images: ["/images/preview.jpg"],
  },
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
