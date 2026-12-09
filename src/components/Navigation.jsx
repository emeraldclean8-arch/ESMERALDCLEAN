import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Logo from '@/components/Logo';


const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Services' },
    { path: '/about', label: 'About' },
    { path: '/gift-certificates', label: 'Gift Certificates' },
    { path: '/booking', label: 'Booking' },

  ];

  const isActive = (path) => location.pathname === path;
  const isHomePage = location.pathname === '/';

  const bookButton =
    'rounded-full border-2 border-[#c9a24a] bg-[#14432a] font-playfair italic text-xl text-[#fbf3e4] shadow-md hover:bg-[#0f3320] transition-colors';

  return (
    <nav className="sticky top-0 z-50 bg-[#FBF1E4] border-b border-[#c9a24a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo - Hidden on HomePage */}
          <div className="flex-shrink-0 min-w-[120px]">
            {!isHomePage && (
              <Link to="/" className="flex items-center gap-2">
                <Logo size="md" />
              </Link>
            )}
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 lg:gap-12">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-serif text-lg pb-1 border-b-2 transition-colors ${
                  isActive(link.path)
                    ? 'border-[#b8902f] text-[#14432a]'
                    : 'border-transparent text-[#2b2b20] hover:text-[#14432a]'
                }`}
              >
                {link.label}
              </Link>
            ))}

            <Link to="/contact" className={`${bookButton} px-8 py-2`}>
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            className="md:hidden p-2 text-[#14432a]"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-[#FBF1E4] border-t border-[#c9a24a]"
          >
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-lg font-serif text-lg ${
                    isActive(link.path)
                      ? 'bg-[#14432a] text-[#fbf3e4]'
                      : 'text-[#2b2b20]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className={`${bookButton} block text-center px-6 py-3`}
              >
                Book Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navigation;