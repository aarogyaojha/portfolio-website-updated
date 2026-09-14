import type { Metadata } from "next";
import About from "@/components/About";

export const metadata: Metadata = {
  title: "About — Aarogya Ojha",
  description:
    "Full Stack Engineer based in Kathmandu working across TypeScript, PHP, and Python. NLP researcher. Building production systems and writing about both.",
  alternates: {
    canonical: "https://aarogyaojha.com.np",
  },
  openGraph: {
    title: "Aarogya Ojha — Full Stack Engineer & NLP Researcher",
    description:
      "Full Stack Engineer based in Kathmandu working across TypeScript, PHP, and Python. NLP researcher. Building production systems and writing about both.",
    url: "https://aarogyaojha.com.np",
    siteName: "Aarogya Ojha",
    images: [
      {
        url: "https://aarogyaojha.com.np/assets/images/my-avatar.jpg",
        width: 800,
        height: 800,
        alt: "Aarogya Ojha",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aarogya Ojha — Full Stack Engineer & NLP Researcher",
    description:
      "Full Stack Engineer based in Kathmandu working across TypeScript, PHP, and Python. NLP researcher. Building production systems and writing about both.",
    images: ["https://aarogyaojha.com.np/assets/images/my-avatar.jpg"],
  },
};

export default function HomePage() {
  return <About />;
}
