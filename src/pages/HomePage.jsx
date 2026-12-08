import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Heart, Gift } from 'lucide-react';
import Button from '@/components/Button';
import HeroImage from '@/components/HeroImage';
import logo from '@/assets/logo.png'; // <- sustitúyelo por logo-emerald-clean.png (fondo transparente)

const HomePage = () => { const GoldDivider = () => {
  return (
    <div className="relative flex items-center justify-center h-12 bg-[#FBF1E4] overflow-hidden">
      {/* Línea dorada */}
      <div className="relative w-full max-w-5xl h-[1px] bg-gradient-to-r from-transparent via-[#C9A24A]/50 to-transparent">
        {/* Luz dorada en movimiento */}
        <motion.div
          className="absolute top-0 left-0 h-full w-40"
          style={{
            background:
              "linear-gradient(90deg, transparent, #F5D98B, #FFFFFF, #C9A24A, transparent)",
            boxShadow: "0 0 15px 3px rgba(201,162,74,0.5)"
          }}
          animate={{ x: ["-160px", "900px"] }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      {/* Detalle central */}
      <motion.div
        className="absolute w-3 h-3 rotate-45 border border-[#C9A24A] bg-[#FBF1E4]"
        animate={{
          opacity: [0.5, 1, 0.5],
          scale: [0.8, 1.2, 0.8]
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
};
  const navigate = useNavigate();
  const benefits = ['Professional & Trusted Cleaners', 'Satisfaction Guaranteed'];

  const REVIEWS = [
    {
      name: "Peter Idzikowski",
      text: "Today we hired Emerald Clean for a deep cleaning of our house. We are satisfied with the results and professionalism."
    },
    {
      name: "Julie Home",
      text: "Always satisfied with Emerald Clean services. Great attention to detail and excellent results."
    },
    {
      name: "Chuck OBrien",
      text: "Esmeralda and her team have cleaned our home for years. Always thorough and respectful."
    },
    {
      name: "C C",
      text: "Amazing service! My house has never looked better. Highly professional and detailed."
    },
    {
      name: "Nicole Wertz",
      text: "We’ve used their service for over 10 years. Very reliable and trustworthy."
    },
    {
      name: "Karina KS",
      text: "Wonderful service. Always punctual and extremely detailed. Highly recommend!"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Emerald Clean - Creating Clarity, So You Can Create Your Best Life</title>
        <meta name="description" content="We help busy women enjoy a clean, peaceful, and healthy home without stress. Professional cleaning services with flexible scheduling." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-[#F8EDE3] lg:flex lg:aspect-[1600/533] lg:items-center">
        {/* Foto de fondo (móvil y ordenador) */}
        <HeroImage />

        {/* Velo crema solo en móvil: la foto se intuye y el texto se lee bien */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#FBF3E4]/95 via-[#FBF3E4]/80 to-[#FBF3E4]/40 lg:hidden" />

        <div className="relative z-10 w-full px-6 py-10 lg:px-[10vw] lg:py-0">
          <div className="mx-auto max-w-md text-center lg:mx-0 lg:max-w-[32vw] lg:text-left">

            {/* Logo con halo crema + sombra dorada (requiere PNG transparente) */}
            <div className="relative mx-auto w-4/5 max-w-[340px] lg:mx-0 lg:w-full lg:max-w-none">
              <div className="absolute inset-0 -z-10 scale-125 bg-[radial-gradient(closest-side,rgba(251,243,228,0.95),rgba(251,243,228,0))] blur-md" />
              <img
                src={logo}
                alt="Emerald Clean"
                className="relative h-auto w-full drop-shadow-[0_2px_6px_rgba(168,124,36,0.35)]"
              />
            </div>

            <p className="my-4 lg:my-[1vw] text-center font-playfair italic text-3xl lg:text-[2.3vw] text-[#a87c24]">
              — Feel the Peace. —
            </p>

            <p className="mb-6 lg:mb-[1.5vw] font-serif text-base sm:text-lg lg:text-[1.25vw] leading-relaxed text-[#2b2b20]">
              Premium cleaning designed to restore harmony, <br /> elevate your space, and bring more peace into your everyday life.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-3 rounded-full border border-[#c9a24a] bg-[#14432a] px-10 py-3 lg:px-[3vw] lg:py-[0.6vw] font-playfair italic text-2xl lg:text-[1.5vw] text-[#fbf3e4] shadow-md"
            >
              Book Now <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
  <GoldDivider />
      {/* Introduction Section */}
      <section className="py-24 bg-[#FBF1E4] from-white to-[#CCDCDB]/20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"> 
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FBF1E4] /20 rounded-full text-[#135E4B] text-sm font-semibold">
              <Heart className="w-4 h-4" />
              <span>Caring for Your Home</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
              Your Home Deserves the <span className="text-[#135E4B]">Best Care</span>
            </h2>

            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
              At Emerald Clean, we know your home is a reflection of your lifestyle. We go beyond cleaning-bringing clarity, order, and a sense of calm throungh every detail.Our work ensures your space feels fresh,elevated, and effortlessly maintained.
            </p>

            <div className="grid sm:grid-cols-3 gap-8 pt-8">
              {[
                { number: '10+', label: 'Years of Experience' },
                { number: '100%', label: 'Service Guarantee' },
                { number: '100%', label: 'Satisfaction Rate' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="text-center"
                >
                  <div className="text-4xl sm:text-5xl font-bold text-[#135E4B] mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
<GoldDivider />
      {/* Reviews */}
      <section className="py-24 bg-[#FBF1E4] ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-[#135E4B]">
              What Our Clients Say
            </h2>
            <div className="flex justify-center mb-8 text-[#4CB572]">
              ★★★★★ ★★★★★ ★★★★★
            </div>
            <p className="text-gray-600 mt-3">
              Real experiences from real homes
            </p>
          </motion.div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REVIEWS.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-[#F9FAFB] p-6 rounded-2xl shadow-sm border border-gray-100"
              >
                {/* Stars */}
                <div className="flex justify-center mb-6 text-yellow-400 text-2xl">
                  ★★★★★
                </div>

                {/* Text */}
                <p className="text-gray-700 italic leading-relaxed mb-4">
                  "{review.text}"
                </p>

                {/* Name */}
                <p className="font-semibold text-[#135E4B]">
                  — {review.name}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;