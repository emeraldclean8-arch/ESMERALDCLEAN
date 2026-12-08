
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Heart, Star, Sparkles, Home, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import meticulouscare from '../assets/meticulouscare.jpg';
import modernserenity from '../assets/modernserenity.jpg';
import familyflourishing from '../assets/familyabout.jpg';
import restoringbalance from '../assets/restoringbalance.jpg';
import aboutHero from '../assets/about-hero.png'; 

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' }
  }
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 1 }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const GoldDivider = () => (
  <div className="relative w-full max-w-5xl mx-auto h-px overflow-hidden bg-[#C9A24A]/20">
    <motion.div
      initial={{ x: '-100%' }}
      whileInView={{ x: '100%' }}
      viewport={{ once: true }}
      transition={{
        duration: 2,
        ease: 'easeInOut',
        delay: 0.2
      }}
      className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#C9A24A] to-transparent"
    />
  </div>
);

const SectionLabel = ({ children }) => (
  <motion.div
    variants={fadeInUp}
    className="flex items-center gap-4 mb-8"
  >
    <div className="h-px w-12 bg-[#C9A24A]" />
    <span className="text-[#135E4B] tracking-[0.22em] uppercase text-xs sm:text-sm font-semibold">
      {children}
    </span>
  </motion.div>
);

