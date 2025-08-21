import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {React.ReactNode} props.children
 * @param {() => void} [props.onClick]
 * @param {'primary' | 'outline'} [props.variant='primary']
 * @param {string} [props.className]
 * @param {React.ElementType} [props.as]
 * @param {'submit' | 'button'} [props.type]
 */
const Button = ({ children, onClick, variant = 'primary', className = '', as: Component = 'button', type = 'button', ...props }) => {
  const baseClasses = "inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-dark transition-all duration-300";

  const variantClasses = {
    primary: 'bg-brand-gold text-brand-dark hover:bg-brand-light-gold focus:ring-brand-gold',
    outline: 'bg-transparent border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-dark focus:ring-brand-gold',
  };

  return (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
      <Component
        onClick={onClick}
        className={`${baseClasses} ${variantClasses[variant]} ${className}`}
        type={Component === 'button' ? type : undefined}
        {...props}
      >
        {children}
      </Component>
    </motion.div>
  );
};

export default Button;