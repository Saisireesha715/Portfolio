import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = ['Home', 'About', 'Projects', 'Skills', 'Contact'];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="header"
      style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        background: 'rgba(15, 18, 17, 0.85)',   // dark glass
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        zIndex: 1000,
        padding: '1rem 0'
      }}
    >
      <div className="container">
        <nav
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.05 }} className="logo">
            <h3 style={{ color: 'var(--primary)' }}>Portfolio</h3>
          </motion.div>

          {/* Desktop Navigation */}
          <div
            className="desktop-nav"
            style={{ display: 'flex', gap: '2rem' }}
          >
            {navItems.map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                whileHover={{ scale: 1.1, color: 'var(--primary)' }}
                style={{
                  textDecoration: 'none',
                  color: 'var(--gray-300)',     // light gray text
                  fontWeight: '500',
                  transition: '0.25s'
                }}
              >
                {item}
              </motion.a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div
            className="mobile-menu-btn"
            onClick={() => setIsOpen(!isOpen)}
            style={{ display: 'none', cursor: 'pointer' }}
          >
            {['', '', ''].map((_, i) => (
              <div
                key={i}
                style={{
                  width: '25px',
                  height: '3px',
                  background: 'var(--gray-300)',
                  margin: '5px 0',
                  transition: '0.3s'
                }}
              ></div>
            ))}
          </div>
        </nav>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              style={{
                background: 'var(--bg-dark-2)',     // dark solid card
                padding: '1rem',
                marginTop: '1rem',
                borderRadius: '10px',
                border: '1px solid rgba(255,255,255,0.05)'
              }}
            >
              {navItems.map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  whileHover={{ scale: 1.05, color: 'var(--primary)' }}
                  style={{
                    display: 'block',
                    padding: '0.5rem 0',
                    textDecoration: 'none',
                    color: 'var(--gray-100)',
                    fontWeight: '500'
                  }}
                  onClick={() => setIsOpen(false)}
                >
                  {item}
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Header;
