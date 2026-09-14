import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact — Aarogya Ojha",
  description:
    "Get in touch with Aarogya Ojha for software engineering opportunities, collaborations, or inquiries.",
  alternates: {
    canonical: "https://aarogyaojha.com.np/contact",
  },
  openGraph: {
    title: "Contact — Aarogya Ojha",
    description:
      "Get in touch with Aarogya Ojha for software engineering opportunities, collaborations, or inquiries.",
    url: "https://aarogyaojha.com.np/contact",
    siteName: "Aarogya Ojha",
    images: [
      {
        url: "https://aarogyaojha.com.np/assets/images/my-avatar.jpg",
        width: 800,
        height: 800,
        alt: "Aarogya Ojha - Contact",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact — Aarogya Ojha",
    description:
      "Get in touch with Aarogya Ojha for software engineering opportunities, collaborations, or inquiries.",
    images: ["https://aarogyaojha.com.np/assets/images/my-avatar.jpg"],
  },
};

export default function ContactPage() {
  return <Contact />;
}
