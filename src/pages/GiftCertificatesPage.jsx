
import React, { useState } from "react";
import { Helmet } from "react-helmet";
import { motion, AnimatePresence } from "framer-motion";
import {
  Gift,
  Heart,
  HelpCircle,
  X,
  Mail,
  User,
  Phone,
  Calendar,
  Check,
  Sparkles,
  Crown,
  Star,
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import emailjs from "@emailjs/browser";

/* =========================================
   GIFT CERTIFICATES
========================================= */

const GIFT_CERTIFICATES = [
  {
    id: "gift_100",
    name: "ESSENTIAL",
    price: 150,
    subtitle: "Clarity Boost",
    description:
      "A thoughtful introduction to the Emerald Clean experience. Perfect for refreshing a key area or contributing toward a full-service clean.",
    features: [
      "Ideal for kitchen or bathroom refresh",
      "Can be applied to any service",
      "Great as an add-on gift",
      "Personalized digital certificate included",
    ],
  },
  {
    id: "gift_250",
    name: "ELITE",
    price: 300,
    subtitle: "Signature Home Refresh",
    description:
      "A complete, elevated cleaning experience designed to restore balance and clarity to your home.",
    features: [
      "Covers standard cleaning for most homes (1–3 bedrooms)",
      "Perfect for busy professionals or new beginnings",
      "Priority scheduling available",
      "A meaningful and practical gift",
    ],
  },
  {
    id: "gift_500",
    name: "EMERALD",
    price: 500,
    subtitle: "Ultimate Clarity Experience",
    description:
      "Our most luxurious offering. A deep, intentional transformation that brings peace, order, and renewed energy into the home.",
    features: [
      "Deep, detail-focused cleaning",
      "Intentional organization",
      "Full-home reset experience",
      "Priority scheduling",
    ],
    closingText:
      "A space that feels lighter, calmer, and fully supportive.",
  },
];

/* =========================================
   FAQS
========================================= */

const FAQS = [
  {
    question: "How are gift certificates delivered?",
    answer:
      "Gift certificates are delivered digitally via email. You can choose to have it sent to yourself to print, or directly to the recipient with a scheduled date.",
  },
  {
    question: "Do gift certificates expire?",
    answer:
      "No, our gift certificates never expire. They can be used at any time for any of our services.",
  },
  {
    question: "Can they be used for recurring services?",
    answer:
      "Absolutely! The value can be applied to one-time cleans, recurring maintenance, or any special add-on services.",
  },
  {
    question: "Is the amount refundable?",
    answer:
      "Gift certificates are non-refundable but are fully transferable to another person if needed.",
  },
];

/* =========================================
   GIFT CARD COMPONENT
========================================= */

const GiftCard = ({ certificate, onPurchase, index }) => {
  const isElite = certificate.id === "gift_250";
  const isEmerald = certificate.id === "gift_500";

  return (
       <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay: index * 0.12 }}
      whileHover={{ y: -9 }}
      className={`relative h-full rounded-[1.7rem] overflow-hidden transition-all duration-500 ${
        isElite
          ? "bg-gradient-to-br from-[#174D3B] via-[#103D30] to-[#092C22] border border-[#C9A24A]/80 shadow-[0_15px_45px_rgba(19,94,75,0.22)] hover:shadow-[0_20px_55px_rgba(201,162,74,0.24)]"
          : isEmerald
          ? "bg-[#FBF1E4] border border-[#C9A24A]/50 shadow-lg hover:shadow-2xl"
          : "bg-white border border-[#E8DDCB] shadow-lg hover:shadow-2xl"
      }`}
    >
      {/* ELITE decorative glow */}
      {isElite && (
        <>
          <div className="absolute -top-24 -right-20 w-64 h-64 bg-[#C9A24A]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-20 w-64 h-64 bg-[#4CB572]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#E5C77F] to-transparent" />
        </>
      )}

      {/* Premium label */}
      {isElite && (
        <div className="relative z-10 flex justify-center pt-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D9B66F]/50 bg-[#D9B66F]/10 px-4 py-2">
            <Crown className="w-3.5 h-3.5 text-[#E5C77F]" />
            <span className="text-[10px] tracking-[0.2em] font-semibold text-[#E5C77F] uppercase">
              Premium Experience
            </span>
          </div>
        </div>
      )}

      <div className={`relative z-10 p-7 sm:p-8 ${isElite ? "pt-6" : "pt-9"}`}>
        {/* Certificate name */}
        <div className="text-center mb-7">
          <div className="flex justify-center mb-4">
            {isElite ? (
              <div className="w-12 h-12 rounded-full border border-[#D9B66F]/50 bg-[#D9B66F]/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#E5C77F]" />
              </div>
            ) : (
              <div className="w-12 h-12 rounded-full bg-[#135E4B]/10 flex items-center justify-center">
                {isEmerald ? (
                  <Star className="w-5 h-5 text-[#A87C24]" />
                ) : (
                  <Gift className="w-5 h-5 text-[#135E4B]" />
                )}
              </div>
            )}
          </div>

          {isElite ? (
            <motion.h2
              animate={{ backgroundPosition: ["0% center", "200% center"] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}
              className="font-playfair text-3xl sm:text-4xl font-bold tracking-[0.16em] bg-gradient-to-r from-[#A87C24] via-[#FFF0B8] to-[#D9B66F] bg-[length:200%_auto] bg-clip-text text-transparent"
              style={{ WebkitBackgroundClip: "text" }}
            >
              ELITE
            </motion.h2>
          ) : (
            <h2
              className={`font-playfair text-3xl sm:text-4xl font-bold tracking-[0.12em] ${
                isEmerald ? "text-[#135E4B]" : "text-[#14432A]"
              }`}
            >
              {certificate.name}
            </h2>
          )}

          <p
            className={`mt-3 text-sm tracking-wide ${
              isElite
                ? "text-[#E5D8B8]"
                : "text-[#8B8174]"
            }`}
          >
            {certificate.subtitle}
          </p>

          <div
            className={`w-14 h-px mx-auto mt-5 ${
              isElite ? "bg-[#C9A24A]" : "bg-[#C9A24A]/70"
            }`}
          />
        </div>

        {/* Price */}
        <div className="text-center mb-7">
          <span
            className={`font-playfair text-5xl sm:text-6xl font-semibold ${
              isElite ? "text-[#F8E9C5]" : "text-[#135E4B]"
            }`}
          >
            ${certificate.price}
          </span>
          <p
            className={`text-xs uppercase tracking-[0.2em] mt-2 ${
              isElite ? "text-[#D9B66F]" : "text-[#9B8D7B]"
            }`}
          >
            Gift Certificate
          </p>
        </div>

        {/* Description */}
        <p
          className={`text-sm leading-7 text-center mb-8 min-h-[84px] ${
            isElite ? "text-white/75" : "text-[#71685D]"
          }`}
        >
          {certificate.description}
        </p>

        {/* Features */}
        <div
          className={`border-t pt-7 ${
            isElite ? "border-[#D9B66F]/25" : "border-[#D9CBB7]"
          }`}
        >
          <p
            className={`text-[10px] uppercase tracking-[0.2em] font-semibold mb-5 ${
              isElite ? "text-[#E5C77F]" : "text-[#A87C24]"
            }`}
          >
            What's included
          </p>

          <ul className="space-y-4">
            {certificate.features.map((feature, i) => (
              <li key={i} className="flex items-start gap-3">
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                    isElite
                      ? "bg-[#D9B66F]/15"
                      : "bg-[#135E4B]/10"
                  }`}
                >
                  <Check
                    className={`w-3 h-3 ${
                      isElite ? "text-[#E5C77F]" : "text-[#135E4B]"
                    }`}
                  />
                </div>

                <span
                  className={`text-sm leading-6 ${
                    isElite ? "text-white/85" : "text-[#62594F]"
                  }`}
                >
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Closing text for Emerald */}
        {certificate.closingText && (
          <p className="font-playfair italic text-center text-[#A87C24] text-sm mt-7 leading-6">
            {certificate.closingText}
          </p>
        )}

        {/* Button */}
        <button
          type="button"
          onClick={() => onPurchase(certificate)}
          className={`w-full mt-9 py-4 px-5 rounded-full text-xs font-semibold tracking-[0.17em] uppercase transition-all duration-300 ${
            isElite
              ? "bg-gradient-to-r from-[#C9A24A] via-[#E5C77F] to-[#C9A24A] text-[#173D2F] shadow-lg shadow-black/10 hover:brightness-110 hover:shadow-[0_0_25px_rgba(201,162,74,0.3)]"
              : "bg-[#135E4B] text-white hover:bg-[#0D4032] hover:shadow-lg"
          }`}
        >
          {isElite ? "Choose Premium Experience" : "Choose This Gift"}
        </button>
      </div>

      {/* Bottom decoration */}
      {isElite && (
        <div className="relative z-10 flex justify-center items-center gap-3 pb-5">
          <div className="w-8 h-px bg-[#C9A24A]/50" />
          <Sparkles className="w-3 h-3 text-[#D9B66F]" />
          <div className="w-8 h-px bg-[#C9A24A]/50" />
        </div>
      )}
    </motion.div>
  );
};

/* =========================================
   PURCHASE MODAL
========================================= */

const PurchaseModal = ({ isOpen, onClose, certificate }) => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const getInitialFormData = () => ({
    senderName: "",
    senderEmail: "",
    recipientName: "",
    recipientEmail: "",
    phone: "",
    message: "",
    deliveryDate: new Date().toISOString().split("T")[0],
  });

  const [formData, setFormData] = useState(getInitialFormData);

  if (!isOpen || !certificate) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleClose = () => {
    if (!loading) {
      onClose();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      await emailjs.send(
        "service_fuoj9tb",
        "template_wedfza1",
        {
          senderName: formData.senderName,
          senderEmail: formData.senderEmail,
          recipientName: formData.recipientName,
          recipientEmail: formData.recipientEmail,
          phone: formData.phone,
          message: formData.message,
          deliveryDate: formData.deliveryDate,
          certificate: certificate.name,
          amount: certificate.price,
        },
        "WRPnGAHXfv7x8sALy"
      );

      toast({
        title: "¡Solicitud enviada! 🎉",
        description:
          "Hemos recibido tu solicitud. Te contactaremos para completar el pago.",
      });

      setFormData(getInitialFormData());
      onClose();
    } catch (error) {
      console.error("EmailJS error:", error);

      toast({
        title: "Error al enviar",
        description:
          "No se pudo enviar tu solicitud. Por favor, inténtalo de nuevo.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={handleClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[92vh] overflow-hidden flex flex-col"
      >
        {/* Modal header */}
        <div className="relative bg-gradient-to-r from-[#4C7660] to-[#135E4B] px-6 sm:px-8 py-6 text-white shrink-0">
          <div className="absolute right-0 top-0 w-40 h-40 rounded-full bg-white/5 blur-2xl" />

          <div className="relative flex justify-between items-center gap-4">
            <div>
              <div className="flex items-center gap-2 text-[#D9B66F] text-xs uppercase tracking-[0.2em] mb-2">
                <Gift className="w-4 h-4" />
                Gift Certificate
              </div>

              <h3 className="font-playfair text-2xl sm:text-3xl font-semibold">
                Your Perfect Gift
              </h3>

              <p className="text-white/75 text-sm mt-1">
                {certificate.name} · ${certificate.price}
              </p>
            </div>

            <button
              type="button"
              onClick={handleClose}
              disabled={loading}
              aria-label="Close modal"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors disabled:opacity-50"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal content */}
        <div className="overflow-y-auto p-6 sm:p-8">
          <div className="mb-7">
            <h4 className="font-playfair text-xl text-[#14432A] mb-2">
              Personalize your gift
            </h4>
            <p className="text-sm text-[#81776C] leading-6">
              Complete the details below and we'll get in touch to arrange
              your gift certificate.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Sender details */}
            <div>
              <h5 className="text-xs uppercase tracking-[0.16em] text-[#A87C24] font-semibold mb-4">
                Your details
              </h5>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#514A42] mb-2">
                    Your name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3.5 w-4 h-4 text-[#A89C8D]" />
                    <input
                      required
                      type="text"
                      name="senderName"
                      value={formData.senderName}
                      onChange={handleInputChange}
                      placeholder="Your name"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#E5DDD1] bg-[#FDFBF8] text-sm focus:outline-none focus:ring-2 focus:ring-[#135E4B]/30 focus:border-[#135E4B] transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#514A42] mb-2">
                    Your email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3.5 w-4 h-4 text-[#A89C8D]" />
                    <input
                      required
                      type="email"
                      name="senderEmail"
                      value={formData.senderEmail}
                      onChange={handleInputChange}
                      placeholder="your@email.com"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#E5DDD1] bg-[#FDFBF8] text-sm focus:outline-none focus:ring-2 focus:ring-[#135E4B]/30 focus:border-[#135E4B] transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-[#514A42] mb-2">
                  Phone number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3.5 w-4 h-4 text-[#A89C8D]" />
                  <input
                    required
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 123-4567"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#E5DDD1] bg-[#FDFBF8] text-sm focus:outline-none focus:ring-2 focus:ring-[#135E4B]/30 focus:border-[#135E4B] transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="h-px bg-[#EAE2D7]" />

            {/* Recipient details */}
            <div>
              <h5 className="text-xs uppercase tracking-[0.16em] text-[#A87C24] font-semibold mb-4">
                Recipient details
              </h5>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#514A42] mb-2">
                    Recipient's name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3.5 w-4 h-4 text-[#A89C8D]" />
                    <input
                      required
                      type="text"
                      name="recipientName"
                      value={formData.recipientName}
                      onChange={handleInputChange}
                      placeholder="Recipient's name"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#E5DDD1] bg-[#FDFBF8] text-sm focus:outline-none focus:ring-2 focus:ring-[#135E4B]/30 focus:border-[#135E4B] transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#514A42] mb-2">
                    Recipient's email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3.5 w-4 h-4 text-[#A89C8D]" />
                    <input
                      required
                      type="email"
                      name="recipientEmail"
                      value={formData.recipientEmail}
                      onChange={handleInputChange}
                      placeholder="recipient@email.com"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#E5DDD1] bg-[#FDFBF8] text-sm focus:outline-none focus:ring-2 focus:ring-[#135E4B]/30 focus:border-[#135E4B] transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-[#514A42] mb-2">
                    <Calendar className="w-4 h-4 text-[#A87C24]" />
                    Preferred delivery date
                  </label>
                  <input
                    type="date"
                    name="deliveryDate"
                    value={formData.deliveryDate}
                    min={new Date().toISOString().split("T")[0]}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border border-[#E5DDD1] bg-[#FDFBF8] text-sm focus:outline-none focus:ring-2 focus:ring-[#135E4B]/30 focus:border-[#135E4B] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#514A42] mb-2">
                    Personal message (optional)
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="Write a personal note..."
                    className="w-full px-4 py-3 rounded-xl border border-[#E5DDD1] bg-[#FDFBF8] text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#135E4B]/30 focus:border-[#135E4B] transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Order summary */}
            <div className="rounded-2xl bg-[#F8F5EF] border border-[#E8DDCB] p-5 space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-[#756B60]">Gift Certificate</span>
                <span className="font-semibold text-[#14432A]">
                  {certificate.name}
                </span>
              </div>

              <div className="flex justify-between items-center text-sm">
                <span className="text-[#756B60]">Amount</span>
                <span className="font-semibold text-[#14432A]">
                  ${certificate.price}.00
                </span>
              </div>

              <div className="h-px bg-[#DDD1C0]" />

              <div className="flex justify-between items-center">
                <span className="font-semibold text-[#14432A]">Total</span>
                <span className="font-playfair text-2xl font-bold text-[#135E4B]">
                  ${certificate.price}.00
                </span>
              </div>
            </div>

            <p className="text-xs text-[#8B8174] leading-5">
              This form submits a gift certificate request. Our team will
              contact you to arrange payment and delivery.
            </p>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 py-4 rounded-full bg-[#135E4B] hover:bg-[#0D4032] text-white text-xs font-semibold tracking-[0.16em] uppercase transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending request...
                </>
              ) : (
                <>
                  <Gift className="w-4 h-4" />
                  Send Gift Certificate Request
                </>
              )}
            </button>
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* =========================================
   MAIN PAGE
========================================= */

const GiftCertificatesPage = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  return (
    <>
      <Helmet>
        <title>Gift Certificates - Emerald Clean</title>
        <meta
          name="description"
          content="Give the gift of a clean home. Discover Emerald Clean gift certificates and give someone the gift of time and peace."
        />
      </Helmet>

      <main className="bg-[#FBF8F2] min-h-screen">
        {/* =================================
            HERO
        ================================= */}

        <section className="relative bg-[#135E4B] py-28 sm:py-36 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img
              src="https://images.unsplash.com/photo-1612375411084-503fa501baed?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
              alt="Beautiful clean home"
              className="w-full h-full object-cover mix-blend-overlay"
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-b from-[#4C7660]/90 via-[#135E4B]/20 to-[#135E4B]/95" />

          {/* Decorative circles */}
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full border border-[#D9B66F]/20" />
          <div className="absolute -bottom-48 -left-20 w-96 h-96 rounded-full border border-[#D9B66F]/20" />

          <div className="relative z-10 max-w-5xl mx-auto px-5 text-center text-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-white/10 backdrop-blur-sm rounded-full text-[#E5C77F] text-xs font-semibold tracking-[0.2em] uppercase mb-8 border border-[#D9B66F]/30">
                <Gift className="w-4 h-4" />
                The Perfect Gift
              </div>

              <h1 className="font-playfair text-4xl sm:text-5xl lg:text-7xl font-semibold leading-tight mb-7">
                Give the Gift of
                <br />
                <span className="italic font-normal text-[#E5C77F]">
                  Time & Peace
                </span>
              </h1>

              <div className="flex justify-center items-center gap-4 mb-7">
                <div className="w-14 h-px bg-[#C9A24A]" />
                <Sparkles className="w-4 h-4 text-[#E5C77F]" />
                <div className="w-14 h-px bg-[#C9A24A]" />
              </div>

              <p className="text-base sm:text-lg text-white/85 max-w-2xl mx-auto leading-8 font-light">
                There's no better present than coming home to a spotless
                sanctuary. Perfect for new parents, busy professionals, or
                anyone who deserves a break.
              </p>
            </motion.div>
          </div>
        </section>

        {/* =================================
            GIFT CERTIFICATES
        ================================= */}

        <section
          id="gift-options"
          className="relative py-20 sm:py-28 bg-[#FBF8F2]"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-2xl mx-auto mb-14"
            >
              <span className="text-[#A87C24] text-xs uppercase tracking-[0.25em] font-semibold">
                Thoughtful Giving
              </span>

              <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl text-[#14432A] mt-4 mb-5">
                Choose Your Gift Experience
              </h2>

              <div className="w-20 h-px bg-[#C9A24A] mx-auto mb-6" />

              <p className="text-[#756B60] leading-7">
                A little more time, a little more peace, and a home that feels
                wonderful. Find the perfect experience for someone special.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
              {GIFT_CERTIFICATES.map((certificate, index) => (
                <GiftCard
                  key={certificate.id}
                  certificate={certificate}
                  index={index}
                  onPurchase={setSelectedCertificate}
                />
              ))}
            </div>
          </div>
        </section>

        {/* =================================
            HOW IT WORKS / FAQ
        ================================= */}

        <section className="py-20 sm:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
              {/* Image side */}
              <motion.div
                initial={{ opacity: 0, x: -35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="relative rounded-[2rem] overflow-hidden shadow-2xl h-[450px] sm:h-[550px]"
              >
                <img
                  src="https://images.unsplash.com/photo-1697024595411-5d74ff8b0af6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                  alt="Beautiful peaceful home"
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#092C22]/90 via-[#092C22]/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-10">
                  <Heart className="w-10 h-10 text-[#E5C77F] mb-5" />

                  <h3 className="font-playfair text-3xl sm:text-4xl text-white mb-4">
                    More Than Just Cleaning
                  </h3>

                  <div className="w-16 h-px bg-[#C9A24A] mb-5" />

                  <p className="text-white/85 leading-7 text-sm sm:text-base">
                    You're not just giving a clean house. You're giving
                    weekends back, stress-free evenings, and the joy of a
                    peaceful home.
                  </p>
                </div>
              </motion.div>

              {/* FAQ side */}
              <motion.div
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <div className="mb-10">
                  <span className="text-[#A87C24] text-xs uppercase tracking-[0.25em] font-semibold">
                    Helpful Information
                  </span>

                  <h2 className="font-playfair text-3xl sm:text-4xl text-[#14432A] mt-4 mb-5">
                    Frequently Asked Questions
                  </h2>

                  <div className="w-20 h-px bg-[#C9A24A] mb-5" />

                  <p className="text-[#756B60] leading-7">
                    Everything you need to know about our gift certificates.
                  </p>
                </div>

                <div className="space-y-4">
                  {FAQS.map((faq, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08 }}
                      className="bg-[#FBF8F2] rounded-2xl p-6 border border-[#EAE2D7] hover:border-[#C9A24A]/50 transition-colors duration-300"
                    >
                      <h4 className="flex items-start gap-3 text-base font-semibold text-[#14432A] mb-3">
                        <HelpCircle className="w-5 h-5 text-[#A87C24] shrink-0 mt-0.5" />
                        {faq.question}
                      </h4>

                      <p className="text-sm text-[#756B60] ml-8 leading-7">
                        {faq.answer}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* =================================
            FINAL CTA
        ================================= */}

        <section className="relative overflow-hidden bg-[#14432A] py-20 sm:py-24">
          <div className="absolute -top-32 -right-20 w-80 h-80 rounded-full border border-[#C9A24A]/20" />
          <div className="absolute -bottom-40 -left-20 w-96 h-96 rounded-full border border-[#C9A24A]/20" />

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10 max-w-3xl mx-auto px-5 text-center"
          >
            <Sparkles className="w-7 h-7 text-[#E5C77F] mx-auto mb-6" />

            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl text-white mb-6">
              Give Someone the Gift of
              <span className="block italic text-[#E5C77F] mt-2">
                a Peaceful Home
              </span>
            </h2>

            <p className="text-white/75 leading-7 mb-9 max-w-xl mx-auto">
              Make someone's day a little lighter. Choose a gift certificate
              and let us take care of the details.
            </p>

            <a
              href="#gift-options"
              className="inline-flex items-center gap-3 bg-[#D9B66F] hover:bg-[#E5C77F] text-[#14432A] px-9 py-4 rounded-full text-xs font-bold tracking-[0.16em] uppercase transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              <Gift className="w-4 h-4" />
              Explore Gift Certificates
            </a>
          </motion.div>
        </section>
      </main>

      {/* =================================
          PURCHASE MODAL
      ================================= */}

      <AnimatePresence>
        {selectedCertificate && (
          <PurchaseModal
            key={selectedCertificate.id}
            isOpen={!!selectedCertificate}
            onClose={() => setSelectedCertificate(null)}
            certificate={selectedCertificate}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default GiftCertificatesPage;
