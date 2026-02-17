import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  bgColor?: string;
}

const Section: React.FC<SectionProps> = ({ 
  children, 
  className = "", 
  id,
  bgColor = "bg-transparent"
}) => {
  return (
    <section id={id} className={`w-full py-24 md:py-32 px-6 md:px-12 lg:px-20 ${bgColor} ${className}`}>
      <div className="max-w-[1440px] mx-auto">
        {children}
      </div>
    </section>
  );
};

export default Section;