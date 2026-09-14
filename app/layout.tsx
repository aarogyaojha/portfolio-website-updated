import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  metadataBase: new URL("https://aarogyaojha.com.np"),
  title: {
    template: "%s | Aarogya Ojha",
    default: "Aarogya Ojha — Full Stack Engineer & NLP Researcher",
  },
  description:
    "Full Stack Engineer based in Kathmandu working across TypeScript, PHP, and Python. NLP researcher. Building production systems and writing about both.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://aarogyaojha.com.np/#website",
      "url": "https://aarogyaojha.com.np",
      "name": "Aarogya Ojha — Full Stack Engineer & NLP Researcher",
      "description":
        "Portfolio, case studies, and technical writing by Aarogya Ojha.",
    },
    {
      "@type": "Person",
      "@id": "https://aarogyaojha.com.np/#person",
      "name": "Aarogya Ojha",
      "jobTitle": "Full Stack Engineer",
      "url": "https://aarogyaojha.com.np",
      "image": "https://aarogyaojha.com.np/assets/images/my-avatar.jpg",
      "email": "mailto:arogyaojha251@gmail.com",
      "worksFor": {
        "@type": "Organization",
        "name": "Conceptual Frame",
      },
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Kathmandu",
        "addressCountry": "Nepal",
      },
      "knowsAbout": [
        "Full Stack Development",
        "TypeScript",
        "JavaScript",
        "PHP",
        "Python",
        "Next.js",
        "React",
        "NestJS",
        "Laravel",
        "PostgreSQL",
        "Prisma ORM",
        "Docker",
        "Machine Learning",
        "Natural Language Processing (NLP)",
        "PyTorch",
        "DistilBERT",
        "REST APIs",
        "Authentication & Security",
      ],
      "sameAs": [
        "https://www.linkedin.com/in/aarogya-ojha/",
        "https://github.com/aarogyaojha",
        "https://www.kaggle.com/aarogyaojha",
        "https://aarogyaojha.hashnode.dev",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Script
          type="module"
          src="https://unpkg.com/ionicons@5.5.2/dist/ionicons/ionicons.esm.js"
          strategy="lazyOnload"
        />
        <Script
          noModule
          src="https://unpkg.com/ionicons@5.5.2/dist/ionicons/ionicons.js"
          strategy="lazyOnload"
        />
      </head>
      <body>
        <main>
          <Sidebar />
          <div className="main-content">
            <Navbar />
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
