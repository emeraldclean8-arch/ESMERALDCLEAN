
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Heart,
  Star,
  Quote,
  CheckCircle
} from 'lucide-react';

import HeroImage from '@/components/HeroImage';
import logo from '@/assets/logo.png';

// ========================================
// GOLDEN DIVIDER
// ========================================

const GoldDivider = () => {
  return (
    <div className="relative flex items-center justify-center h-12 bg-[#FBF1E4] overflow-hidden">

      <div className="relative w-full max-w-5xl h-[1px] bg-gradient-to-r from-transparent via-[#C9A24A]/50 to-transparent">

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
};


// ========================================
// REVIEWS DATA
// ========================================

const REVIEWS = [
  {
    name: 'Peter Idzikowski',
    text: 'Today we hired Emerald Clean for a deep cleaning of our house. We are satisfied with the results and professionalism.'
  },
  {
    name: 'Julie Home',
    text: 'Always satisfied with Emerald Clean services. Great attention to detail and excellent results.'
  },
  {
    name: 'Chuck OBrien',
    text: 'Esmeralda and her team have cleaned our home for years. Always thorough and respectful.'
  },
  {
    name: 'C C',
    text: 'Amazing service! My house has never looked better. Highly professional and detailed.'
  },
  {
    name: 'Nicole Wertz',
    text: 'We’ve used their service for over 10 years. Very reliable and trustworthy.'
  },
  {
    name: 'Karina KS',
    text: 'Wonderful service. Always punctual and extremely detailed. Highly recommend!'
  }
];


// ========================================
// HOME PAGE
// ========================================

const HomePage = () => {

  const benefits = [
    'Professional & Trusted Cleaners',
    'Satisfaction Guaranteed'
  ];

  const stats = [
    { number: '10+', label: 'Years of Experience' },
    { number: '100%', label: 'Service Guarantee' },
    { number: '100%', label: 'Satisfaction Rate' }
  ];

  return (
    <>

      {/* SEO */}
      <Helmet>
        <title>
          Emerald Clean - Creating Clarity, So You Can Create Your Best Life
        </title>

        <meta
          name="description"
          content="We help busy women enjoy a clean, peaceful, and healthy home without stress. Professional cleaning services with flexible scheduling."
        />
      </Helmet>


      {/* ================================== */}
      {/* HERO SECTION */}
      {/* ================================== */}

      <section className="relative w-full overflow-hidden bg-[#F8EDE3] lg:flex lg:aspect-[1600/533] lg:items-center">

        <HeroImage />

        {/* Mobile overlay */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#FBF3E4]/95 via-[#FBF3E4]/80 to-[#FBF3E4]/40 lg:hidden" />

        <div className="relative z-10 w-full px-6 py-10 lg:px-[10vw] lg:py-0">

          <div className="mx-auto max-w-md text-center lg:mx-0 lg:max-w-[32vw] lg:text-left">

            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="relative mx-auto w-4/5 max-w-[340px] lg:mx-0 lg:w-full lg:max-w-none"
            >

              <div className="absolute inset-0 -z-10 scale-125 bg-[radial-gradient(closest-side,rgba(251,243,228,0.95),rgba(251,243,228,0))] blur-md" />

              <img
                src={logo}
                alt="Emerald Clean"
                className="relative h-auto w-full drop-shadow-[0_2px_6px_rgba(168,124,36,0.35)]"
              />

            </motion.div>


            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="my-4 lg:my-[1vw] text-center font-playfair italic text-3xl lg:text-[2.3vw] text-[#A87C24]"
            >
              — Feel the Peace. —
            </motion.p>


            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="mb-6 lg:mb-[1.5vw] font-serif text-base sm:text-lg lg:text-[1.25vw] leading-relaxed text-[#2b2b20]"
            >
              Premium cleaning designed to restore harmony,
              <br className="hidden sm:block" />
              elevate your space, and bring more peace into your everyday life.
            </motion.p>


            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
            >

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-[#C9A24A] bg-[#14432A] px-10 py-3 lg:px-[3vw] lg:py-[0.6vw] font-playfair italic text-2xl lg:text-[1.5vw] text-[#FBF3E4] shadow-md hover:bg-[#1B5839] hover:shadow-lg transition-all duration-300"
              >
                Book Now
                <ArrowRight className="w-5 h-5" />
              </Link>

            </motion.div>

          </div>

        </div>

      </section>


      {/* GOLD DIVIDER */}
      <GoldDivider />


      {/* ================================== */}
      {/* INTRODUCTION SECTION */}
      {/* ================================== */}

      <section className="py-20 lg:py-24 bg-[#FBF1E4] relative z-10">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center space-y-8"
          >

            {/* Label */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#135E4B]/5 rounded-full text-[#135E4B] text-sm font-semibold">

              <Heart className="w-4 h-4 text-[#C9A24A]" />

              <span>Caring for Your Home</span>

            </div>


            {/* Title */}
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-[#135E4B]">

              Your Home Deserves the{' '}

              <span className="text-[#A87C24]">
                Best Care
              </span>

            </h2>


            {/* Description */}
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed font-serif">

              At Emerald Clean, we know your home is a reflection of your lifestyle.
              We go beyond cleaning, bringing clarity, order, and a sense of calm
              through every detail. Our work ensures your space feels fresh,
              elevated, and effortlessly maintained.

            </p>


            {/* Stats */}
            <motion.div
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.15
                  }
                }
              }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid sm:grid-cols-3 gap-8 pt-8"
            >

              {stats.map((stat, index) => (

                <motion.div
                  key={index}
                  variants={{
                    hidden: { opacity: 0, y: 25 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  transition={{ duration: 0.6 }}
                  className="text-center"
                >

                  <div className="font-playfair text-4xl sm:text-5xl font-bold text-[#135E4B] mb-2">
                    {stat.number}
                  </div>

                  <div className="text-gray-600 font-medium">
                    {stat.label}
                  </div>

                  <div className="w-10 h-[2px] bg-[#C9A24A] mx-auto mt-3" />

                </motion.div>

              ))}

            </motion.div>

          </motion.div>

        </div>

      </section>


      {/* GOLD DIVIDER */}
      <GoldDivider />


      {/* ================================== */}
      {/* PREMIUM REVIEWS */}
      {/* ================================== */}

      <section className="relative py-20 lg:py-24 bg-[#FBF1E4] overflow-hidden">

        {/* Decorative backgrounds */}
        <div className="absolute top-20 left-0 w-64 h-64 bg-[#C9A24A]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="absolute bottom-10 right-0 w-72 h-72 bg-[#135E4B]/5 rounded-full blur-3xl pointer-events-none" />


        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">

          {/* Reviews heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-14"
          >

            <span className="inline-flex items-center gap-2 text-[#A87C24] uppercase tracking-[0.2em] text-xs font-semibold mb-4">

              <Heart size={15} />

              Our Happy Clients

            </span>


            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl text-[#135E4B] mb-5">

              What Our Clients Say

            </h2>


            {/* Animated golden line */}
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 90 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-[2px] mx-auto bg-gradient-to-r from-transparent via-[#C9A24A] to-transparent"
            />


            {/* Stars */}
            <div className="flex justify-center gap-1 mt-6 text-[#C9A24A]">

              {[1, 2, 3, 4, 5].map((star) => (

                <Star
                  key={star}
                  size={19}
                  fill="currentColor"
                />

              ))}

            </div>


            <p className="text-gray-600 mt-4 font-serif italic text-base sm:text-lg">

              Real experiences from real homes

            </p>

          </motion.div>


          {/* Reviews Grid */}
          <motion.div
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.13
                }
              }
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >

            {REVIEWS.map((review, index) => (

              <motion.article
                key={index}

                variants={{
                  hidden: {
                    opacity: 0,
                    y: 35,
                    scale: 0.97
                  },

                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: {
                      duration: 0.65,
                      ease: 'easeOut'
                    }
                  }
                }}

                whileHover={{
                  y: -7,
                  transition: { duration: 0.3 }
                }}

                className="group relative flex flex-col min-h-[245px] p-7 sm:p-8 rounded-2xl bg-[#FFFCF6] border border-[#C9A24A]/25 shadow-[0_5px_25px_rgba(80,60,30,0.04)] hover:shadow-[0_12px_35px_rgba(168,124,36,0.12)] hover:border-[#C9A24A]/60 transition-all duration-500"
              >

                {/* Golden top detail */}
                <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-[#C9A24A] to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />


                {/* Quote */}
                <Quote
                  size={32}
                  className="absolute top-6 right-7 text-[#C9A24A]/20 group-hover:text-[#C9A24A]/40 transition-colors"
                  fill="currentColor"
                />


                {/* Stars */}
                <div className="flex gap-1 mb-6 text-[#C9A24A]">

                  {[1, 2, 3, 4, 5].map((star) => (

                    <Star
                      key={star}
                      size={16}
                      fill="currentColor"
                      strokeWidth={1.5}
                    />

                  ))}

                </div>


                {/* Review text */}
                <p className="relative z-10 flex-grow text-[#55554D] text-sm sm:text-[15px] leading-7 font-serif italic">

                  "{review.text}"

                </p>


                {/* Separator */}
                <div className="w-full h-px bg-gradient-to-r from-[#C9A24A]/40 to-transparent my-5" />


                {/* Client */}
                <div className="flex items-center gap-3">

                  <div className="w-10 h-10 shrink-0 rounded-full bg-[#135E4B] text-[#F5E8CB] flex items-center justify-center font-playfair text-lg border border-[#C9A24A]/60">

                    {review.name.charAt(0)}

                  </div>


                  <div>

                    <p className="text-[#135E4B] font-semibold text-sm">

                      {review.name}

                    </p>

                    <p className="text-[#A87C24] text-[10px] uppercase tracking-[0.15em] mt-1">

                      Valued Client

                    </p>

                  </div>


                  <div className="ml-auto">

                    <div className="w-7 h-7 rounded-full border border-[#C9A24A]/40 flex items-center justify-center">

                      <CheckCircle
                        size={15}
                        className="text-[#135E4B]"
                      />

                    </div>

                  </div>

                </div>

              </motion.article>

            ))}

          </motion.div>


          {/* Bottom message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center mt-14"
          >

            <p className="font-playfair italic text-[#A87C24] text-lg">

              Your home deserves care. Your peace deserves it too.

            </p>

          </motion.div>

        </div>

      </section>

    </>

  );

};

export default HomePage;
