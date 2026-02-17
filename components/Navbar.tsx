import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_ITEMS, RoutePath } from '../constants';
import Button from './Button';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b border-stone-200/0 ${
          isScrolled ? 'bg-afri-bg/95 backdrop-blur-md py-4 border-stone-200/50 shadow-sm' : 'bg-transparent py-8'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 flex justify-between items-center">
          {/* Logo */}
          <Link to={RoutePath.HOME} className="text-2xl font-bold tracking-tight text-afri-black z-50">
            AFRIFOOD<span className="text-afri-green">.</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => (
              <Link 
                key={item.path} 
                to={item.path}
                className={`text-sm font-medium tracking-wide transition-colors relative group ${
                  location.pathname === item.path ? 'text-afri-black' : 'text-afri-black/60 hover:text-afri-black'
                }`}
              >
                {item.label}
                <span className={`absolute -bottom-1 left-0 w-full h-[1px] bg-afri-green transform scale-x-0 transition-transform duration-300 origin-left group-hover:scale-x-100 ${location.pathname === item.path ? 'scale-x-100' : ''}`} />
              </Link>
            ))}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden lg:block">
              <Link to={RoutePath.CONTACT}>
                <Button variant="primary" className="!py-3 !px-6 text-xs">Request a Quote</Button>
              </Link>
            </div>

            <button 
              className="lg:hidden z-50 p-2 space-y-1.5"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <motion.span animate={{ rotate: mobileMenuOpen ? 45 : 0, y: mobileMenuOpen ? 8 : 0 }} className="block w-6 h-0.5 bg-afri-black"></motion.span>
              <motion.span animate={{ opacity: mobileMenuOpen ? 0 : 1 }} className="block w-6 h-0.5 bg-afri-black"></motion.span>
              <motion.span animate={{ rotate: mobileMenuOpen ? -45 : 0, y: mobileMenuOpen ? -8 : 0 }} className="block w-6 h-0.5 bg-afri-black"></motion.span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-afri-bg z-40 pt-32 px-6 flex flex-col space-y-6 lg:hidden"
          >
             {NAV_ITEMS.map((item) => (
              <Link 
                key={item.path} 
                to={item.path}
                className="text-2xl font-medium text-afri-black"
              >
                {item.label}
              </Link>
            ))}
             <Link to={RoutePath.CONTACT} className="mt-8 block">
                <Button fullWidth>Request a Quote</Button>
             </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;