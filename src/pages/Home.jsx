// src/pages/Home.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import Marquee from "react-fast-marquee";
import { IoLogoWhatsapp, IoIosCall } from "react-icons/io";

const resolveComp = (Comp) => {
  if (!Comp) return () => null;
  if (typeof Comp === "function" || (typeof Comp === "object" && Comp.$$typeof)) {
    return Comp;
  }
  if (Comp.default && (typeof Comp.default === "function" || (typeof Comp.default === "object" && Comp.default.$$typeof))) {
    return Comp.default;
  }
  if (Comp.default?.default) {
    return Comp.default.default;
  }
  return Comp;
};

const SafeCountUp = resolveComp(CountUp);
const SafeMarquee = resolveComp(Marquee);
import {
  ArrowRight,
  ShieldCheck,
  Building2,
  Factory,
  Ship,
  Zap,
  Pill,
  Utensils,
  Waves,
  Car,
  Gauge,
  FileText,
  Users,
  TrendingUp,
  MapPin,
  Award,
  CheckCircle,
  Star,
} from "lucide-react";

// Components & Images
import Cards from "../components/home/Cards";

import hero from "../assets/logo/home-hero.jpeg";
import hero2 from "../assets/logo/home-hero2.jpeg";
import hero3 from "../assets/logo/home-hero3.jpeg";
import hero4 from "../assets/logo/home-hero4.jpeg";
import hero5 from "../assets/logo/home-hero5.jpeg";

// Third-party logos
import abslogo from "../assets/thridPart-logo/abs-logo.png";
import bureaulogo from "../assets/thridPart-logo/bureau-veritas.png";
import dnvlogo from "../assets/thridPart-logo/DNV-LOGO.png";
import irclasslogo from "../assets/thridPart-logo/irclass.png";
import lloydlogo from "../assets/thridPart-logo/lloyd.jpg";
import sgslogo from "../assets/thridPart-logo/sgs.png";
import tuvlogo from "../assets/thridPart-logo/tuv-logo.png";
import uhdelogo from "../assets/thridPart-logo/UHDE.png";

// Partners logos
import partner41 from "../assets/thridPart-logo/partner-44.jpg";
import partner45 from "../assets/thridPart-logo/partner-45.jpg";
import partner48 from "../assets/thridPart-logo/partner-48.jpg";
import partner49 from "../assets/thridPart-logo/partner-49.jpg";
import partner50 from "../assets/thridPart-logo/partner-50.jpg";
import partner51 from "../assets/thridPart-logo/partner-51.jpg";
import partner53 from "../assets/thridPart-logo/partner-53.jpg";
import partner55 from "../assets/thridPart-logo/partner-55.jpg";

// Industries images
import oil from "../assets/industriesImage/oil.png";
import cement from "../assets/industriesImage/cement.png";
import energy from "../assets/industriesImage/energy.png";
import food from "../assets/industriesImage/food.png";
import pharma from "../assets/industriesImage/pharma.png";
import power from "../assets/industriesImage/power.png";
import auto from "../assets/industriesImage/auto.png";
import marine from "../assets/industriesImage/marine.png";

const countryCodes = {
  UAE: "ae",
  "Saudi Arabia": "sa",
  Oman: "om",
  Argentina: "ar",
  Qatar: "qa",
  Kuwait: "kw",
  USA: "us",
  UK: "gb",
  Germany: "de",
  France: "fr",
  Italy: "it",
  Spain: "es",
  Netherlands: "nl",
  Belgium: "be",
  Poland: "pl",
  Norway: "no",
  Russia: "ru",
  Turkey: "tr",
  Iran: "ir",
  Japan: "jp",
  "South Korea": "kr",
  China: "cn",
  Singapore: "sg",
  Malaysia: "my",
  Thailand: "th",
  Vietnam: "vn",
  Indonesia: "id",
  Philippines: "ph",
  Australia: "au",
  Brazil: "br",
  Mexico: "mx",
  Chile: "cl",
  Colombia: "co",
  Venezuela: "ve",
  "South Africa": "za",
  Egypt: "eg",
  Nigeria: "ng",
  Morocco: "ma",
  Jordan: "jo",
  Kazakhstan: "kz",
  Greece: "gr",
  Czechia: "cz",
  Portugal: "pt",
  Ukraine: "ua",
  Canada: "ca",
  Taiwan: "tw",
  "Hong Kong": "hk",
  "Sri Lanka": "lk",
  Bangladesh: "bd",
  Myanmar: "mm",
};

