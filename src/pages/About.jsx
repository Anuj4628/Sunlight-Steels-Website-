// src/pages/About.jsx
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, useInView } from "framer-motion";
import CountUp from "react-countup";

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
import {
  ArrowRight,
  ShieldCheck,
  Globe2,
  Clock3,
  CheckCircle,
  Building2,
  Factory,
  Ship,
  Zap,
  Pill,
  Utensils,
  Waves,
  Car,
  Award,
  Quote,
  Lightbulb,
  Users,
  Headphones,
} from "lucide-react";

import oil from "../assets/industriesImage/oil.png";
import cement from "../assets/industriesImage/cement.png";
import energy from "../assets/industriesImage/energy.png";
import food from "../assets/industriesImage/food.png";
import pharma from "../assets/industriesImage/pharma.png";
import power from "../assets/industriesImage/power.png";
import auto from "../assets/industriesImage/auto.png";
import marine from "../assets/industriesImage/marine.png";

import aboutHeroBg from "../assets/about/team.jpg";
import facilityImage from "../assets/about/facility.jpg";

const About = () => {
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

  const values = [
    {
      icon: ShieldCheck,
      title: "Quality First",
      description: "We adhere to the highest international quality standards, ensuring every product meets or exceeds strict metallurgical specifications.",
    },
    {
      icon: Users,
      title: "Customer Centric",
      description: "Our customers anchor everything we do. We build lasting B2B partnerships through absolute trust and field reliability.",
    },
    {
      icon: Lightbulb,
      title: "Metallurgical Innovation",
      description: "We continuously innovate our forging and machining processes to stay ahead of severe industrial pressure demands.",
    },
    {
      icon: Globe2,
      title: "Global Reach",
      description: "With an active presence across 50+ countries, we deliver world-class infrastructure solutions worldwide.",
    },
  ];

  const milestones = [
    { year: "1998", title: "Foundation", description: "Sunlight Forge & Fitting Pvt. Ltd. was established with a vision to provide premium quality industrial components." },
    { year: "2005", title: "ISO Certification", description: "Achieved ISO 9001 certification, marking our commitment to international quality management standards." },
    { year: "2010", title: "Global Export Expansion", description: "Expanded operations to serve heavy engineering clients across 30+ countries worldwide." },
    { year: "2015", title: "Advanced Manufacturing", description: "Invested in state-of-the-art CNC machining and automated high-pressure forging facilities." },
    { year: "2020", title: "Digital Quality Traceability", description: "Integrated digital material test reporting (MTC) and ultrasonic batch tracking." },
    { year: "2024", title: "Industry Leadership", description: "Serving 50+ nations with a multi-million dollar reputation for extreme-pressure steel components." },
  ];

  return (
    <>
      <Helmet>
        <title>About Us | Sunlight Forge & Fitting Pvt. Ltd. – Heavy Infrastructure Metallurgy</title>
        <meta
          name="description"
          content="Learn about Sunlight Forge & Fitting Pvt. Ltd., an ISO 9001:2015 certified manufacturer of high-yield steel flanges, forged pipe fittings, and industrial alloy components since 1998."
        />
      </Helmet>

      {/* HERO SECTION */}
      <section className="relative min-h-[65vh] flex items-center bg-[#080B10] overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-30 dark:opacity-40">
          <img src={aboutHeroBg} alt="Team & Facility" className="w-full h-full object-cover" />
          <div className="absolute inset-0 hero-gradient-overlay" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-[#D97706] dark:text-[#F59E0B] text-xs font-extrabold uppercase tracking-widest shadow-sm">
              <Award size={14} className="text-[#D97706]" />
              Metallurgical Excellence Since 1998
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase text-slate-900 dark:text-white font-heading leading-tight">
              Building Industrial <br />
              <span className="text-[#D97706]">Legacy & Resilience</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
              Sunlight Forge & Fitting Pvt. Ltd. is a premier ISO 9001:2015 certified manufacturer of high-yield stainless steel flanges, forged pipe fittings, and industrial infrastructure hardware engineered for extreme environment operations.
            </p>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="w-full py-20 bg-[#0E121A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#D97706] uppercase tracking-widest">
                <span className="w-8 h-0.5 bg-[#D97706]" />
                Our Story
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold uppercase text-slate-900 dark:text-white font-heading leading-tight">
                Forging Industrial <br />
                <span className="text-[#D97706]">Excellence Since 1998</span>
              </h2>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Sunlight Forge & Fitting Pvt. Ltd. has stood at the vanguard of heavy engineering metallurgy for over two decades. We specialize in precision manufacturing of stainless steel flanges, forged pipe fittings, and structural alloy hardware for zero-failure industrial installations.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="bg-white dark:bg-[#151B26] p-4 rounded-xl border border-slate-200 dark:border-white/10 text-center shadow-sm">
                  <p className="text-2xl font-black text-[#D97706] dark:text-[#F59E0B] font-heading">100%</p>
                  <p className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mt-1">Quality Assured</p>
                </div>
                <div className="bg-white dark:bg-[#151B26] p-4 rounded-xl border border-slate-200 dark:border-white/10 text-center shadow-sm">
                  <p className="text-2xl font-black text-[#D97706] dark:text-[#F59E0B] font-heading">50+</p>
                  <p className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mt-1">Global Markets</p>
                </div>
                <div className="bg-white dark:bg-[#151B26] p-4 rounded-xl border border-slate-200 dark:border-white/10 text-center shadow-sm">
                  <p className="text-2xl font-black text-[#D97706] dark:text-[#F59E0B] font-heading">25+</p>
                  <p className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mt-1">Years Track Record</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-2xl">
                <img src={facilityImage} alt="Manufacturing Facility" className="w-full h-[380px] object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white dark:bg-[#080B10] border border-slate-200 dark:border-white/10 p-5 rounded-2xl shadow-2xl max-w-xs">
                <div className="flex items-center gap-3">
                  <ShieldCheck size={28} className="text-[#D97706]" />
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white uppercase">ISO 9001:2015 Certified</p>
                    <p className="text-[10px] text-slate-600 dark:text-slate-400 mt-0.5">High-Integrity Forgings & Fittings</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LEADERSHIP DIRECTORS MESSAGES */}
      <section className="w-full py-20 bg-[#080B10] border-t border-slate-200 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Vision */}
          <div className="bg-white dark:bg-[#151B26]/60 p-8 sm:p-12 rounded-3xl border border-slate-200 dark:border-white/10 text-center relative overflow-hidden shadow-lg">
            <Quote size={40} className="text-[#D97706]/20 mx-auto mb-4" />
            <p className="text-lg sm:text-2xl font-semibold text-slate-800 dark:text-white italic max-w-4xl mx-auto leading-relaxed">
              "To emerge as a global leader in the manufacturing sector through excellence, precision, and continuous innovation. We are fully committed to manufacturing high-quality forge and fitting products that strengthen every customer's trust and set a new benchmark of reliability in the industry."
            </p>
            <div className="mt-6">
              <p className="text-sm font-extrabold text-[#D97706] dark:text-[#F59E0B] uppercase">Jayesh Bishnoi</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">Managing Director, Sunlight Forge & Fitting Pvt. Ltd.</p>
            </div>
          </div>

          {/* Mission */}
          <div className="bg-white dark:bg-[#151B26]/60 p-8 sm:p-12 rounded-3xl border border-slate-200 dark:border-white/10 text-center relative overflow-hidden shadow-lg">
            <Quote size={40} className="text-[#EA580C]/20 mx-auto mb-4" />
            <p className="text-lg sm:text-2xl font-semibold text-slate-800 dark:text-white italic max-w-4xl mx-auto leading-relaxed">
              "Our mission is to manufacture the highest standard of forge and fitting products through cutting-edge technology, superior craftsmanship, and rigorous quality standards. We are committed to delivering excellence in the industry through continuous innovation and by building strong, long-lasting relationships with our clients."
            </p>
            <div className="mt-6">
              <p className="text-sm font-extrabold text-[#EA580C] uppercase">Santosh Bishnoi</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">Director, Sunlight Forge & Fitting Pvt. Ltd.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="w-full py-20 bg-[#0E121A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#D97706] uppercase tracking-widest mb-3">
              Principles & Corporate Ethics
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold uppercase text-slate-900 dark:text-white font-heading">
              What Drives <span className="text-[#D97706]">Our Excellence</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={i} className="bg-white dark:bg-[#151B26]/60 p-8 rounded-2xl border border-slate-200 dark:border-white/10 hover:border-[#D97706]/60 transition-all flex items-start gap-4 shadow-md">
                  <div className="w-12 h-12 rounded-xl bg-[#D97706]/15 flex items-center justify-center text-[#D97706] dark:text-[#F59E0B] flex-shrink-0">
                    <Icon size={24} />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white uppercase font-heading">{v.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">{v.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="w-full py-20 bg-[#080B10] border-t border-slate-200 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#D97706] dark:text-[#F59E0B] uppercase tracking-widest mb-3">
              Key Historical Milestones
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold uppercase text-slate-900 dark:text-white font-heading">
              Our Journey of <span className="text-[#D97706]">Growth</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {milestones.map((m, idx) => (
              <div key={idx} className="bg-white dark:bg-[#151B26]/60 p-6 rounded-2xl border border-slate-200 dark:border-white/10 space-y-2 shadow-md">
                <span className="text-2xl font-black text-[#D97706] dark:text-[#F59E0B] font-heading">{m.year}</span>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white uppercase font-heading">{m.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{m.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full py-16 bg-gradient-to-r from-slate-100 via-white to-slate-100 dark:from-[#0E121A] dark:via-[#151B26] dark:to-[#080B10] border-t border-slate-200 dark:border-white/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black uppercase text-slate-900 dark:text-white font-heading">
            Partner with India's Premier Metallurgical Manufacturer
          </h2>
          <div className="mt-6 flex justify-center gap-4">
            <Link to="/contact" className="btn-primary text-white-force px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#D97706] to-[#EA580C] text-white font-extrabold text-xs uppercase tracking-widest hover:from-[#EA580C] hover:to-[#D97706] transition-all shadow-lg shadow-[#D97706]/25 border border-[#F59E0B]/30">
              Contact Us Today
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
