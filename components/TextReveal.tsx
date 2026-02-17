import React from 'react';
import { motion } from 'framer-motion';

interface TextRevealProps {
  children: React.ReactNode; // Changed to ReactNode to allow <br/> etc
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'div' | 'p' | 'span';
}

const TextReveal: React.FC<TextRevealProps> = ({ 
  children, 
  className = "", 
  delay = 0, 
  as: Component = 'div' 
}) => {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "110%", rotate: 2 }}
        whileInView={{ y: 0, rotate: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ 
          duration: 1.2, 
          ease: [0.22, 1, 0.36, 1], // Custom weighty bezier
          delay: delay 
        }}
        className={Component === 'span' ? 'inline-block' : 'block'}
        style={{ transformOrigin: "left top" }}
      >
        <Component>{children}</Component>
      </motion.div>
    </div>
  );
};

export default TextReveal;