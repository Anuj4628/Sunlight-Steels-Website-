// src/components/layout/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowRight, ShieldCheck, Award } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa6';

import logo from "../../assets/logo/logo.webp";

const FooterLogo = () => (
  <div className="flex items-center gap-3">
    <div className="p-1.5 rounded-xl bg-white/5 border border-white/10 shadow-lg">
      <img
        src={logo}
        alt="Sunlight Forge & Fitting Pvt. Ltd."
        className="h-12 w-auto object-contain"
      />
    </div>
  </div>
);

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Certifications', to: '/certifications' },
  { label: 'Contact', to: '/contact' },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#080B10] text-slate-700 dark:text-slate-300 font-sans border-t border-slate-200 dark:border-white/10 overflow-hidden">
      {/* Background Ambient Glow & Grid lines */}
      <div className="absolute inset-0 pointer-events-none steel-grid-bg opacity-30" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#D97706]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#EA580C]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main Footer Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-200 dark:border-white/10">

          {/* Col 1: Brand & Credentials */}
          <div className="space-y-4">
            <FooterLogo />
            <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed max-w-xs">
              World Class Metallurgy Products for Critical Global Industries. ISO 9001:2015 certified manufacturer of precision steel flanges, pipes, and forged fittings.
            </p>
            
            <div className="pt-2 flex items-center gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-white/5 border border-[#D97706]/40 text-[#D97706] dark:text-[#F59E0B] text-[10px] font-extrabold uppercase tracking-widest shadow-sm">
                <ShieldCheck size={13} className="text-[#D97706]" />
                ISO 9001:2015 Certified
              </span>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.facebook.com/sunlightforge"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white dark:bg-white/5 hover:bg-[#D97706] border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-white transition-all duration-300 shadow-sm"
                aria-label="Facebook"
              >
                <FaFacebookF size={13} />
              </a>
              <a
                href="https://www.instagram.com/sunlightforge"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white dark:bg-white/5 hover:bg-[#EA580C] border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-white transition-all duration-300 shadow-sm"
                aria-label="Instagram"
              >
                <FaInstagram size={14} />
              </a>
              <a
                href="https://www.youtube.com/sunlightforge"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white dark:bg-white/5 hover:bg-red-600 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-white transition-all duration-300 shadow-sm"
                aria-label="YouTube"
              >
                <FaYoutube size={14} />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="text-slate-900 dark:text-white font-extrabold text-xs uppercase tracking-widest font-heading mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D97706]" />
              Navigation Linkage
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 hover:text-[#D97706] dark:hover:text-[#F59E0B] transition-colors font-medium"
                  >
                    <ArrowRight size={12} className="text-[#D97706] group-hover:translate-x-1 transition-transform" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact Info */}
          <div>
            <h3 className="text-slate-900 dark:text-white font-extrabold text-xs uppercase tracking-widest font-heading mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#EA580C]" />
              Corporate Reach
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+919636901159"
                  className="flex items-start gap-3 text-xs text-slate-600 dark:text-slate-400 hover:text-[#D97706] dark:hover:text-[#F59E0B] transition-colors"
                >
                  <Phone size={15} className="text-[#D97706] mt-0.5 flex-shrink-0" />
                  <span>+91 96369 01159<br />+91 98332 86629</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:sunlight.barmer@gmail.com"
                  className="flex items-start gap-3 text-xs text-slate-600 dark:text-slate-400 hover:text-[#D97706] dark:hover:text-[#F59E0B] transition-colors"
                >
                  <Mail size={15} className="text-[#D97706] mt-0.5 flex-shrink-0" />
                  <span className="break-all">sunlight.barmer@gmail.com</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-xs text-slate-600 dark:text-slate-400">
                  <MapPin size={15} className="text-[#D97706] mt-0.5 flex-shrink-0" />
                  <span>Office No. 8, Ground Floor, Earth Enclave, VP Road, Girgaon, Mumbai – 400004</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Col 4: Manufacturing Facilities & Hubs */}
          <div>
            <h3 className="text-slate-900 dark:text-white font-extrabold text-xs uppercase tracking-widest font-heading mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D97706]" />
              Industrial Operations
            </h3>
            <div className="space-y-4 text-xs text-slate-600 dark:text-slate-400">
              <div className="p-3 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 shadow-sm">
                <p className="text-slate-900 dark:text-white font-extrabold text-[11px] uppercase tracking-wider mb-1">Corporate HQ</p>
                <p className="text-slate-600 dark:text-slate-400">Girgaon, Mumbai – 400004</p>
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 shadow-sm">
                <p className="text-[#D97706] dark:text-[#F59E0B] font-extrabold text-[11px] uppercase tracking-wider mb-1">Manufacturing Unit</p>
                <p className="text-slate-600 dark:text-slate-400">Steel Market, Kalamboli, Navi Mumbai – 410218</p>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">
                Regional Hubs: Barmer · New Delhi · Bangalore · Ahmedabad
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Rights Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-500">
          <p>© {year} Sunlight Forge & Fitting Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Est. 2006</span>
            <span className="text-slate-300 dark:text-white/20">•</span>
            <span>High-Yield Alloy Forgings</span>
            <span className="text-slate-300 dark:text-white/20">•</span>
            <span>Global Exports</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
