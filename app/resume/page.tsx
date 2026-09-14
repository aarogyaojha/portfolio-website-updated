import type { Metadata } from "next";
import Resume from "@/components/Resume";

export const metadata: Metadata = {
  title: "Resume — Aarogya Ojha",
  description:
    "Education, work experience, and technical skills across Backend, Frontend, ML, Security, and Cloud Infrastructure by Aarogya Ojha.",
  alternates: {
    canonical: "https://aarogyaojha.com.np/resume",
  },
  openGraph: {
    title: "Resume — Aarogya Ojha",
    description:
      "Education, work experience, and technical skills across Backend, Frontend, ML, Security, and Cloud Infrastructure by Aarogya Ojha.",
    url: "https://aarogyaojha.com.np/resume",
    siteName: "Aarogya Ojha",
    images: [
      {
        url: "https://aarogyaojha.com.np/assets/images/my-avatar.jpg",
        width: 800,
        height: 800,
        alt: "Aarogya Ojha - Resume",
      },
    ],
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Resume — Aarogya Ojha",
    description:
      "Education, work experience, and technical skills across Backend, Frontend, ML, Security, and Cloud Infrastructure by Aarogya Ojha.",
    images: ["https://aarogyaojha.com.np/assets/images/my-avatar.jpg"],
  },
};

export default function ResumePage() {
  return <Resume />;
}
