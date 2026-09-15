import type { Metadata } from "next";
import Script from "next/script";
import { Poppins } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aarogyaojha.com.np"),
  title: {
    template: "%s | Aarogya Ojha",
    default: "Aarogya Ojha | Full Stack Engineer",
  },
  description:
    "Full Stack Engineer based in Kathmandu working across TypeScript, PHP, and Python. Building production systems, scalable APIs, and exploring NLP research.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://aarogyaojha.com.np/#website",
      "url": "https://aarogyaojha.com.np",
      "name": "Aarogya Ojha | Full Stack Engineer",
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
        "TypeScript",
        "Next.js",
        "NestJS",
        "Laravel",
        "PostgreSQL",
        "Docker",
        "Full Stack Development",
        "React",
        "JavaScript",
        "PHP",
        "Node.js",
        "Prisma ORM",
        "REST APIs",
        "Authentication & Security",
        "Python",
        "Machine Learning",
        "Natural Language Processing (NLP)",
        "PyTorch",
        "DistilBERT",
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
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <head>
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
      <body className={poppins.className}>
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
