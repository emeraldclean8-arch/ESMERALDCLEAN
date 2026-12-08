import React from 'react';
import { motion } from 'framer-motion';
import imagenNueva from '../assets/fondo.jpg';

const HeroImage = () => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden w-full h-full">
      <motion.div
        initial={{ opacity: 0, scale: 1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative w-full h-full"
      >
     <img
  src={imagenNueva}
  alt="Emerald Clean professional cleaning team in a bright home interior"
  className="w-full h-full object-cover object-right lg:object-center"
  style={{ objectPosition: 'center' }}
  loading="eager"
/>
        {/* Left-to-right gradient overlay: Solid White Pearl -> Translucent -> Transparent */}
        <div 
       className="hidden lg:block absolute inset-0 z-10"
          style={{
           background: 'linear-gradient(to right, rgba(253,251,247,0.5) 0%, rgba(253,251,247,0.25) 35%, transparent 60%)'
          }}
        />
      </motion.div>
    </div>
  );
};
export default HeroImage;