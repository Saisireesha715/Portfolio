import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.3,
        when: "beforeChildren",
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
      id="home"
      style={{
        padding: '150px 0 120px',
        background: 'var(--bg-dark-1)',        // FLAT DARK
        color: 'var(--gray-100)',
      }}
    >
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ textAlign: 'center' }}
        >

          {/* Main Heading */}
          <motion.h1
            variants={itemVariants}
            style={{
              fontSize: '3.5rem',
              marginBottom: '1rem',
              color: 'var(--accent)',         // mint heading
              fontWeight: '800',
            }}
          >
            Hi, I'm Sai sireesha Tripurari
          </motion.h1>

          {/* Sub Title */}
          <motion.p
            variants={itemVariants}
            style={{
              fontSize: '1.5rem',
              marginBottom: '2rem',
              color: 'var(--gray-300)',
            }}
          >
            Aspiring Software Engineer & AI/ML Enthusiast
          </motion.p>

          {/* Description
          <motion.p
            variants={itemVariants}
            style={{
              fontSize: '1.1rem',
              marginBottom: '3rem',
              maxWidth: '600px',
              margin: '0 auto 3rem',
              color: 'var(--gray-600)',
            }}
          >
            Passionate software engineer with hands-on experience in data analysis,
            machine learning, deep learning, and full-stack development and
            strong foundation in DSA.
            
          </motion.p> */}

          {/* Buttons */}
          <motion.div variants={itemVariants}>

            {/* Primary Button */}
            <motion.a
              href="#projects"
              className="btn"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 10px 20px rgba(0,0,0,0.4)"
              }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: 'var(--primary)',         // lime
                color: 'var(--bg-dark-1)',            // dark text
                marginRight: '1rem',
              }}
            >
              View My Work
            </motion.a>

            {/* Outline Button */}
            <motion.a
              href="#contact"
              className="btn"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 10px 20px rgba(0,0,0,0.4)"
              }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: 'transparent',
                border: '2px solid var(--primary)',
                color: 'var(--primary)',
              }}
            >
              Get In Touch
            </motion.a>

          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
