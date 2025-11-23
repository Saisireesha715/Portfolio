import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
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
      id="about"
      style={{
        background: 'var(--bg-dark-1)',      // DARK FLAT BACKGROUND
        color: 'var(--gray-100)',
        padding: '120px 0'
      }}
    >
      <div className="container">

        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title" style={{ color: 'var(--accent)' }}>
            About Me
          </h2>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '4rem',
            alignItems: 'center'
          }}
        >
          {/* Left Text Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h3
              variants={itemVariants}
              style={{
                marginBottom: '1rem',
                color: 'var(--accent)',
                fontSize: '1.8rem'
              }}
            >
               Software Engineer & AI/ML Enthusiast
            </motion.h3>

            <motion.p
              variants={itemVariants}
              style={{
                marginBottom: '1.5rem',
                color: 'var(--gray-300)',
                fontSize: '1rem'
              }}
            >
              Computer Science graduate with hands-on experience in
              machine learning, deep learning, NLP, and full-stack development and strong foundation in DSA.
              I enjoy building real-world applications, deploying scalable ML models.
            </motion.p>


            {/* Button */}
            <motion.div variants={itemVariants}>
              <a
                href="#contact"
                className="btn"
                style={{
                  background: 'var(--primary)',
                  color: 'var(--bg-dark-1)',
                }}
              >
                Let's Talk
              </a>
            </motion.div>
          </motion.div>

          {/* Right Illustration Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              background: 'var(--bg-dark-3)',   // FLAT DARK CARD
              border: '1px solid rgba(255,255,255,0.05)',
              height: '300px',
              borderRadius: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--gray-300)',
              fontSize: '1.2rem',
              boxShadow: '0 4px 12px var(--shadow-dark)'
            }}
          >
                         <motion.img 
    src="/aboutme.jpg" 
    alt="About Illustration"
    style={{ width: "100%", height: "100%", objectFit: "cover" }}
  />
    
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
