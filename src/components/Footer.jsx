
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Facebook,
  Instagram,
  Mail,
  Phone,
  MapPin,
  Gift,
  ArrowUp
} from 'lucide-react';
import Logo from '@/components/Logo';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#FBF1E4] text-[#12372A] overflow-hidden">

      {/* Elegant golden top line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#C9A24A] to-transparent" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8">

        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 items-center">

          {/* Brand */}
          <div className="flex flex-col items-center sm:items-start gap-2">
            <Link to="/" className="inline-block">
              <Logo size="md" className="rounded-lg" />
            </Link>

            <p className="text-xs italic text-[#A87C24] font-serif">
              Feel the Peace.
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-2 text-sm">
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#A87C24] font-semibold mb-3">
              Contact
            </h3>

            <a
              href="tel:+19162543662"
              className="flex items-center gap-2 hover:text-[#A87C24] transition-colors"
            >
              <Phone size={14} />
              +1 (916) 254-3662
            </a>

            <a
              href="mailto:emeraldclean8@gmail.com"
              className="flex items-center gap-2 hover:text-[#A87C24] transition-colors"
            >
              <Mail size={14} />
              emeraldclean8@gmail.com
            </a>

            <div className="flex items-center gap-2">
              <MapPin size={14} />
              CA, United States
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#A87C24] font-semibold mb-3">
              Explore
            </h3>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              <Link to="/services" className="hover:text-[#A87C24] transition-colors">
                Services
              </Link>

              <Link to="/about" className="hover:text-[#A87C24] transition-colors">
                About Us
              </Link>

              <Link to="/gift-certificates" className="flex items-center gap-1 hover:text-[#A87C24] transition-colors">
                <Gift size={13} />
                Gifts
              </Link>

              <Link to="/contact" className="hover:text-[#A87C24] transition-colors">
                Book Now
              </Link>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#A87C24] font-semibold mb-3">
              Follow Us
            </h3>

            <p className="text-xs text-gray-600 mb-3">
              Inspiration for a beautiful home.
            </p>

            <div className="flex items-center gap-3">

              <motion.a
                href="https://www.instagram.com/emerald_clean8/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-[#C9A24A]/50 flex items-center justify-center hover:bg-[#135E4B] hover:text-white transition-colors"
              >
                <Instagram size={17} />
              </motion.a>

              <motion.a
                href="https://www.facebook.com/people/Emerald-Clean/61571094064069/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-[#C9A24A]/50 flex items-center justify-center hover:bg-[#135E4B] hover:text-white transition-colors"
              >
                <Facebook size={17} />
              </motion.a>

            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-7 pt-4 border-t border-[#C9A24A]/30 flex flex-col sm:flex-row justify-between items-center gap-3 text-[11px] text-gray-500">

          <p className="text-center">
            © {currentYear} Emerald Clean. All rights reserved.
            <span className="text-[#A87C24]"> | Powered by BrenStudio</span>
          </p>

          <div className="flex gap-4">
            <Link
              to="/privacy-policy"
              className="hover:text-[#A87C24] transition-colors"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="hover:text-[#A87C24] transition-colors"
            >
              Terms of Service
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
