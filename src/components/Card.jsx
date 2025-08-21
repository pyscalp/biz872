import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {React.ReactNode} props.children
 * @param {string} [props.className]
 */
const Card = ({ children, className = '' }) => {
  return (
    <motion.div
      className={`bg-brand-gray rounded-lg shadow-lg overflow-hidden p-6 transition-all duration-300 ${className}`}
      whileHover={{ y: -5, boxShadow: '0 20px 25px -5px rgba(212, 175, 55, 0.1), 0 10px 10px -5px rgba(212, 175, 55, 0.04)' }}
    >
      {children}
    </motion.div>
  );
};

export default Card;