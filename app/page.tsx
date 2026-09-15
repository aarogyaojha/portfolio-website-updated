import type { Metadata } from "next";
import About from "@/components/About";

export const metadata: Metadata = {
  title: "About — Aarogya Ojha",
  description:
    "Full Stack Engineer based in Kathmandu working across TypeScript, PHP, and Python. Building production systems, scalable APIs, and exploring NLP research.",
  alternates: {
    canonical: "https://aarogyaojha.com.np",
  },
  openGraph: {
    title: "Aarogya Ojha | Full Stack Engineer",
    description:
      "Full Stack Engineer based in Kathmandu working across TypeScript, PHP, and Python. Building production systems, scalable APIs, and exploring NLP research.",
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
    title: "Aarogya Ojha | Full Stack Engineer",
    description:
      "Full Stack Engineer based in Kathmandu working across TypeScript, PHP, and Python. Building production systems, scalable APIs, and exploring NLP research.",
    images: ["https://aarogyaojha.com.np/assets/images/my-avatar.jpg"],
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What does Aarogya Ojha specialize in?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Aarogya specializes in full stack web development and backend systems architecture. His core technical stack includes TypeScript, Node.js, NestJS, Next.js, React, PHP, Laravel, and PostgreSQL, with a strong focus on designing robust REST APIs, secure authentication systems, and scalable product workflows.",
      },
    },
    {
      "@type": "Question",
      "name": "Is Aarogya Ojha available for hire?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Aarogya is currently working as a Full Stack Engineer at Conceptual Frame, and he is open to exploring full-time engineering opportunities as well as select freelance or consulting projects.",
      },
    },
    {
      "@type": "Question",
      "name": "Where is Aarogya Ojha based?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Aarogya is based in Kathmandu, Nepal. He has extensive experience collaborating with remote and distributed teams across international time zones.",
      },
    },
    {
      "@type": "Question",
      "name": "What kind of projects has Aarogya Ojha built?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "He has engineered production-grade applications including a multi-role real estate listing and search platform with API-level field sanitization, a centralized auth monorepo with cryptographic OTP and refresh token rotation, the Aero UI open-source React component library, and benchmarked NLP cross-domain research systems.",
      },
    },
    {
      "@type": "Question",
      "name": "How can someone contact Aarogya Ojha for work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can reach out directly via the Contact page at https://aarogyaojha.com.np/contact or send an email to arogyaojha251@gmail.com. He is also reachable via LinkedIn and GitHub.",
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <About />
    </>
  );
}
