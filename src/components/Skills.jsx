import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      items: ["Python", "Java", "Go (learning)", "JavaScript", "TypeScript", "C++", "SQL", "C", "HTML", "CSS"]
    },
    {
      title: "Frameworks & Libraries",
      items: ["React.js", "Node.js", "Express.js", "TensorFlow", "Keras", "Scikit-learn", "REST APIs"]
    },
    {
      title: "AI / Machine Learning",
      items: ["Deep Learning", "NLP Pipelines", "Model Deployment (Streamlit)", "Scikit-learn", "TensorFlow Ecosystem"]
    },
    {
      title: "Databases & Data Tools",
      items: ["MongoDB", "MySQL", "Hive", "Hadoop Ecosystem"]
    },
    {
      title: "Cloud & DevOps",
      items: ["Microsoft Azure (Certified)", "Containerization Concepts"]
    },
    {
      title: "Core Competencies",
      items: ["DSA", "Distributed Systems", "Real-time Data Processing", "System Design"]
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <section
      id="skills"
      style={{
        background: "var(--bg-dark-1)",
        padding: "120px 0",
        color: "var(--gray-100)"
      }}
    >
      <div className="container">

        {/* Header */}
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          style={{ color: "var(--accent)" }}
        >
          Technical Skills
        </motion.h2>

        {/* Skills Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "2rem",
            maxWidth: "1100px",
            margin: "0 auto"
          }}
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={item}
              style={{
                background: "var(--bg-dark-3)",
                padding: "1.6rem",
                borderRadius: "14px",
                border: "1px solid rgba(255,255,255,0.06)",
                boxShadow: "0 6px 18px rgba(0,0,0,0.35)"
              }}
            >
              {/* Category Title */}
              <h3
                style={{
                  color: "var(--accent)",
                  marginBottom: "1rem",
                  fontSize: "1.2rem",
                  fontWeight: 600
                }}
              >
                {category.title}
              </h3>

              {/* Skills List */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {category.items.map((skill, i) => (
                  <span
                    key={i}
                    style={{
                      background: "var(--bg-dark-2)",
                      color: "var(--primary)",
                      padding: "6px 12px",
                      borderRadius: "20px",
                      fontSize: "0.85rem",
                      border: "1px solid rgba(255,255,255,0.06)"
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;
