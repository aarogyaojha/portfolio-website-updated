"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface FAQItem {
  question: string;
  answer: string | React.ReactNode;
}

export const faqData = [
  {
    question: "What does Aarogya Ojha specialize in?",
    answer:
      "Aarogya specializes in full stack web development and backend systems architecture. His core technical stack includes TypeScript, Node.js, NestJS, Next.js, React, PHP, Laravel, and PostgreSQL, with a strong focus on designing robust REST APIs, secure authentication systems, and scalable product workflows.",
  },
  {
    question: "Is Aarogya Ojha available for hire?",
    answer:
      "Aarogya is currently working as an Associate Software Engineer at Conceptual Frame, and he is open to exploring full-time engineering opportunities as well as select freelance or consulting projects.",
  },
  {
    question: "Where is Aarogya Ojha based?",
    answer:
      "Aarogya is based in Kathmandu, Nepal. He has extensive experience collaborating with remote and distributed teams across international time zones.",
  },
  {
    question: "What kind of projects has Aarogya Ojha built?",
    answer:
      "He has engineered production-grade applications including a multi-role real estate listing and search platform with API-level field sanitization, a centralized auth monorepo with cryptographic OTP and refresh token rotation, the Aero UI open-source React component library, and benchmarked NLP cross-domain research systems.",
  },
  {
    question: "How can someone contact Aarogya Ojha for work?",
    answer: (
      <>
        You can get in touch directly through the{" "}
        <a
          href="/contact"
          style={{
            color: "var(--orange-yellow-crayola)",
            textDecoration: "underline",
          }}
        >
          Contact page
        </a>{" "}
        or by emailing{" "}
        <a
          href="mailto:arogyaojha251@gmail.com"
          style={{
            color: "var(--orange-yellow-crayola)",
            textDecoration: "underline",
          }}
        >
          arogyaojha251@gmail.com
        </a>
        . He is also reachable via LinkedIn and GitHub.
      </>
    ),
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq" style={{ marginTop: "35px" }}>
      <h2 className="h3 service-title" style={{ marginBottom: "20px" }}>
        Frequently Asked Questions
      </h2>

      <div
        className="faq-list"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
        }}
      >
        {faqData.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              style={{
                position: "relative",
                background: "var(--border-gradient-onyx)",
                borderRadius: "14px",
                border: "1px solid var(--jet)",
                padding: "1px",
                overflow: "hidden",
                zIndex: 1,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: "1px",
                  background: "var(--bg-gradient-jet)",
                  borderRadius: "13px",
                  zIndex: -1,
                }}
              />

              <button
                type="button"
                onClick={() => toggleFAQ(index)}
                aria-expanded={isOpen}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "15px",
                  padding: "18px 20px",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  textAlign: "left",
                  color: isOpen ? "var(--orange-yellow-crayola)" : "var(--white-2)",
                  transition: "color 0.2s ease",
                }}
              >
                <h3
                  className="h4"
                  style={{
                    fontSize: "var(--fs-4)",
                    fontWeight: "500",
                    margin: 0,
                    color: "inherit",
                    textTransform: "none",
                  }}
                >
                  {item.question}
                </h3>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "18px",
                    color: "var(--orange-yellow-crayola)",
                    flexShrink: 0,
                  }}
                >
                  <ion-icon name="chevron-down-outline"></ion-icon>
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    style={{ overflow: "hidden" }}
                  >
                    <div
                      style={{
                        padding: "0 20px 18px 20px",
                        color: "var(--light-gray)",
                        fontSize: "var(--fs-6)",
                        lineHeight: 1.6,
                        borderTop: "1px solid hsla(0, 0%, 25%, 0.4)",
                        paddingTop: "14px",
                      }}
                    >
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FAQ;
