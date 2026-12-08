
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Heart,
  Star
} from 'lucide-react';

import servicehomecleaning from '../assets/servicehomecleaning.png';
import servicehortterm from '../assets/servicehortterm.png';
import servicehomeseccion from '../assets/servicehomeseccion.png';
import servicehomeorganization from '../assets/servicehomeorga.png';
import servicehomeofice from '../assets/servicehomeofice.png';


// ========================================
// SERVICES DATA
// ========================================

const servicesData = [
  {
    id: 'home-cleaning',
    title: 'Home Cleaning',
    subtitle: 'A beautifully maintained home',
    image: servicehomecleaning,
    services: [
      'Weekly Cleaning',
      'Biweekly Cleaning',
      'Monthly Cleaning',
      'One-Time Cleaning',
      'Deep Cleaning',
      'Move-In / Move-Out Cleaning'
    ]
  },
  {
    id: 'short-term-rental',
    title: 'Short-Term Rental Services',
    subtitle: 'A welcoming experience for every guest',
    image: servicehortterm,
    services: [
      'Airbnb Cleaning',
      'Turnover Cleaning',
      'Laundry & Linen Service',
      'Guest-Ready Setup',
      'Party Cleaning'
    ]
  },
  {
    id: 'home-organization',
    title: 'Home Organization',
    subtitle: 'More order, more clarity, more peace',
    image: servicehomeorganization,
    services: [
      'Closet Organization',
      'Kitchen & Pantry Organization',
      'Garage Organization',
      'Decluttering Sessions',
      'Home Reset',
      'Packing',
      'Unpacking'
    ]
  },
  {
    id: 'home-clarity',
    title: 'Home Clarity Session',
    subtitle: 'Create a home that supports your wellbeing',
    image: servicehomeseccion,
    description:
      'A 1:1 guidance session designed to help you create a calm and supportive home. Together we explore how your home currently feels, identify the areas that may be creating stress or disorder, and develop simple systems that bring more order, flow, and ease into your daily life. The goal is not just a clean home, but a space that supports the wellbeing and balance of your family.',
    isSpecial: true
  },
  {
    id: 'commercial-cleaning',
    title: 'Commercial Cleaning Services',
    subtitle: 'Professional care for your business',
    image: servicehomeofice,
    services: [
      'Apartment Complexes',
      'Condominium Buildings',
      'Office Cleaning',
      'Commercial Buildings'
    ]
  }
];


// ========================================
// GOLDEN DIVIDER
// ========================================

const GoldDivider = () => (
  <div className="relative flex items-center justify-center h-12 bg-[#FBF1E4] overflow-hidden">

    <div className="relative w-full max-w-5xl h-px bg-gradient-to-r from-transparent via-[#C9A24A]/50 to-transparent">

      <motion.div
        className="absolute top-0 h-full w-40"
        initial={{ left: '-160px' }}
        animate={{ left: '100%' }}
        style={{
          background:
            'linear-gradient(90deg, transparent, #F5D98B, #FFFFFF, #C9A24A, transparent)',
          boxShadow: '0 0 15px 3px rgba(201,162,74,0.5)'
        }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: 'linear'
        }}
      />

    </div>

    <motion.div
      className="absolute w-3 h-3 rotate-45 border border-[#C9A24A] bg-[#FBF1E4]"
      animate={{
        opacity: [0.5, 1, 0.5],
        scale: [0.8, 1.2, 0.8]
      }}
      transition={{
        duration: 2.5,
        repeat: Infinity,
        ease: 'easeInOut'
      }}
    />

  </div>
);


// ========================================
// SERVICE CARD
// ========================================

