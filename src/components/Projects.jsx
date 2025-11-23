import React from 'react';
import { motion } from 'framer-motion';

const Projects = () => {
  const projects = [
    {
      id: 1,
       title: "Sentiment Analysis Using LSTM",
      description:
        "Built an LSTM-based deep learning model for real-time sentiment prediction. Preprocessed large-scale text datasets and deployed using Streamlit for interactive inference.",
      tech: ["TensorFlow", "Keras", "NLP", "Python"],
      img:"/sentiment.png",
      link : "https://github.com/Saisireesha715/TwitterSentimentAnalysis"
    },
    {
      id: 2,
      title: "Vacation Rental Platform — MERN Stack",
      description:
        "Developed a full-stack web application with authentication, search, and booking workflows using Node.js, Express, React, and MongoDB.",
      tech: ["React", "Node.js", "MongoDB", "Express"],
      img:"/wanderlust.jpeg",
      link: "https://github.com/Saisireesha715/Wanderlust"
    },
    {
      id: 3,
      title: "Journal Writing Application",
      description:
        "Created a modern journaling app using React Hooks and local storage for offline data persistence.",
      tech: ["React", "JavaScript"],
      img:"/journal.png",
      link: "https://github.com/Saisireesha715/JournalWriting"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <section
      id="projects"
      style={{ background: "var(--bg-dark-1)", padding: "120px 0" }}
    >
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ color: "var(--accent)" }}
        >
          My Projects
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2rem"
          }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              style={{
                background: "var(--bg-dark-3)", // flat dark card
                borderRadius: "15px",
                padding: "1.5rem",
                boxShadow: "0 6px 20px rgba(0,0,0,0.35)",
                border: "1px solid rgba(255,255,255,0.05)",
                transition: "all 0.3s ease"
              }}
            >
              {/* Project Image Placeholder */}
              <div
                style={{
                  height: "200px",
                  background: "var(--bg-dark-2)",      // flat dark box
                  borderRadius: "10px",
                  marginBottom: "1rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--gray-300)"
                }}
              >
                              <img 
    src={project.img} 
    alt="About Illustration"
    style={{ width: "100%", height: "100%", objectFit: "cover" }}
  />
    
              </div>

              <h3
                style={{
                  marginBottom: "1rem",
                  color: "var(--accent)"
                }}
              >
                {project.title}
              </h3>

              <p
                style={{
                  marginBottom: "1rem",
                  color: "var(--gray-300)"
                }}
              >
                {project.description}
              </p>

              {/* Tech Tags */}
              <div style={{ marginBottom: "1rem" }}>
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      display: "inline-block",
                      background: "var(--bg-dark-2)",
                      color: "var(--primary)",
                      padding: "0.3rem 0.8rem",
                      borderRadius: "20px",
                      fontSize: "0.8rem",
                      margin: "0.2rem",
                      border: "1px solid rgba(255,255,255,0.05)"
                    }}
                  >
                    {tech}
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

export default Projects;
