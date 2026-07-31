// src/components/home/Cards.jsx
import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Layers, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

import buttweld from "../../assets/productsImage/buttweld.jpg";
import coils from "../../assets/productsImage/coils.jpg";
import flanges from "../../assets/productsImage/flanges.jpg";
import pipes from "../../assets/productsImage/pipes.jpg";
import roundBars from "../../assets/productsImage/round-bars.jpg";
import sheets from "../../assets/productsImage/sheets.jpg";
import strips from "../../assets/productsImage/strips.jpg";
import fas from "../../assets/productsImage/fastener.jpg";

const Cards = () => {
  const cardData = [
    {
      id: 1,
      title: "PIPES & TUBES",
      image: pipes,
      description: "Seamless & welded high-pressure pipes and tubes in duplex, stainless & nickel alloy grades.",
      link: "/products/pipes-tubes",
      tag: "ASTM / ASME Specs",
    },
    {
      id: 2,
      title: "SHEETS & PLATES",
      image: sheets,
      description: "Heavy-duty mill-certified stainless steel sheets, coils, and corrosion-resistant plates.",
      link: "/products/sheets-plates",
      tag: "High Yield Strength",
    },
    {
      id: 3,
      title: "FLANGES & FITTINGS",
      image: flanges,
      description: "Precision-engineered slip-on, weld-neck & blind flanges rated for high-integrity piping systems.",
      link: "/products/flanges",
      tag: "Pressure Class 150-2500",
    },
    {
      id: 4,
      title: "RODS & BARS",
      image: roundBars,
      description: "Ultra-precise cold drawn round bars, hex rods, and billets with micron-level tolerances.",
      link: "/products/round-bars",
      tag: "Precision Machined",
    },
    {
      id: 5,
      title: "COILS",
      image: coils,
      description: "High-grade rolled coils designed for continuous industrial processing and cold forming.",
      link: "/products/sheets-plates",
      tag: "Cold Rolled / Hot Rolled",
    },
    {
      id: 6,
      title: "STRIPS",
      image: strips,
      description: "Specialized precision steel strips engineered for heat exchangers and automotive assemblies.",
      link: "/products/cladded-plates",
      tag: "Slit & Annealed",
    },
    {
      id: 7,
      title: "BUTTWELD FITTINGS",
      image: buttweld,
      description: "Seamless elbows, tees, reducers, and caps tested for 100% hydrostatic reliability.",
      link: "/products/buttweld-fittings",
      tag: "NACE Compliant",
    },
    {
      id: 8,
      title: "FASTENERS",
      image: fas,
      description: "Corrosion-resistant stainless, duplex, and super-alloy heavy hex bolts, studs, and nuts.",
      link: "/products/fasteners",
      tag: "High Tensile Fastening",
    },
  ];

  const containerVariant = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="w-full py-20 bg-[#080B10] relative overflow-hidden font-sans border-y border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 pointer-events-none steel-grid-bg opacity-20" />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#D97706]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-[#D97706] dark:text-[#F59E0B] text-xs font-extrabold uppercase tracking-widest mb-4 shadow-sm">
            <Layers size={14} className="text-[#D97706]" />
            Product Manifest & Metallurgy Classifications
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase text-slate-900 dark:text-white font-heading tracking-tight">
            Certified Industrial <span className="text-[#D97706]">Products</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
            Engineered to international ASTM, ASME, DIN, and ISO standards for mission-critical infrastructure across 50+ countries.
          </p>
        </div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {cardData.map((card) => (
            <motion.div key={card.id} variants={itemVariant} className="h-full">
              <Link
                to={card.link}
                className="group relative flex flex-col h-full industrial-card rounded-2xl overflow-hidden hover:border-[#D97706]/60 hover:shadow-[0_15px_40px_-10px_rgba(217,119,6,0.3)] transition-all duration-400 hover:-translate-y-2"
              >
                {/* Metallic Top Border Highlight */}
                <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#D97706] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Image Container */}
                <div className="relative w-full h-48 overflow-hidden bg-[#080B10]">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out opacity-90 group-hover:opacity-100"
                  />
                  {/* Subtle gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-90" />

                  {/* Spec Badge */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/90 dark:bg-[#080B10]/85 backdrop-blur-md border border-slate-200 dark:border-white/10 text-[10px] font-bold text-[#D97706] dark:text-[#F59E0B] uppercase tracking-wider shadow-sm">
                    {card.tag}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="text-lg font-black text-slate-900 dark:text-white uppercase font-heading group-hover:text-[#D97706] dark:group-hover:text-[#F59E0B] transition-colors duration-300">
                      {card.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mt-2.5 font-medium line-clamp-3">
                      {card.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-4 border-t border-slate-100 dark:border-white/5 flex items-center justify-between">
                    <span className="text-xs font-bold text-[#D97706] uppercase tracking-wider group-hover:text-[#D97706] dark:group-hover:text-[#F59E0B] transition-colors">
                      View Specifications
                    </span>
                    <div className="w-7 h-7 rounded-full bg-slate-100 dark:bg-white/5 group-hover:bg-[#D97706] flex items-center justify-center text-slate-700 dark:text-slate-300 group-hover:text-white transition-all duration-300 group-hover:translate-x-1 shadow-md">
                      <ChevronRight size={15} />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Cards;