const ServiceCard = ({ category, isExpanded, onToggle }) => {

  return (

    <motion.article
      layout
      className={`group relative bg-[#FFFCF6] rounded-2xl overflow-hidden border transition-all duration-500 ${
        isExpanded
          ? 'border-[#C9A24A]/60 shadow-[0_15px_40px_rgba(168,124,36,0.12)]'
          : 'border-[#C9A24A]/20 shadow-[0_5px_25px_rgba(80,60,30,0.05)] hover:border-[#C9A24A]/50 hover:shadow-[0_12px_35px_rgba(168,124,36,0.10)]'
      }`}
    >

      {/* IMAGE HEADER */}

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-controls={`service-content-${category.id}`}
        className="relative block w-full h-64 sm:h-72 text-left overflow-hidden cursor-pointer"
      >

        {/* Image overlay */}
        <div className="absolute inset-0 z-10 bg-[#12372A]/15 group-hover:bg-[#12372A]/5 transition-colors duration-500" />

        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#12372A]/95 via-[#12372A]/35 to-transparent" />

        {/* Image */}
        <img
          src={category.image}
          alt={category.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />

        {/* Content */}
        <div className="absolute inset-x-0 bottom-0 z-20 p-6 sm:p-8">

          {category.isSpecial && (

            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#C9A24A]/20 backdrop-blur-md text-[#F5D98B] text-[10px] font-semibold uppercase tracking-[0.16em] border border-[#C9A24A]/50 mb-3">

              <Sparkles size={13} />

              Signature Service

            </span>

          )}

          <div className="flex items-end justify-between gap-4">

            <div>

              <h3 className="font-playfair text-2xl sm:text-3xl font-semibold text-white drop-shadow-lg">

                {category.title}

              </h3>

              <p className="text-[#F5E8CB] text-xs sm:text-sm mt-2 font-serif italic">

                {category.subtitle}

              </p>

            </div>


            {/* Expand icon */}
            <motion.div
              animate={{
                rotate: isExpanded ? 180 : 0,
                backgroundColor: isExpanded ? '#C9A24A' : 'rgba(255,255,255,0.18)'
              }}
              transition={{ duration: 0.3 }}
              className="w-11 h-11 shrink-0 rounded-full backdrop-blur-md border border-[#F5E8CB]/50 flex items-center justify-center text-white"
            >

              <ChevronDown size={21} />

            </motion.div>

          </div>

        </div>

      </button>


      {/* EXPANDED CONTENT */}

      <AnimatePresence initial={false}>

        {isExpanded && (

          <motion.div
            id={`service-content-${category.id}`}
            key="content"
            initial={{
              height: 0,
              opacity: 0
            }}
            animate={{
              height: 'auto',
              opacity: 1
            }}
            exit={{
              height: 0,
              opacity: 0
            }}
            transition={{
              duration: 0.4,
              ease: 'easeInOut'
            }}
            className="overflow-hidden"
          >

            <div className="relative p-6 sm:p-8 bg-gradient-to-b from-[#FFFCF6] to-[#FBF1E4]/70">

              {/* Golden detail */}
              <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#C9A24A]/60 to-transparent" />


              {/* Special description */}
              {category.description ? (

                <div className="space-y-4 mb-7">

                  <div className="flex items-center gap-2 text-[#A87C24]">

                    <Heart size={17} />

                    <span className="text-xs font-semibold uppercase tracking-[0.15em]">

                      A More Meaningful Home

                    </span>

                  </div>

                  <p className="text-gray-600 leading-7 text-sm sm:text-base font-serif">

                    {category.description}

                  </p>

                </div>

              ) : (

                <div className="mb-7">

                  <p className="text-[#A87C24] text-xs font-semibold uppercase tracking-[0.15em] mb-5">

                    Our Services Include

                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                    {category.services.map((service, index) => (

                      <motion.li
                        key={service}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: index * 0.06,
                          duration: 0.3
                        }}
                        className="flex items-start gap-3 group/item"
                      >

                        <CheckCircle2
                          size={18}
                          className="text-[#C9A24A] mt-0.5 shrink-0"
                        />

                        <span className="text-gray-700 text-sm font-medium group-hover/item:text-[#135E4B] transition-colors">

                          {service}

                        </span>

                      </motion.li>

                    ))}

                  </ul>

                </div>

              )}


              {/* CTA */}
              <div className="pt-5 border-t border-[#C9A24A]/25 flex justify-end">

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 rounded-full bg-[#135E4B] border border-[#C9A24A] text-[#FBF1E4] px-7 py-3 text-sm font-semibold shadow-md hover:bg-[#1B5839] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
                >

                  {category.isSpecial ? 'Book Session' : 'Book Now'}

                  <ArrowRight size={16} />

                </Link>

              </div>

            </div>

          </motion.div>

        )}

      </AnimatePresence>

    </motion.article>

  );
};


// ========================================
// SERVICES PAGE
// ========================================

