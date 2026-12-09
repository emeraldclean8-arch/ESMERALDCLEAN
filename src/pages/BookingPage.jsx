import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { CalendarCheck, ShieldCheck, Sparkles, ExternalLink, ArrowRight } from 'lucide-react';
import BookNowButton from '@/components/BookNowButton';

const BOOKING_URL =
  'https://book.housecallpro.com/book/Emerald-Clean/96b3661870914c468bc88ba701b3de56?v2=true';

const highlights = [
  { icon: CalendarCheck, text: 'Choose your day and time' },
  { icon: Sparkles, text: 'Pick the clean that fits your home' },
  { icon: ShieldCheck, text: 'Satisfaction guaranteed' }
];

const BookingPage = () => {
  return (
    <>
      <Helmet>
        <title>Book Online | Emerald Clean</title>
        <meta
          name="description"
          content="Book your Emerald Clean cleaning online in a few minutes. Choose your service, day and time."
        />
      </Helmet>

      <main className="min-h-screen bg-[#FBF1E4] text-[#51483F]">
        <section className="max-w-4xl mx-auto px-6 sm:px-8 pt-12 pb-8 lg:pt-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="flex items-center justify-center gap-4 mb-5">
              <span className="h-px w-10 sm:w-16 bg-[#C9A24A]" />
              <span className="text-[#135E4B] tracking-[0.22em] uppercase text-xs sm:text-sm font-semibold">
                Book Online
              </span>
              <span className="h-px w-10 sm:w-16 bg-[#C9A24A]" />
            </div>

            <h1 className="font-playfair text-3xl sm:text-4xl lg:text-5xl text-[#14432A] leading-tight">
              Reserve your <span className="italic">peace</span> of mind
            </h1>

            <p className="font-serif text-lg text-[#3f372f] max-w-xl mx-auto mt-5 leading-relaxed">
              Choose your service, pick a day and time, and we'll take care of the rest.
            </p>

            <ul className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
              {highlights.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex items-center gap-2 font-serif text-sm sm:text-base text-[#14432A]"
                >
                  <Icon className="w-5 h-5 text-[#C9A24A]" />
                  {text}
                </li>
              ))}
            </ul>
          </motion.div>
        </section>

        <section className="max-w-4xl mx-auto px-4 sm:px-8 pb-16 lg:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
            className="rounded-2xl border border-[#C9A24A]/40 bg-[#FFFCF6] px-6 py-14 sm:px-12 sm:py-20 text-center shadow-xl"
          >
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#C9A24A]/60 bg-[#FBF1E4]">
              <CalendarCheck className="h-7 w-7 text-[#14432A]" />
            </span>

            <h2 className="mt-6 font-playfair text-2xl sm:text-3xl text-[#14432A]">
              Ready when <span className="italic">you</span> are
            </h2>

            <p className="mx-auto mt-3 mb-9 max-w-md font-serif text-[#3f372f] leading-relaxed">
              It only takes a few minutes. Pick your service, choose a date, and
              we'll confirm everything for you.
            </p>

            <BookNowButton className="inline-flex items-center gap-3 rounded-full border border-[#C9A24A] bg-[#14432A] px-12 py-4 font-playfair italic text-2xl text-[#FBF1E4] shadow-lg transition-colors hover:bg-[#0f3320]">
              Book Online <ArrowRight className="w-6 h-6" />
            </BookNowButton>

            <p className="mt-8 font-serif text-sm text-[#51483F]">
              Prefer a full page?{' '}
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#14432A] underline underline-offset-4 decoration-[#C9A24A] hover:text-[#0f3320]"
              >
                Open the booking page in a new window
                <ExternalLink className="w-4 h-4" />
              </a>
            </p>
          </motion.div>
        </section>
      </main>
    </>
  );
};

export default BookingPage;