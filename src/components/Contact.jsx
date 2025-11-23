import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section
      id="contact"
      style={{
        background: "var(--bg-dark-1)",
        padding: "120px 0",
        color: "var(--gray-100)",
      }}
    >
      <div className="container">

        {/* Title */}
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ color: "var(--accent)" }}
        >
          Contact
        </motion.h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "4rem",
            maxWidth: "900px",
            margin: "0 auto",
          }}
        >

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3
              style={{
                marginBottom: "1rem",
                color: "var(--accent)",
                fontSize: "1.8rem",
                fontWeight: 600,
              }}
            >
              Let's work together!
            </h3>

            <p
              style={{
                marginBottom: "2rem",
                color: "var(--gray-300)",
                fontSize: "1rem",
                lineHeight: 1.6,
              }}
            >
              Whether you have a project, a question, or just want to connect,
              feel free to reach out. I’ll respond as quickly as possible.
            </p>

            {/* Contact Details */}
            <div style={{ marginBottom: "1rem" }}>
              <strong style={{ color: "var(--accent)" }}>Email:</strong>{" "}
              <span style={{ color: "var(--gray-300)" }}>
                saisireesha2003@gmail.com
              </span>
            </div>

            <div style={{ marginBottom: "1rem" }}>
              <strong style={{ color: "var(--accent)" }}>Phone:</strong>{" "}
              <span style={{ color: "var(--gray-300)" }}>+91 8143228122</span>
            </div>

            <div style={{ marginBottom: "1rem" }}>
              <strong style={{ color: "var(--accent)" }}>Location:</strong>{" "}
              <span style={{ color: "var(--gray-300)" }}>Andhra Pradesh</span>
            </div>

            {/* Links */}
            <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
     

              <a
                href="https://www.linkedin.com/in/sai-sireesha-tripurari-0274ba24b"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--primary)", textDecoration: "none" }}
              >
                LinkedIn
              </a>


            </div>
          </motion.div>

          {/* Right Side — Empty clean space or image area */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            style={{
              background: "var(--bg-dark-3)",
              borderRadius: "16px",
              height: "250px",
              border: "1px solid rgba(255,255,255,0.06)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--gray-500)",
              fontSize: "1.1rem",
            }}
          >
              <img 
    src="/sayhello.png" 
    alt="About Illustration"
    style={{ width: "100%", height: "100%", objectFit: "cover" }}
  />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