const ServicesPage = () => {

  const [expandedId, setExpandedId] = useState(null);

  const handleToggle = (id) => {
    setExpandedId((current) => current === id ? null : id);
  };

  return (

    <>

      {/* SEO */}

      <Helmet>

        <title>Our Services - Emerald Clean</title>

        <meta
          name="description"
          content="Explore Emerald Clean's premium home cleaning, short-term rental, home organization, home clarity and commercial cleaning services."
        />

      </Helmet>


      <main className="min-h-screen bg-[#FBF1E4] pt-28 sm:pt-32 pb-20 overflow-hidden">

        {/* ================================== */}
        {/* HERO */}
        {/* ================================== */}

        <section className="relative max-w-7xl mx-auto px-5 sm:px-8 mb-16 lg:mb-20">

          {/* Decorative background */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-72 bg-[#C9A24A]/5 rounded-full blur-3xl pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="relative text-center max-w-4xl mx-auto"
          >

            {/* Label */}
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#135E4B]/5 border border-[#C9A24A]/30 text-[#135E4B] text-xs sm:text-sm font-semibold tracking-[0.15em] uppercase mb-7">

              <Sparkles size={15} className="text-[#C9A24A]" />

              Our Expertise

            </span>


            {/* Main title */}
            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#135E4B] leading-tight mb-6">

              Premium Services

              <br className="hidden sm:block" />

              <span className="italic text-[#A87C24]">

                Tailored For You

              </span>

            </h1>


            {/* Golden line */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 90 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="h-[2px] mx-auto bg-gradient-to-r from-transparent via-[#C9A24A] to-transparent mb-7"
            />


            {/* Description */}
            <p className="text-gray-600 text-base sm:text-lg lg:text-xl leading-relaxed max-w-3xl mx-auto font-serif">

              Discover our comprehensive range of cleaning, organization,
              and home clarity services designed to elevate your space
              and bring peace to your daily life.

            </p>

          </motion.div>

        </section>


        {/* GOLD DIVIDER */}

        <GoldDivider />


        {/* ================================== */}
        {/* SERVICES GRID */}
        {/* ================================== */}

        <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-16">

          {/* Section heading */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >

            <p className="text-[#A87C24] uppercase tracking-[0.2em] text-xs font-semibold mb-3">

              Thoughtful Care, Beautiful Results

            </p>

            <h2 className="font-playfair text-3xl sm:text-4xl text-[#135E4B]">

              Explore Our Services

            </h2>

            <p className="text-gray-500 text-sm mt-4 font-serif italic">

              Select a service to discover how we can help.

            </p>

          </motion.div>


          {/* Cards */}
          <motion.div
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.12
                }
              }
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            className="grid md:grid-cols-2 gap-7 lg:gap-9 items-start"
          >

            {servicesData.map((category) => (

              <motion.div
                key={category.id}
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 35
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.65,
                      ease: 'easeOut'
                    }
                  }
                }}
              >

                <ServiceCard
                  category={category}
                  isExpanded={expandedId === category.id}
                  onToggle={() => handleToggle(category.id)}
                />

              </motion.div>

            ))}

          </motion.div>

        </section>


        {/* GOLD DIVIDER */}

        <GoldDivider />


        {/* ================================== */}
        {/* BOTTOM CALL TO ACTION */}
        {/* ================================== */}

        <section className="max-w-5xl mx-auto px-5 sm:px-8 pt-12">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden rounded-3xl bg-[#135E4B] px-7 py-12 sm:px-12 sm:py-14 text-center shadow-xl border border-[#C9A24A]/40"
          >

            {/* Decorative circles */}
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full border border-[#C9A24A]/20" />

            <div className="absolute -bottom-24 -left-20 w-64 h-64 rounded-full border border-[#C9A24A]/20" />


            <div className="relative z-10">

              <div className="flex justify-center gap-1 text-[#E7C77E] mb-5">

                {[1, 2, 3, 4, 5].map((star) => (

                  <Star
                    key={star}
                    size={17}
                    fill="currentColor"
                  />

                ))}

              </div>


              <h2 className="font-playfair text-3xl sm:text-4xl text-[#FBF1E4] mb-5">

                Ready to Feel the Difference?

              </h2>


              <p className="text-[#E8E8D9] text-sm sm:text-base leading-relaxed max-w-2xl mx-auto mb-8">

                Let us help you create a cleaner, more organized,
                and more peaceful environment. Your home deserves
                thoughtful care.

              </p>


              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#FBF1E4] text-[#135E4B] border border-[#C9A24A] px-8 py-3.5 font-playfair italic text-lg shadow-lg hover:bg-[#F5E8CB] hover:-translate-y-1 transition-all duration-300"
              >

                Book Your Service

                <ArrowRight size={19} />

              </Link>

            </div>

          </motion.div>

        </section>

      </main>

    </>

  );

};

export default ServicesPage;
