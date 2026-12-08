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
        {/* La foto cubre todo el hero. Sin style inline: pisaría las clases object-* */}
        <img
          src={imagenNueva}
          alt="Emerald Clean professional cleaning team in a bright home interior"
          className="h-full w-full object-cover object-right lg:object-center bg-gradient-to-b from-[#FBF1E4]/50 to-[#FBF1E4]/90"
          loading="eager"
        />

        {/* Degradado izquierda -> derecha, solo en ordenador */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#103D30]/65 via-[#135E4B]/45 to-[#103D30]/75"
          style={{
            background:
              'linear-gradient(to right, rgba(253,251,247,0.5) 0%, rgba(253,251,247,0.25) 35%, transparent 60%)'
          }}
        />
      </motion.div>
    </div>
  );
};

export default HeroImage;