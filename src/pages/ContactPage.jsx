
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Sparkles,
  MessageCircle,
} from 'lucide-react';
import ContactForm from '../components/ContactForm';

const contactInfo = [
  {
    icon: Phone,
    title: 'Phone',
    value: '+1 (916) 254-3662',
    link: 'tel:+19162543662',
  },
  {
    icon: Mail,
    title: 'Email',
    value: 'emeraldclean8@gmail.com',
    link: 'mailto:emeraldclean8@gmail.com',
  },
  {
    icon: MapPin,
    title: 'Service Area',
    value: 'CA, United States',
    link: null,
  },
];

const officeHours = [
  { day: 'Monday – Friday', hours: '8:30 AM – 5:00 PM' },
  { day: 'Saturday', hours: 'By appointment' },
  { day: 'Sunday', hours: 'Closed' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
    },
  },
};

const GoldDivider = () => (
  <div className="flex items-center justify-center gap-4 py-8">
    <div className="h-px w-16 bg-[#C9A24A]" />
    <Sparkles className="h-5 w-5 text-[#C9A24A]" />
    <div className="h-px w-16 bg-[#C9A24A]" />
  </div>
);

const ContactPage = () => {
  return (
    <>
      <Helmet>
        <title>Contact Us | Emerald Clean</title>
        <meta
          name="description"
          content="Get in touch with Emerald Clean. Contact us to schedule your home cleaning service."
        />
      </Helmet>

      <main className="overflow-hidden bg-[#FBF8F2]">

        {/* HERO */}
        <section className="relative bg-[#FBF1E4] px-6 pb-20 pt-32 md:pb-24 md:pt-40">
          <div className="absolute left-0 top-0 h-full w-full overflow-hidden">
            <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#C9A24A]/10 blur-3xl" />
            <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#135E4B]/10 blur-3xl" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="relative mx-auto max-w-4xl text-center"
          >
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C9A24A]/40 bg-white/50 px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#A87C24]">
              <Sparkles className="h-4 w-4" />
              We’re Here for You
            </span>

            <h1 className="font-serif text-5xl font-medium leading-tight text-[#14432A] md:text-7xl">
              Let's Make Your
              <span className="block italic text-[#A87C24]">
                Home Shine
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#625E55] md:text-lg">
              Have questions or ready to experience the Emerald Clean
              difference? We would love to hear from you. Reach out and
              let's create a cleaner, more peaceful space together.
            </p>
          </motion.div>
        </section>

        <GoldDivider />

        {/* CONTACT CONTENT */}
        <section className="px-6 pb-24">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-16">

            {/* CONTACT FORM */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-3xl border border-[#C9A24A]/20 bg-white p-7 shadow-[0_15px_50px_rgba(20,67,42,0.07)] md:p-10"
            >
              <div className="mb-8">
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A87C24]">
                  Get in Touch
                </span>

                <h2 className="mt-3 font-serif text-3xl text-[#14432A] md:text-4xl">
                  Send Us a Message
                </h2>

                <p className="mt-4 leading-7 text-[#777168]">
                  Tell us a little about what you need. Our team will
                  get back to you as soon as possible.
                </p>
              </div>

              <ContactForm />
            </motion.div>

            {/* CONTACT INFORMATION */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="flex flex-col gap-7"
            >
              {/* INFORMATION CARD */}
              <motion.div
                variants={itemVariants}
                className="rounded-3xl border border-[#C9A24A]/25 bg-[#FBF1E4] p-7 shadow-sm md:p-9"
              >
                <div className="mb-7">
                  <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A87C24]">
                    Contact Details
                  </span>

                  <h2 className="mt-3 font-serif text-3xl text-[#14432A]">
                    Contact Information
                  </h2>

                  <p className="mt-3 leading-7 text-[#777168]">
                    We're happy to answer your questions and help you
                    find the perfect cleaning service for your home.
                  </p>
                </div>

                <div className="space-y-5">
                  {contactInfo.map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <motion.div
                        key={item.title}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.6,
                          delay: index * 0.15,
                        }}
                        whileHover={{ x: 6 }}
                        className="flex items-center gap-4"
                      >
                        <motion.div
                          whileHover={{ rotate: 8, scale: 1.08 }}
                          transition={{ duration: 0.25 }}
                          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#135E4B] text-[#E8CB83] shadow-md"
                        >
                          <Icon className="h-5 w-5" />
                        </motion.div>

                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#A87C24]">
                            {item.title}
                          </p>

                          {item.link ? (
                            <a
                              href={item.link}
                              className="mt-1 inline-block text-base font-medium text-[#14432A] transition-colors hover:text-[#A87C24]"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p className="mt-1 text-base font-medium text-[#14432A]">
                              {item.value}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>

              {/* OFFICE HOURS CARD */}
              <motion.div
                variants={itemVariants} 
                className="relative overflow-hidden rounded-3xl  bg-[#1B5839] p-7 text-white shadow-[0_15px_45px_rgba(27,88,57,0.15)] md:p-9"
              >
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border border-[#C9A24A]/20" />
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full border border-[#C9A24A]/20" />

                <div className="relative">
                  <div className="mb-6 flex items-center gap-4">
                    <motion.div
                      animate={{ rotate: [0, 8, -8, 0] }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A24A]/50 bg-white/10 text-[#E8CB83]"
                    >
                      <Clock className="h-5 w-5" />
                    </motion.div>

                    <div>
                      <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E8CB83]">
                        Availability
                      </span>
                      <h3 className="mt-1 font-serif text-2xl">
                        Office Hours
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {officeHours.map((item, index) => (
                      <motion.div
                        key={item.day}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.5,
                          delay: index * 0.12,
                        }}
                        className="flex items-center justify-between gap-4 border-b border-white/15 pb-4 last:border-0 last:pb-0"
                      >
                        <span className="text-sm text-white/75">
                          {item.day}
                        </span>

                        <span className="text-right text-sm font-medium text-[#E8CB83]">
                          {item.hours}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-8 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <MessageCircle className="h-5 w-5 shrink-0 text-[#E8CB83]" />
                    <p className="text-sm leading-6 text-white/75">
                      We look forward to hearing from you and making
                      your home feel its best.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* CLOSING MESSAGE */}
              <motion.div
                variants={itemVariants}
                className="px-3 py-3 text-center"
              >
                <Sparkles className="mx-auto mb-3 h-6 w-6 text-[#C9A24A]" />

                <p className="font-serif text-xl italic leading-relaxed text-[#14432A]">
                  “A clean home is more than a space. It's a feeling
                  of peace, comfort, and balance.”
                </p>

                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#A87C24]">
                  The Emerald Clean Team
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
};

export default ContactPage;
