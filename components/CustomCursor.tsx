import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [hoverText, setHoverText] = useState<string | null>(null);

  useEffect(() => {
    const mouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Check for hoverable elements
      const isLink = target.closest('a') || target.closest('button') || target.closest('.hover-trigger');
      const isView = target.closest('.view-trigger');
      
      if (isView) {
        setIsHovering(true);
        setHoverText("VIEW");
      } else if (isLink) {
        setIsHovering(true);
        setHoverText(null);
      } else {
        setIsHovering(false);
        setHoverText(null);
      }
    };

    window.addEventListener("mousemove", mouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", mouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 z-[9999] pointer-events-none hidden md:flex items-center justify-center mix-blend-difference"
      animate={{
        x: mousePosition.x - (isHovering ? (hoverText ? 40 : 20) : 8),
        y: mousePosition.y - (isHovering ? (hoverText ? 40 : 20) : 8),
        width: isHovering ? (hoverText ? 80 : 40) : 16,
        height: isHovering ? (hoverText ? 80 : 40) : 16,
        backgroundColor: isHovering ? "#FFF" : "#FFF",
      }}
      transition={{
        type: "spring",
        stiffness: 150,
        damping: 15,
        mass: 0.1
      }}
      style={{
        borderRadius: "50%"
      }}
    >
      {hoverText && (
        <span className="text-black text-[10px] font-bold tracking-widest">
          {hoverText}
        </span>
      )}
    </motion.div>
  );
};

export default CustomCursor;