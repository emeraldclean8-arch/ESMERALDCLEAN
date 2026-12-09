import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Heart, Star, Sparkles, Home, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import whyImg from '../assets/about-why.jpg';
import founderImg from '../assets/about-founder.jpg';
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
        <section className="relative overflow-hidden bg-[#FBF1E4]">
          {/* Foto: arriba en móvil, a la derecha en ordenador */}
          <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:absolute lg:inset-y-0 lg:right-0 lg:w-[65%]">
            <img
              src={whyImg}
              alt="Cozy living room with white hydrangeas"
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
            <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#FBF1E4] via-[#FBF1E4]/70 to-transparent" />
            <div className="lg:hidden absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FBF1E4] to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:py-24">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={staggerContainer}
              className="lg:max-w-[46%]"
            >
              <SectionLabel>Our Why</SectionLabel>

              <motion.h2
                variants={fadeInUp}
                className="font-playfair text-3xl sm:text-4xl lg:text-5xl text-[#14432A] leading-tight mb-8"
              >
                A deeper purpose behind <span className="italic">every</span> detail.
              </motion.h2>

              <div className="space-y-4">
                {ourWhyParagraphs.map((paragraph, index) => (
                  <motion.p
                    key={index}
                    variants={fadeInUp}
                    className={`font-serif text-base lg:text-[17px] leading-[1.75] text-[#3f372f] ${
                      index === ourWhyParagraphs.length - 1 ? 'font-bold italic' : ''
                    }`}
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* FOUNDER MESSAGE */}
        <section className="relative overflow-hidden bg-[#FBF1E4]">
          {/* Foto: arriba en móvil, a la izquierda en ordenador */}
          <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:absolute lg:inset-y-0 lg:left-0 lg:w-[55%]">
            <img
              src={founderImg}
              alt="Mug with a house and heart next to white hydrangeas"
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
            <div className="hidden lg:block absolute inset-0 bg-gradient-to-l from-[#FBF1E4] via-[#FBF1E4]/50 to-transparent" />
            <div className="lg:hidden absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FBF1E4] to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:py-24">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={staggerContainer}
              className="lg:ml-auto lg:max-w-[48%]"
            >
              <SectionLabel>A Message From The Founder</SectionLabel>

              <motion.h2
                variants={fadeInUp}
                className="font-playfair text-3xl sm:text-4xl lg:text-5xl text-[#14432A] leading-tight mb-8"
              >
                You don't have to do it{' '}
                <span className="italic text-[#135E4B]">all</span> alone.
              </motion.h2>

              <div className="space-y-4">
                {founderParagraphs.map((paragraph, index) => {
                  const isSignature = index === founderParagraphs.length - 1;
                  const isHighlight = index === 2;
                  return (
                    <motion.p
                      key={index}
                      variants={fadeInUp}
                      className={
                        isSignature
                          ? 'font-playfair italic text-[#14432A] text-xl sm:text-2xl pt-4'
                          : `font-serif text-base lg:text-[17px] leading-[1.75] text-[#3f372f] ${
                              isHighlight ? 'font-bold italic' : ''
                            }`
                      }
                    >
                      {paragraph}
                    </motion.p>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>

        {/* GALLERY */}
        <section className="py-14 lg:py-20 bg-[#FBF1E4]">
          <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-10 lg:mb-12"
            >
              <div className="flex items-center justify-center gap-4 mb-3">
                <span className="h-px w-10 sm:w-24 bg-[#C9A24A]" />
                <span className="font-playfair italic text-lg sm:text-xl text-[#51483F]">
                  Thoughtful cleaning and home care
                </span>
                <span className="h-px w-10 sm:w-24 bg-[#C9A24A]" />
              </div>

              <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl text-[#14432A]">
                The Emerald Difference
              </h2>

              <p className="font-playfair italic text-xl sm:text-2xl text-[#14432A] mt-4">
                Real Homes, Real Care
              </p>

              <p className="font-serif text-[#3f372f] max-w-xl mx-auto mt-2 leading-relaxed">
                Thoughtful details, meaningful care, and spaces designed to bring a little more peace into everyday life.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
            >
              {galleryImages.map((item) => (
                <motion.div
                  key={item.caption}
                  variants={fadeInUp}
                  className="group overflow-hidden rounded-xl bg-[#F6EBDC] shadow-md border border-[#C9A24A]/15"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={item.url}
                      alt={item.caption}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="px-2 py-4 text-center">
                    <div className="flex items-center justify-center gap-2 text-[#14432A]">
                      {item.icon}
                      <h3 className="font-playfair italic text-sm sm:text-lg">
                        {item.caption}
                      </h3>
                    </div>
                    <p className="font-serif italic text-xs text-[#51483F]/80 mt-1">
                      Emerald Care
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="pb-14 lg:pb-20 bg-[#FBF1E4]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 rounded-2xl bg-[#14432A] border border-[#C9A24A]/40 px-6 py-8 md:px-10 text-center md:text-left shadow-lg">
              <div>
                <h2 className="font-playfair italic text-2xl sm:text-3xl text-[#FBF1E4]">
                  Your home deserves thoughtful care.
                </h2>
                <p className="font-serif text-[#FBF1E4]/85 mt-2 max-w-xl">
                  Let us help you create a space where you can slow down, reconnect, and enjoy the moments that matter most.
                </p>
              </div>

              <Link
                to="/contact"
                className="inline-flex shrink-0 items-center gap-3 rounded-full bg-gradient-to-r from-[#E2C77E] to-[#C9A24A] px-8 py-3 font-playfair italic text-xl text-[#14432A] shadow-md transition-transform duration-300 hover:-translate-y-1"
              >
                Let's Connect
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </section>

      </main>
    </>
  );
};

export default AboutPage;
  