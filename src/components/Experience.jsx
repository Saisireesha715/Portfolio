import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
  const experiences = [
    {
      title: "Data Analysis Intern — CodeClause",
      period: "Jun 2023 – Aug 2023",
      items: [
        "Analyzed 10,000+ IMDB movie records using Python, Pandas, and Matplotlib.",
        "Built dashboards to visualize trends and support data-driven insights.",
        "Improved understanding of analytics workflows and data pipelines."
      ]
    }
   
  ];

  return (
    <section id="experience" style={{ background: "var(--bg-dark-1)", padding: "120px 0" }}>
      <div className="container">

        {/* Section Title */}
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          style={{ color: "var(--accent)" }}
        >
          Experience
        </motion.h2>

        <div style={{ maxWidth: "900px", margin: "0 auto", display: "grid", gap: "2rem" }}>
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.15 }}
              style={{
                background: "var(--bg-dark-3)",
                padding: "1.8rem",
                borderRadius: "14px",
                border: "1px solid rgba(255,255,255,0.05)",
                boxShadow: "0 6px 20px rgba(0,0,0,0.3)"
              }}
            >
              {/* Title + Period */}
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.6rem" }}>
                <h3
                  style={{
                    color: "var(--primary)",
                    fontSize: "1.5rem",
                    fontWeight: 700
                  }}
                >
                  {exp.title}
                </h3>

                <span
                  style={{
                    color: "var(--gray-300)",
                    fontSize: "0.95rem"
                  }}
                >
                  {exp.period}
                </span>
              </div>

              {/* List of items */}
              <ul style={{ paddingLeft: "1.2rem", marginTop: "1rem" }}>
                {exp.items.map((item, i) => (
                  <li
                    key={i}
                    style={{
                      marginBottom: ".6rem",
                      color: "var(--gray-300)",
                      fontSize: "0.95rem",
                      lineHeight: 1.5
                    }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;

