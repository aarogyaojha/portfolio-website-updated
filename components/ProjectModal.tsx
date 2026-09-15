"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface ProjectModalProps {
  selectedProject: any;
  onClose: () => void;
}

const ProjectModal = ({ selectedProject, onClose }: ProjectModalProps) => {
  if (!selectedProject) return null;

  return (
    <div
      className="modal-container active"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "fixed",
        inset: 0,
        zIndex: 50,
      }}
    >
      <motion.div
        className="overlay active"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      <motion.section
        className="testimonials-modal active"
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8, y: 20 }}
        style={{
          maxWidth: "640px",
          width: "90%",
          maxHeight: "90vh",
          overflowY: "auto",
          display: "block",
          zIndex: 30,
        }}
      >
        <button
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close modal"
        >
          <ion-icon name="close-outline"></ion-icon>
        </button>

        <div
          className="modal-content"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <figure
            style={{
              borderRadius: "12px",
              overflow: "hidden",
              width: "100%",
              aspectRatio: "16/9",
              position: "relative",
            }}
          >
            <Image
              src={selectedProject.image}
              alt={selectedProject.title}
              width={640}
              height={360}
              sizes="(max-width: 640px) 90vw, 640px"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </figure>

          <div>
            <h2 className="h3 modal-title">{selectedProject.title}</h2>
            <p
              className="contact-title"
              style={{
                color: "var(--orange-yellow-crayola)",
                marginBottom: "20px",
                textTransform: "uppercase",
                fontSize: "11px",
                fontWeight: "600",
              }}
            >
              {selectedProject.category}
            </p>

            {/* Case study layout */}
            {selectedProject.caseStudy ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                <div>
                  <p
                    style={{
                      fontSize: "10px",
                      fontWeight: "700",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      color: "var(--orange-yellow-crayola)",
                      marginBottom: "8px",
                    }}
                  >
                    The problem
                  </p>
                  <p
                    style={{
                      color: "var(--light-gray)",
                      lineHeight: "1.7",
                      fontSize: "14px",
                    }}
                  >
                    {selectedProject.caseStudy.problem}
                  </p>
                </div>

                <div>
                  <p
                    style={{
                      fontSize: "10px",
                      fontWeight: "700",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      color: "var(--orange-yellow-crayola)",
                      marginBottom: "8px",
                    }}
                  >
                    What I built
                  </p>
                  <p
                    style={{
                      color: "var(--light-gray)",
                      lineHeight: "1.7",
                      fontSize: "14px",
                    }}
                  >
                    {selectedProject.caseStudy.built}
                  </p>
                </div>

                <div>
                  <p
                    style={{
                      fontSize: "10px",
                      fontWeight: "700",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      color: "var(--orange-yellow-crayola)",
                      marginBottom: "10px",
                    }}
                  >
                    Key decisions
                  </p>
                  <ul
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                      listStyle: "none",
                      padding: 0,
                    }}
                  >
                    {selectedProject.caseStudy.decisions.map(
                      (d: string, i: number) => (
                        <li
                          key={i}
                          style={{
                            display: "flex",
                            gap: "10px",
                            alignItems: "flex-start",
                            color: "var(--light-gray)",
                            fontSize: "14px",
                            lineHeight: "1.6",
                          }}
                        >
                          <span
                            style={{
                              width: "5px",
                              height: "5px",
                              borderRadius: "50%",
                              background: "var(--orange-yellow-crayola)",
                              flexShrink: 0,
                              marginTop: "8px",
                            }}
                          />
                          {d}
                        </li>
                      ),
                    )}
                  </ul>
                </div>
              </div>
            ) : (
              <p
                style={{
                  color: "var(--light-gray)",
                  lineHeight: "1.6",
                  fontSize: "15px",
                }}
              >
                {selectedProject.description}
              </p>
            )}
          </div>

          {selectedProject.url !== "#" && (
            <div style={{ marginTop: "6px" }}>
              <a
                href={selectedProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="form-btn"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "12px 24px",
                  width: "max-content",
                }}
              >
                <ion-icon name="logo-github"></ion-icon>
                <span>View on GitHub</span>
              </a>
            </div>
          )}
        </div>
      </motion.section>
    </div>
  );
};

export default ProjectModal;
