import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer
      style={{
        background: 'var(--bg-dark-2)',        // Deep dark footer
        color: 'var(--gray-300)',              // Soft gray text
        padding: '2rem 0',
        textAlign: 'center',
        borderTop: '1px solid rgba(255,255,255,0.05)'
      }}
    >
      <div className="container">

        {/* Copyright */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ color: 'var(--gray-600)' }}
        >
          © 2025 Sireesha. All rights reserved.
        </motion.p>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          style={{ marginTop: '1rem' }}
        >
          <span
            style={{
              margin: '0 0.5rem',
              cursor: 'pointer',
              color: 'var(--accent)'   // mint accent
            }}
          >
               <a
                href="https://www.linkedin.com/in/sai-sireesha-tripurari-0274ba24b"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--primary)", textDecoration: "none" }}
              >
                LinkedIn
              </a>

          </span>

          <span
            style={{
              margin: '0 0.5rem',
              cursor: 'pointer',
              color: 'var(--accent)'
            }}
          >
             <a
                href="https://github.com/Saisireesha715"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--primary)", textDecoration: "none" }}
              >
                Github
              </a>

          </span>

      
        </motion.div>

      </div>
    </footer>
  );
};

export default Footer;