const AboutPage = () => {
  const ourWhyParagraphs = [
    "As a working woman, wife, and mother, I understand how challenging it can be to balance family, work, and personal well-being.",
    "Life moves fast, responsibilities multiply, and too often the home—the very place meant to restore us—becomes another source of stress.",
    "I believe homes are sacred spaces. They are meant to be a refuge of peace, connection, and happiness for every member of the family.",
    "That belief is what inspired Emerald Clean.",
    "More than a cleaning service, Emerald Clean was created to bring clarity, calm, and care into the homes of busy families. Through thoughtful cleaning, order, and attention to detail, we help create spaces where you can breathe, reconnect, and truly enjoy being home.",
    "When a home feels calm and cared for, families flourish. And when families flourish, life feels lighter, more intentional, and more joyful.",
    "This is our why. And it's at the heart of everything we do."
  ];

  const founderParagraphs = [
    "This message is for the woman who gives so much of herself every day.",
    "For the woman balancing responsibilities, dreams, family, and expectations—often without pause. For the woman who carries more than she lets on.",
    "You don't have to do everything alone.",
    "At Emerald Clean, we understand that your time and energy are precious. When your home is cared for, you gain something invaluable: the freedom to focus on what truly matters to you. Your passions. Your family. Your rest. Your growth.",
    "We step in with respect and intention, so you can step back into your life with more presence and ease.",
    "You deserve a home that supports you, not one that demands from you.",
    "We are honored to care for your space, so you can care for yourself and the people you love.",
    "— Founder, Esmeralda B"
  ];

  const galleryImages = [
    {
      url: restoringbalance,
      caption: 'Restoring Balance',
      icon: <Home className="w-5 h-5" />
    },
    {
      url: meticulouscare,
      caption: 'Meticulous Care',
      icon: <Sparkles className="w-5 h-5" />
    },
    {
      url: modernserenity,
      caption: 'Modern Serenity',
      icon: <Star className="w-5 h-5" />
    },
    {
      url: familyflourishing,
      caption: 'Family Flourishing',
      icon: <Heart className="w-5 h-5" />
    }
  ];

  return (
    <>
      <Helmet>
        <title>About Us | Emerald Clean</title>
        <meta
          name="description"
          content="Discover the heart behind Emerald Clean. We create spaces where families can breathe, flourish, and find peace through thoughtful home care."
        />
      </Helmet>

      <main className="min-h-screen bg-[#FBF1E4] text-[#51483F] font-sans">

        {/* HERO */}
        <section className="relative min-h-[85vh] lg:min-h-screen flex items-center justify-center overflow-hidden">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="absolute inset-0"
          >
            <img
               src={aboutHero}
              alt="A peaceful, welcoming family home"
              className="w-full h-full object-cover bg-gradient-to-b from-[#FBF1E4]/50 to-[#FBF1E4]/90"
            />

            <div className="absolute inset-0 bg-gradient-to-b from-[#103D30]/65 via-[#135E4B]/45 to-[#103D30]/75" />
          </motion.div>
 <div className="absolute inset-0 bg-gradient-to-r from-[#102D25]/85 via-[#102D25]/30 to-[#102D25]/25" />
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-28 sm:pt-32 pb-16"
          >
            <span className="inline-flex items-center gap-3 py-2 px-5 border border-[#D8BD83]/70 rounded-full text-[#F8EBD1] text-xs tracking-[0.25em] uppercase mb-8 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-[#D8BD83]" />
              Welcome Home
            </span>

            <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-medium mb-8 leading-[1.15]">
              Creating spaces where families can{' '}
              <span className="italic font-normal text-[#E8D2A2]">
                breathe
              </span>{' '}
              and{' '}
              <span className="italic font-normal text-[#E8D2A2]">
                flourish
              </span>
            </h1>

            <div className="w-20 h-px bg-[#C9A24A] mx-auto mb-8" />

            <p className="text-white/90 text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto leading-relaxed">
              Restoring peace and balance to your sanctuary, one detail at a time.
            </p>
          </motion.div>

          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#FBF1E4] to-transparent" />
        </section>

        {/* OUR WHY */}
        <section className="py-20 lg:py-28 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-center">

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                variants={fadeInUp}
                className="relative lg:sticky lg:top-32"
              >
                <div className="relative rounded-[2rem] overflow-hidden shadow-xl aspect-[3/4] border-[5px] border-white">
                  <img
                    src="/assets/about-hero.png"
                    alt="A woman enjoying a peaceful home"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#135E4B]/10 mix-blend-multiply" />
                </div>

                <div className="absolute -bottom-8 -left-8 w-48 h-48 rounded-full bg-[#C9A24A]/15 blur-3xl -z-10" />

                <div className="absolute -bottom-5 right-5 sm:right-8 bg-[#FFFCF6] shadow-lg rounded-xl px-6 py-4 border border-[#C9A24A]/30">
                  <p className="font-playfair italic text-[#135E4B] text-lg">
                    A home that feels like you.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                variants={staggerContainer}
                className="lg:pt-6"
              >
                <SectionLabel>Our Why</SectionLabel>

                <motion.h2
                  variants={fadeInUp}
                  className="font-playfair text-4xl md:text-5xl text-[#14432A] leading-tight mb-8"
                >
                  A deeper purpose behind every detail.
                </motion.h2>

                <div className="space-y-5">
                  {ourWhyParagraphs.map((paragraph, index) => (
                    <motion.div key={index} variants={fadeInUp}>
                      <p className="text-base md:text-lg font-light leading-[1.9] text-[#655B51]">
                        {paragraph}
                      </p>

                      {index !== ourWhyParagraphs.length - 1 && (
                        <div className="pt-5 flex justify-start">
                          <div className="w-10 h-px bg-[#C9A24A]/50" />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        <div className="px-6">
          <GoldDivider />
        </div>

        {/* FOUNDER MESSAGE */}
        <section className="py-20 lg:py-28 bg-gradient-to-br from-[#FFFCF6] to-[#F5EBDD] relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-center">

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                variants={staggerContainer}
                className="order-2 lg:order-1 lg:pt-6"
              >
                <SectionLabel>A Message From The Founder</SectionLabel>

                <motion.h2
                  variants={fadeInUp}
                  className="font-playfair text-4xl md:text-5xl text-[#14432A] leading-tight mb-8"
                >
                  You don't have to do it all alone.
                </motion.h2>

                <div className="space-y-5">
                  {founderParagraphs.map((paragraph, index) => (
                    <motion.div key={index} variants={fadeInUp}>
                      <p
                        className={`font-light leading-[1.9] ${
                          index === founderParagraphs.length - 1
                            ? 'font-playfair italic text-[#135E4B] text-2xl mt-8'
                            : 'text-base md:text-lg text-[#655B51]'
                        }`}
                      >
                        {paragraph}
                      </p>

                      {index !== founderParagraphs.length - 1 && (
                        <div className="pt-5">
                          <div className="w-10 h-px bg-[#C9A24A]/50" />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                variants={fadeInUp}
                className="order-1 lg:order-2 relative"
              >
                <div className="relative rounded-[2rem] overflow-hidden shadow-xl aspect-[3/4] border-[5px] border-white lg:translate-y-8">
                  <img
                    src="https://horizons-cdn.hostinger.com/6904378e-0247-435a-a34e-dce1deb8a5cf/6109b26e41ebcbfc886fb9f98953c885-IwTS3.jpg"
                    alt="Thoughtful cleaning and home care"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#135E4B]/25 to-transparent" />
                </div>

                <div className="absolute -top-8 -right-8 w-48 h-48 rounded-full bg-[#135E4B]/10 blur-3xl -z-10" />

                <div className="absolute top-6 left-6 bg-[#FFFCF6]/90 backdrop-blur-sm rounded-full p-4 shadow-md">
                  <Heart className="w-6 h-6 text-[#C9A24A]" />
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        <div className="px-6">
          <GoldDivider />
        </div>

        {/* GALLERY */}
        <section className="py-20 lg:py-28 bg-[#14432A] text-[#FBF1E4] relative overflow-hidden">

          <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A24A]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#C9A24A]/5 rounded-full blur-3xl" />

          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-14 lg:mb-16"
            >
              <span className="text-[#D8BD83] uppercase tracking-[0.25em] text-xs sm:text-sm font-medium">
                The Emerald Difference
              </span>

              <h2 className="font-playfair text-4xl md:text-5xl text-white mt-5 mb-6">
                Real Homes, Real Care
              </h2>

              <div className="w-20 h-px bg-[#C9A24A] mx-auto mb-6" />

              <p className="text-white/70 max-w-xl mx-auto font-light leading-relaxed">
                Thoughtful details, meaningful care, and spaces designed to bring a little more peace into everyday life.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-9"
            >
              {galleryImages.map((item, index) => (
                <motion.div
                  key={item.caption}
                  variants={fadeInUp}
                  className="group relative rounded-2xl overflow-hidden shadow-lg border border-[#D8BD83]/20"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={item.url}
                      alt={item.caption}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B2C20]/90 via-[#0B2C20]/10 to-transparent opacity-90" />

                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                    <div className="flex items-center gap-3 text-[#D8BD83] mb-3">
                      {item.icon}
                      <span className="text-xs font-medium tracking-[0.2em] uppercase">
                        Emerald Care
                      </span>
                    </div>

                    <h3 className="font-playfair text-2xl sm:text-3xl text-white">
                      {item.caption}
                    </h3>

                    <div className="mt-4 w-10 h-px bg-[#C9A24A] transition-all duration-500 group-hover:w-20" />
                  </div>
                </motion.div>
              ))}
            </motion.div>

          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-20 lg:py-24 bg-[#FBF1E4]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="max-w-4xl mx-auto px-6 text-center"
          >
            <Heart className="w-8 h-8 text-[#C9A24A] mx-auto mb-6" />

            <h2 className="font-playfair text-4xl md:text-5xl text-[#14432A] mb-6 leading-tight">
              Your home deserves thoughtful care.
            </h2>

            <p className="text-[#655B51] text-lg font-light leading-relaxed max-w-2xl mx-auto mb-9">
              Let us help you create a space where you can slow down, reconnect, and enjoy the moments that matter most.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-3 bg-[#135E4B] hover:bg-[#103D30] text-white px-8 py-4 rounded-full text-sm tracking-wider uppercase font-medium transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              Let's Connect
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </section>

      </main>
    </>
  );
};

export default AboutPage;
  