const Home = () => {
  const heroImages = [hero, hero2, hero3, hero4, hero5];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const thirdPartyLogos = [
    { id: 1, name: "ABS", logo: abslogo },
    { id: 2, name: "Bureau Veritas", logo: bureaulogo },
    { id: 3, name: "DNV", logo: dnvlogo },
    { id: 4, name: "IR Class", logo: irclasslogo },
    { id: 5, name: "Lloyd's", logo: lloydlogo },
    { id: 6, name: "SGS", logo: sgslogo },
    { id: 7, name: "TUV", logo: tuvlogo },
    { id: 8, name: "UHDE", logo: uhdelogo },
  ];

  const partners = [
    partner41,
    partner45,
    partner48,
    partner49,
    partner50,
    partner51,
    partner53,
    partner55,
  ];

  const industries = [
    { name: "Oil & Gas", image: oil, icon: Factory },
    { name: "Power Plants", image: power, icon: Zap },
    { name: "Marine", image: marine, icon: Ship },
    { name: "Renewable", image: energy, icon: Waves },
    { name: "Pharmaceutical", image: pharma, icon: Pill },
    { name: "Food Processing", image: food, icon: Utensils },
    { name: "Cement", image: cement, icon: Building2 },
    { name: "Automobile", image: auto, icon: Car },
  ];

  const services = [
    {
      number: "01",
      title: "Advanced Precision Fabrication",
      description:
        "Utilizing high-precision CNC machining and modern forging lines to deliver components with ultra-tight dimensional tolerances.",
      icon: Gauge,
    },
    {
      number: "02",
      title: "Rigorous Quality Validation",
      description:
        "Comprehensive quality protocols including PMI testing, ultrasonic inspection, and hydrostatic checks for 100% field reliability.",
      icon: ShieldCheck,
    },
    {
      number: "03",
      title: "Metallurgical Technical Consulting",
      description:
        "Our metal alloy specialists provide data-driven guidance on selecting optimal grades for extreme pressure and corrosive environments.",
      icon: Users,
    },
    {
      number: "04",
      title: "Direct Integrated Value Chain",
      description:
        "Benefit from mill-certified supply and competitive manufacturer pricing with complete batch traceability and faster lead times.",
      icon: TrendingUp,
    },
  ];

  const domesticCities = [
    "Bengaluru", "Mumbai", "Chennai", "Hyderabad", "Kolkata", "Pune", "New Delhi", "Ahmedabad", "Jaipur", "Surat",
    "Salem", "Gandhinagar", "Bhiwandi", "Tiruppur", "Sivakasi", "Jamnagar", "Satara", "Rajahmundry", "Bhubaneswar", "Vijaywada",
    "Firozabad", "Bokaro", "Rajkot", "Bharuch", "Panna", "Raipur", "Cochin", "Ludhiana", "Panipat", "Durgapur",
    "Peenya", "Pimpri", "Channapatna", "Kharagpur", "Nashik", "Bareilly", "Varanasi", "Haldia", "Rourkela", "Patna",
    "Moradabad", "Indore", "Visakhapatnam", "Trivandrum", "Pithampur", "Dibrugarh", "Angul", "Gwalior", "Coimbatore", "Kannur",
    "Nagpur", "Vadodara", "Rudrapur", "Noida", "Agra", "Bhagalpur", "Jamshedpur", "Bhilai", "Lucknow", "Kanpur",
    "Thane", "Bhopal", "Navi Mumbai", "Vasai", "Bikaner", "Maharashtra",
  ];

  const testimonials = [
    {
      quote:
        "The high-grade stainless steel flanges from Sunlight Forge & Fitting have consistently exceeded our pressure specs. Their documentation and comprehensive MTC reports are always accurate and perfectly detailed.",
      author: "Vikram Khanna",
      role: "Global Process Solutions",
      initials: "VK",
    },
    {
      quote:
        "Dimensional precision and surface integrity of their forged fittings are exceptional. Even with large-scale bulk orders, Sunlight Forge & Fitting maintains an incredible level of manufacturing consistency.",
      author: "Amit Rao",
      role: "Industrial Flow Technologies",
      initials: "AR",
    },
    {
      quote:
        "They are our most trusted partner for specialized piping hardware. Their agility in supplying exotic alloy grades on short notice has saved our project delivery timelines on multiple critical occasions.",
      author: "Nitin Sharma",
      role: "Prime Engineering Resources",
      initials: "NS",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Sunlight Forge & Fitting Pvt. Ltd. | World-Class Industrial Metallurgy & Infrastructure</title>
        <meta
          name="description"
          content="ISO 9001:2015 certified manufacturer of high-yield steel pipes, forged fittings, and industrial alloy flanges for severe-pressure energy, refinery, marine, and power applications."
        />
      </Helmet>

      {/* HERO SECTION */}
      <section className="relative min-h-[92vh] w-full flex items-center justify-center overflow-hidden bg-[#080B10]">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImages[currentImageIndex]}
            alt="Steel Infrastructure"
            decoding="async"
            className="w-full h-full object-cover opacity-30 dark:opacity-35 scale-105 transition-transform duration-1000 ease-out"
          />
          <div className="absolute inset-0 hero-gradient-overlay" />
          <div className="absolute inset-0 hero-gradient-overlay-v" />
          <div className="absolute inset-0 steel-grid-bg opacity-30 pointer-events-none" />
        </div>

        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-[#D97706]/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-[#EA580C]/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-4xl space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 backdrop-blur-md shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-[#D97706] animate-ping" />
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#D97706] dark:text-[#F59E0B] font-sans">
                ISO 9001:2015 Certified Metallurgy Leadership
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase text-slate-900 dark:text-white font-heading leading-[1.05] tracking-tight"
            >
              Engineered For <br />
              <span className="text-[#D97706] dark:[text-shadow:0_0_50px_rgba(217,119,6,0.35)]">
                Extremes.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg md:text-xl text-slate-700 dark:text-slate-300 font-medium leading-relaxed max-w-2xl"
            >
              Our heavy-duty steel pipes, forged fittings, and precision flanges anchor high-pressure energy, refinery, processing, and marine frameworks across 50+ countries worldwide.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4 pt-4"
            >
              <Link
                to="/products"
                className="btn-primary text-white-force group relative inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-[#D97706] to-[#EA580C] text-white font-extrabold text-xs sm:text-sm uppercase tracking-widest transition-all duration-300 shadow-xl shadow-[#D97706]/25 hover:scale-105 border border-[#F59E0B]/40"
              >
                <span>Explore Products</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="btn-secondary inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-white dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 border border-slate-300 dark:border-white/20 text-slate-900 dark:text-white font-extrabold text-xs sm:text-sm uppercase tracking-widest transition-all duration-300 backdrop-blur-md hover:border-slate-400 dark:hover:border-white/40 shadow-sm"
              >
                <span>Request Quotation</span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 max-w-3xl"
            >
              {[
                { count: 50, suffix: "+", label: "Export Nations" },
                { count: 100, suffix: "+", label: "Domestic Hubs" },
                { count: 100, suffix: "%", label: "Quality Assurance" },
                { count: 12, suffix: "h", label: "Rapid Response" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="stat-card bg-white dark:bg-white/5 backdrop-blur-md border border-slate-200/90 dark:border-white/10 rounded-xl p-4 text-center hover:border-[#D97706]/50 transition-all duration-300 shadow-md shadow-slate-200/60 dark:shadow-none"
                >
                  <p className="text-2xl sm:text-3xl font-black text-[#D97706] dark:text-[#F59E0B] font-heading">
                    <SafeCountUp end={stat.count} duration={2.5} />
                    {stat.suffix}
                  </p>
                  <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mt-1 font-sans">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 z-10 flex gap-2">
          {heroImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentImageIndex(idx)}
              className={`h-1.5 transition-all duration-500 rounded-full ${
                currentImageIndex === idx ? "w-8 bg-[#D97706]" : "w-2 bg-slate-400/40 dark:bg-white/30"
              }`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* TICKER MARQUEE */}
      <section className="w-full bg-[#080B10] py-4 border-y border-white/10 overflow-hidden">
        <SafeMarquee speed={40} gradient={false}>
          {[...Array(6)].map((_, idx) => (
            <div key={idx} className="flex items-center gap-8 mx-6">
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.25em] text-slate-700 dark:text-slate-300 font-heading">
                ◆ FORGING STRUCTURAL ABSOLUTE INTEGRITY WORLDWIDE ◆
              </span>
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.25em] text-[#D97706] font-heading">
                ISO 9001:2015 CERTIFIED MANUFACTURING
              </span>
            </div>
          ))}
        </SafeMarquee>
      </section>

      {/* STRUCTURAL INTEGRITY */}
      <section className="w-full py-20 bg-[#0E121A] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#D97706] uppercase tracking-widest">
                <span className="w-8 h-0.5 bg-[#D97706]" />
                Operational Class: Heavy Metallurgy
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase text-slate-900 dark:text-white font-heading leading-tight">
                Forging Structural <br />
                <span className="text-[#D97706]">Absolute Integrity.</span>
              </h2>

              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                Sunlight Forge & Fitting constructs high-yield component architectures engineered exclusively for high-pressure, severe-temperature environments. We cross-verify metallurgical structures to guarantee systemic endurance across global distribution networks.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="bg-white dark:bg-[#151B26]/80 p-4 rounded-xl border border-slate-200 dark:border-white/10 text-center shadow-sm">
                  <p className="text-xl sm:text-2xl font-black text-[#D97706] dark:text-[#F59E0B] font-heading">100%</p>
                  <p className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mt-1">Ultrasonic Tested</p>
                </div>
                <div className="bg-white dark:bg-[#151B26]/80 p-4 rounded-xl border border-slate-200 dark:border-white/10 text-center shadow-sm">
                  <p className="text-xl sm:text-2xl font-black text-[#D97706] dark:text-[#F59E0B] font-heading">9001</p>
                  <p className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mt-1">ISO Certified</p>
                </div>
                <div className="bg-white dark:bg-[#151B26]/80 p-4 rounded-xl border border-slate-200 dark:border-white/10 text-center shadow-sm">
                  <p className="text-xl sm:text-2xl font-black text-[#D97706] dark:text-[#F59E0B] font-heading">Zero</p>
                  <p className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mt-1">Delamination Rate</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-slate-50 to-white dark:from-[#151B26] dark:to-[#080B10] p-8 sm:p-10 rounded-3xl border border-slate-200 dark:border-white/10 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-[#D97706]/15 rounded-full blur-3xl pointer-events-none" />

              <div className="space-y-6 relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D97706]/15 text-[#D97706] dark:text-[#F59E0B] text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck size={14} /> Quality Management System
                </div>

                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white uppercase font-heading">
                  ISO 9001:2015 Certificate Compliance
                </h3>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  Verifies our strict international compliance with high-integrity quality control, advanced manufacturing assessments, product reliability tracking, and raw material validation standards.
                </p>

                <div className="pt-2">
                  <Link
                    to="/certifications"
                    className="btn-primary text-white-force inline-flex items-center gap-3 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#D97706] to-[#EA580C] text-white text-xs font-extrabold uppercase tracking-widest transition-all duration-300 shadow-lg shadow-[#D97706]/20 border border-[#F59E0B]/30"
                  >
                    <FileText size={16} />
                    <span>View ISO Certification</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PRODUCT CARDS */}
      <Cards />

      {/* THIRD-PARTY INSPECTION AGENCIES MARQUEE */}
      <section className="w-full py-16 bg-[#080B10] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#D97706] uppercase tracking-widest mb-2">
            Quality Verification Framework
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-slate-900 dark:text-white font-heading">
            Approved Third-Party <span className="text-[#D97706]">Inspection Agencies</span>
          </h2>
        </div>

        <SafeMarquee speed={35} gradient={false} pauseOnHover={true}>
          {thirdPartyLogos.map((item) => (
            <div
              key={item.id}
              className="mx-4 p-4 w-40 sm:w-48 h-20 sm:h-24 bg-white dark:bg-white/5 backdrop-blur-md rounded-2xl border border-slate-200 dark:border-white/10 flex items-center justify-center hover:border-[#D97706] transition-all duration-300 group cursor-pointer shadow-sm"
            >
              <img
                src={item.logo}
                alt={item.name}
                loading="lazy"
                decoding="async"
                className="max-h-12 sm:max-h-14 w-auto object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300 transform group-hover:scale-105"
              />
            </div>
          ))}
        </SafeMarquee>
      </section>

      {/* PARTNERS MARQUEE */}
      <section className="w-full py-16 bg-[#0E121A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#EA580C] uppercase tracking-widest mb-2">
            Strategic Industrial Network
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-slate-900 dark:text-white font-heading">
            Our <span className="text-[#EA580C]">Partners</span>
          </h2>
        </div>

        <SafeMarquee speed={30} direction="right" gradient={false} pauseOnHover={true}>
          {partners.map((partner, idx) => (
            <div
              key={idx}
              className="mx-4 p-3 w-40 sm:w-48 h-20 bg-white dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/10 flex items-center justify-center hover:border-[#EA580C] transition-all duration-300 group cursor-pointer shadow-sm"
            >
              <img
                src={partner}
                alt={`Partner ${idx + 1}`}
                loading="lazy"
                decoding="async"
                className="max-h-12 w-auto object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </SafeMarquee>
      </section>

      {/* SERVICES */}
      <section className="w-full py-20 bg-[#080B10] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#D97706] uppercase tracking-widest mb-3">
              Engineering Services & Manufacturing Capabilities
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold uppercase text-slate-900 dark:text-white font-heading">
              Engineering <span className="text-[#D97706]">Excellence</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: true }}
                  className="bg-white dark:bg-[#151B26]/70 p-8 rounded-2xl border border-slate-200 dark:border-white/10 hover:border-[#D97706]/60 hover:shadow-xl transition-all duration-300 group shadow-md"
                >
                  <div className="flex items-start gap-5">
                    <div className="w-14 h-14 rounded-xl bg-[#D97706]/15 group-hover:bg-[#D97706] flex items-center justify-center text-[#D97706] dark:text-[#F59E0B] group-hover:text-white transition-all duration-300 flex-shrink-0">
                      <Icon size={26} />
                    </div>
                    <div>
                      <div className="text-xs font-extrabold text-[#D97706] uppercase tracking-widest mb-1">
                        Service Line {service.number}
                      </div>
                      <h3 className="text-lg font-extrabold text-slate-900 dark:text-white uppercase font-heading group-hover:text-[#D97706] dark:group-hover:text-[#F59E0B] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="w-full py-20 bg-[#0E121A] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#D97706] dark:text-[#F59E0B] uppercase tracking-widest mb-3">
              Mission Critical Sectors
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold uppercase text-slate-900 dark:text-white font-heading">
              Industries We <span className="text-[#D97706]">Anchor</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {industries.map((ind, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                className="group relative bg-white dark:bg-[#151B26]/70 rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 hover:border-[#D97706] transition-all duration-300 hover:-translate-y-2 cursor-pointer shadow-md"
              >
                <div className="w-full h-40 overflow-hidden bg-[#080B10]">
                  <img
                    src={ind.image}
                    alt={ind.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 opacity-85 group-hover:opacity-100"
                  />
                </div>
                <div className="p-4 bg-white dark:bg-[#080B10]/90 border-t border-slate-100 dark:border-white/5">
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase font-heading group-hover:text-[#D97706] dark:group-hover:text-[#F59E0B] transition-colors">
                    {ind.name}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DOMESTIC & EXPORT FOOTPRINT */}
      <section className="w-full py-20 bg-[#080B10] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#D97706] uppercase tracking-widest mb-3">
              National Infrastructure Supply Network
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold uppercase text-slate-900 dark:text-white font-heading">
              Strategic Domestic <span className="text-[#D97706]">Supply</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 max-w-6xl mx-auto">
            {domesticCities.map((city) => (
              <div
                key={city}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:border-[#D97706]/50 hover:bg-[#D97706]/10 transition-colors duration-200 cursor-pointer group shadow-sm"
              >
                <MapPin size={13} className="text-[#D97706] dark:group-hover:text-[#F59E0B] flex-shrink-0" />
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300 group-hover:text-[#D97706] dark:group-hover:text-white truncate">{city}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPORT NETWORK */}
      <section className="w-full py-20 bg-[#0E121A] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#EA580C] uppercase tracking-widest mb-3">
              Global Trade Authority
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-slate-900 dark:text-white font-heading">
              International <span className="text-[#EA580C]">Export Network</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 max-w-6xl mx-auto">
            {Object.keys(countryCodes).map((country) => (
              <div
                key={country}
                className="flex items-center gap-2.5 p-3 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:border-[#EA580C]/50 hover:bg-slate-50 dark:hover:bg-white/10 transition-colors duration-200 shadow-sm"
              >
                <span className={`fi fi-${countryCodes[country]} text-lg rounded-sm shadow-sm`} />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">{country}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="w-full py-20 bg-[#080B10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#D97706] uppercase tracking-widest mb-3">
              Market Trust & Field Testimonials
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold uppercase text-slate-900 dark:text-white font-heading">
              Industrial <span className="text-[#D97706]">Impact</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-[#151B26]/70 p-8 rounded-2xl border border-slate-200 dark:border-white/10 hover:border-[#D97706]/50 transition-colors duration-300 flex flex-col justify-between shadow-md"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#EA580C] mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className="fill-current" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 italic leading-relaxed">
                    "{t.quote}"
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-6 mt-6 border-t border-slate-100 dark:border-white/5">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#D97706] to-[#EA580C] flex items-center justify-center font-extrabold text-white text-xs shadow-md">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white uppercase">{t.author}</p>
                    <p className="text-[10px] text-[#D97706] dark:text-[#F59E0B] font-semibold">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENTERPRISE CTA */}
      <section className="w-full py-20 bg-gradient-to-br from-slate-100 via-white to-slate-100 dark:from-[#0E121A] dark:via-[#151B26] dark:to-[#080B10] border-t border-slate-200 dark:border-white/10 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D97706]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase text-slate-900 dark:text-white font-heading leading-tight">
            Ready to Build Your <br />
            <span className="text-[#D97706]">Industrial Infrastructure?</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium max-w-xl mx-auto">
            Connect with our team of metallurgical experts for certified components, technical support, and global supply chain solutions.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <Link
              to="/contact"
              className="btn-primary text-white-force inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#D97706] to-[#EA580C] text-white font-extrabold text-xs uppercase tracking-widest transition-transform hover:scale-105 shadow-xl shadow-[#D97706]/25 border border-[#F59E0B]/30"
            >
              <span>Request Quote Now</span>
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/products"
              className="btn-secondary inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-slate-300 dark:border-white/20 bg-white dark:bg-transparent text-slate-900 dark:text-white font-extrabold text-xs uppercase tracking-widest hover:bg-slate-100 dark:hover:bg-white/10 transition-colors backdrop-blur-md shadow-sm"
            >
              <span>Browse Catalog</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FLOATING ACTIONS */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        <a
          href="https://wa.me/919636901159"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform shadow-emerald-500/40 text-white-force"
          aria-label="WhatsApp"
        >
          <IoLogoWhatsapp size={24} className="text-white-force" />
        </a>
        <a
          href="tel:+919636901159"
          className="w-12 h-12 rounded-full bg-[#D97706] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform shadow-[#D97706]/40 text-white-force"
          aria-label="Call"
        >
          <IoIosCall size={24} className="text-white-force" />
        </a>
      </div>
    </>
  );
};

export default Home;

