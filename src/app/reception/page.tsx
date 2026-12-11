import type { Metadata } from "next";
import WeddingPage from "@/components/WeddingPage";

export const metadata: Metadata = {
  openGraph: {
    title: "Akriti & Prakhar — Shubh Vivah",
    description: "एक पवित्र बंधन, एक सुंदर शुरुआत",
    images: [{ url: "/images/preview2.jpg", width: 1200, height: 630, alt: "Akriti & Prakhar Wedding Invitation" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/preview2.jpg"],
  },
};

export default function Page() { return <WeddingPage variant="reception" />; }
