import React from 'react';
import { motion } from 'framer-motion';

const Education = () => {
  const education = [
    {
      degree: "Bachelor of Technology (B.Tech)",
      institution: "SRM University, AP",
      period: "2021 – 2025",
      cgpa: 8.24,
      focus: "• Computer Science • Data Science • Deep Learning • Web Development",
    }
  ];

  return (
    <section id="education" style={{ background: "var(--bg-dark-1)", padding: "120px 0" }}>
      <div className="container">

        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ color: "var(--accent)" }}
        >
          Education
        </motion.h2>

        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              style={{
                background: "var(--bg-dark-3)",
                padding: "1.8rem",
                borderRadius: "12px",
                border: "1px solid rgba(255,255,255,0.05)",
                boxShadow: "0 6px 20px rgba(0,0,0,0.3)"
              }}
            >
              {/* Degree */}
              <h3 
                style={{
                  color: "var(--primary)",
                  marginBottom: "0.5rem",
                  fontSize: "1.6rem",
                  fontWeight: 700
                }}
              >
                {edu.degree}
              </h3>

              {/* Institution */}
              <h4 
                style={{
                  color: "var(--gray-300)",
                  marginBottom: "0.2rem",
                  fontSize: "1.2rem",
                  fontWeight: 500
                }}
              >
                {edu.institution}
              </h4>
                <h4 
                style={{
                  color: "var(--gray-300)",
                  marginBottom: "0.2rem",
                  fontSize: "1.2rem",
                  fontWeight: 500
                }}
              >
                CGPA : {edu.cgpa}
              </h4>

              {/* Year */}
              <p 
                style={{
                  color: "var(--primary)",
                  marginBottom: "0.8rem",
                  fontSize: "1rem"
                }}
              >
                {edu.period}
              </p>

              {/* Focus */}
              <p 
                style={{
                  color: "var(--gray-600)",
                  fontSize: "0.95rem",
                  lineHeight: 1.6
                }}
              >
                {edu.focus}
              </p>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Education;
