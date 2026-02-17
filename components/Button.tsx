import React from 'react';
import { motion } from 'framer-motion';
import Magnetic from './Magnetic';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  children: React.ReactNode;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  children, 
  className = '', 
  fullWidth = false,
  ...props 
}) => {
  const baseClasses = "relative px-8 py-4 rounded-full text-sm font-medium transition-all duration-500 overflow-hidden group hover-trigger";
  
  const variants = {
    primary: "bg-afri-green text-white",
    secondary: "bg-stone-200 text-afri-black",
    outline: "border border-afri-black/20 text-afri-black hover:border-afri-green",
  };

  const btnContent = (
    <motion.button
      whileTap={{ scale: 0.95 }}
      className={`${baseClasses} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      <div className="absolute inset-0 bg-afri-green-light translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
      <span className="relative z-10 group-hover:text-white transition-colors duration-300">{children}</span>
    </motion.button>
  );

  if (fullWidth) return btnContent;

  return (
    <Magnetic>
      {btnContent}
    </Magnetic>
  );
};

export default Button;