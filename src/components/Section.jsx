import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import './Section.css';

const Section = ({ title, children }) => {
  const iconMap = {
    "Conmutación de paquetes": "📦",
    "Conmutación de mensajes": "💌",
    "Conmutación de circuitos": "🔌",
  };

  const icon = iconMap[title] || "📡";

  return (
    <motion.section 
      className="reveal-section"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.9, 
        ease: "easeOut",
        delay: 0.1 
      }}
      viewport={{ 
        once: true,
        amount: 0.2,
        margin: "0px 0px -50px 0px"
      }}
    >
      <div className="section-content">
        <motion.div
          className="section-card"
          initial={{ opacity: 0, y: 15, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, ease: 'easeOut', delay: 0.2 }}
          viewport={{ once: false }}
        >
          <div className="title-row">
            <div className="card-icon">{icon}</div>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {title}
            </motion.h2>
          </div>
          <motion.div
            className="content-body"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: false }}
          >
            {children}
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Section;