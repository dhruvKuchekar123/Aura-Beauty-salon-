import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isActive = (path: string) => pathname === path ? "text-primary border-b-2 border-primary pb-1 font-semibold" : "text-surface hover:text-primary transition-colors";

  return (
    <nav className="sticky top-0 w-full z-50 bg-[#2B2B2B] border-b border-primary/20 shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
      <div className="flex justify-between items-center px-gutter py-4 max-w-container-max mx-auto">
        <Link to="/" className="font-headline-md text-headline-md tracking-tighter text-primary">
          Aura Beauty Salon
        </Link>
        <div className="hidden md:flex gap-8 items-center">
          <Link to="/services" className={`font-label-md text-label-md ${isActive('/services')}`}>Services</Link>
          <Link to="/gallery" className={`font-label-md text-label-md ${isActive('/gallery')}`}>Gallery</Link>
          <Link to="/about" className={`font-label-md text-label-md ${isActive('/about')}`}>About</Link>
          <Link to="/contact" className={`font-label-md text-label-md ${isActive('/contact')}`}>Contact</Link>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/booking" className="hidden md:inline-block bg-gradient-to-r from-[#C9A227] to-[#EADBC8] text-[#2B2B2B] px-6 py-2 rounded-full font-label-md text-label-md hover:opacity-90 transition-all scale-105 font-semibold">Book Now</Link>
          
          <button 
            className="md:hidden text-primary focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className="material-symbols-outlined text-3xl">{isMobileMenuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-[#2B2B2B] border-t border-primary/20 overflow-hidden"
          >
            <div className="flex flex-col items-center py-6 gap-6">
              <Link onClick={() => setIsMobileMenuOpen(false)} to="/services" className={`font-label-md text-lg ${isActive('/services')}`}>Services</Link>
              <Link onClick={() => setIsMobileMenuOpen(false)} to="/gallery" className={`font-label-md text-lg ${isActive('/gallery')}`}>Gallery</Link>
              <Link onClick={() => setIsMobileMenuOpen(false)} to="/about" className={`font-label-md text-lg ${isActive('/about')}`}>About</Link>
              <Link onClick={() => setIsMobileMenuOpen(false)} to="/contact" className={`font-label-md text-lg ${isActive('/contact')}`}>Contact</Link>
              <Link onClick={() => setIsMobileMenuOpen(false)} to="/booking" className="bg-gradient-to-r from-[#C9A227] to-[#EADBC8] text-[#2B2B2B] px-8 py-3 rounded-full font-label-md text-lg hover:opacity-90 transition-all font-semibold mt-4">Book Now</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
