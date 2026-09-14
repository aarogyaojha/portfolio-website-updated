import type { Metadata } from "next";
import Portfolio from "@/components/Portfolio";

export const metadata: Metadata = {
  title: "Portfolio — Aarogya Ojha",
  description:
    "Case studies, machine learning research benchmarks, and full-stack projects built by Aarogya Ojha.",
  alternates: {
    canonical: "https://aarogyaojha.com.np/portfolio",
  },
  openGraph: {
    title: "Portfolio — Aarogya Ojha",
    description:
      "Case studies, machine learning research benchmarks, and full-stack projects built by Aarogya Ojha.",
    url: "https://aarogyaojha.com.np/portfolio",
    siteName: "Aarogya Ojha",
    images: [
      {
        url: "https://aarogyaojha.com.np/assets/images/sentiment-analyzer.png",
        width: 1200,
        height: 630,
        alt: "Aarogya Ojha - Portfolio & Case Studies",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio — Aarogya Ojha",
    description:
      "Case studies, machine learning research benchmarks, and full-stack projects built by Aarogya Ojha.",
    images: ["https://aarogyaojha.com.np/assets/images/sentiment-analyzer.png"],
  },
};

export default function PortfolioPage() {
  return <Portfolio />;
}
