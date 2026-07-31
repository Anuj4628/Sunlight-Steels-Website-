// src/components/layout/Header.jsx
import React, { useState, useEffect, useRef } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa6";
import {
  Phone,
  Menu,
  X,
  Mail,
  ChevronDown,
  ArrowRight,
  Box,
  Layers,
  CircleDot,
  GitCommitHorizontal,
  Activity,
  Hexagon,
  Zap,
  Nut,
  ShieldCheck,
  Award,
  Sun,
  Moon,
} from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

import logo from "../../assets/logo/logo.webp";
import products from "../../data/products";

/* ───────────────── Theme Toggle Component ───────────────── */
const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-700 dark:text-slate-200 hover:text-[#D97706] dark:hover:text-white hover:bg-white/10 hover:border-[#D97706]/40 transition-all duration-300 shadow-md group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706]"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      <div className="relative w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center overflow-hidden">
        <Sun
          size={18}
          className={`text-[#D97706] transition-all duration-500 transform ${
            theme === "light"
              ? "rotate-0 scale-100 opacity-100"
              : "rotate-90 scale-0 opacity-0 absolute"
          }`}
        />
        <Moon
          size={18}
          className={`text-slate-300 group-hover:text-[#F59E0B] transition-all duration-500 transform ${
            theme === "dark"
              ? "rotate-0 scale-100 opacity-100"
              : "-rotate-90 scale-0 opacity-0 absolute"
          }`}
        />
      </div>
    </button>
  );
};

/* ───────────────── Logo Component ───────────────── */
const Logo = () => (
  <Link
    to="/"
    className="flex items-center gap-3 group focus:outline-none"
    aria-label="Sunlight Forge & Fitting Pvt. Ltd."
  >
    <div className="relative p-1 rounded-xl bg-white/5 border border-white/10 group-hover:border-[#D97706]/50 transition-all duration-300 shadow-lg">
      <img
        src={logo}
        alt="Sunlight Forge & Fitting"
        className="h-10 xs:h-11 sm:h-12 md:h-14 lg:h-16 w-auto object-contain"
      />
    </div>
  </Link>
);

/* ───────────────── Navigation Links ───────────────── */
const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Products", to: "/products", hasDropdown: true },
  { label: "Certifications", to: "/certifications" },
  { label: "Contact", to: "/contact" },
];

/* ───────────────── Product Icons Map ───────────────── */
const productIcons = {
  "Pipes & Tubes": <Box size={18} />,
  "Sheets & Plates": <Layers size={18} />,
  "Flanges & Fittings": <CircleDot size={18} />,
  "Rods & Bars": <GitCommitHorizontal size={18} />,
  "Coils": <Activity size={18} />,
  "Strips": <Hexagon size={18} />,
  "Buttweld Fittings": <Zap size={18} />,
  "Fasteners": <Nut size={18} />,
};

const Header = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Desktop Mega Menu State
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const hoverTimeoutRef = useRef(null);

  // Mobile Accordion State
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsDropdownOpen(false);
    setMobileOpen(false);
    setMobileProductsOpen(false);
  }, [location]);

  // Desktop Hover Handlers
  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setIsDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setIsDropdownOpen(false);
    }, 150);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[999] transition-all duration-500 font-sans">
      {/* Top Bar - Enterprise Contact & Credentials */}
      <div className="bg-[#080B10] border-b border-white/10 text-slate-300 text-xs py-2 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          {/* Contact Details */}
          <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center sm:justify-start">
            <a
              href="tel:+919636901159"
              className="flex items-center gap-2 hover:text-[#D97706] transition-colors font-medium text-[11px] sm:text-xs"
            >
              <Phone size={13} className="text-[#D97706]" />
              <span>+91 96369 01159</span>
            </a>
            <span className="text-white/20 hidden sm:inline">|</span>
            <a
              href="tel:+919833286629"
              className="hidden sm:flex items-center gap-2 hover:text-[#D97706] transition-colors font-medium text-xs"
            >
              <Phone size={13} className="text-[#D97706]" />
              <span>+91 98332 86629</span>
            </a>
            <span className="text-white/20 hidden md:inline">|</span>
            <a
              href="mailto:sunlight.barmer@gmail.com"
              className="flex items-center gap-2 hover:text-[#D97706] transition-colors font-medium text-[11px] sm:text-xs"
            >
              <Mail size={13} className="text-[#D97706]" />
              <span>sunlight.barmer@gmail.com</span>
            </a>
          </div>

          {/* Right side: ISO Certification Pill & Social Icons */}
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="hidden lg:flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase font-bold tracking-wider text-[#F59E0B]">
              <ShieldCheck size={12} className="text-[#D97706]" />
              <span>ISO 9001:2015 Certified</span>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/sunlightforge"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 h-6 rounded-full bg-white/5 hover:bg-[#D97706] border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-all duration-300"
                aria-label="Facebook"
              >
                <FaFacebookF size={11} />
              </a>
              <a
                href="https://www.instagram.com/sunlightforge"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 h-6 rounded-full bg-white/5 hover:bg-[#EA580C] border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-all duration-300"
                aria-label="Instagram"
              >
                <FaInstagram size={12} />
              </a>
              <a
                href="https://www.youtube.com/sunlightforge"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 h-6 rounded-full bg-white/5 hover:bg-red-600 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-all duration-300"
                aria-label="YouTube"
              >
                <FaYoutube size={12} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div
        className={`w-full transition-all duration-300 ${
          scrolled
            ? "bg-[#080B10]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl py-3 header-scrolled"
            : "bg-[#0E121A]/85 backdrop-blur-md border-b border-white/5 py-4 header-unscrolled"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo & Company Title */}
            <div className="flex items-center gap-3 sm:gap-4">
              <Logo />
              <div className="flex flex-col">
                <h1 className="text-white font-extrabold text-xs xs:text-sm sm:text-base lg:text-lg tracking-wider font-heading uppercase leading-tight">
                  Sunlight Forge & Fitting <span className="text-[#D97706]">Pvt. Ltd.</span>
                </h1>
                <p className="text-[#F59E0B] text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em]">
                  Heavy Industrial Infrastructure Metallurgy
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((item) => {
                if (item.hasDropdown) {
                  return (
                    <div
                      key={item.to}
                      ref={dropdownRef}
                      className="relative"
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                    >
                      <NavLink
                        to={item.to}
                        className={({ isActive }) =>
                          `px-4 py-2 rounded-lg text-sm font-semibold uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
                            isActive || isDropdownOpen
                              ? "nav-link-active text-[#D97706] bg-[#D97706]/10 border border-[#D97706]/40 shadow-sm"
                              : "text-slate-700 dark:text-slate-300 hover:text-[#D97706] dark:hover:text-white hover:bg-white/5"
                          }`
                        }
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          size={15}
                          className={`transition-transform duration-300 ${
                            isDropdownOpen ? "rotate-180 text-[#D97706]" : "text-slate-400"
                          }`}
                        />
                      </NavLink>

                      {/* Mega Menu Dropdown */}
                      <div
                        className={`absolute right-0 top-full pt-3 w-[720px] transition-all duration-300 origin-top-right z-[1000] ${
                          isDropdownOpen
                            ? "opacity-100 visible translate-y-0 scale-100"
                            : "opacity-0 invisible -translate-y-2 scale-95 pointer-events-none"
                        }`}
                      >
                        <div className="bg-[#0E121A] rounded-2xl border border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] overflow-hidden flex flex-row industrial-glass">
                          {/* Sidebar Panel */}
                          <div className="w-5/12 bg-gradient-to-br from-[#080B10] to-[#151B26] p-6 border-r border-white/10 flex flex-col justify-between relative">
                            <div className="relative z-10">
                              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D97706]/15 border border-[#D97706]/30 text-[#F59E0B] text-[10px] font-bold uppercase tracking-widest mb-4">
                                <Award size={12} /> Enterprise Catalog
                              </div>
                              <h3 className="text-white font-extrabold text-lg leading-snug font-heading mb-2">
                                Heavy Industrial Metallurgy
                              </h3>
                              <p className="text-slate-400 text-xs leading-relaxed">
                                ISO-certified high-yield steel pipes, forged fittings, & flanges engineered for extreme pressure environments.
                              </p>
                            </div>

                            <Link
                              to="/products"
                              onClick={() => setIsDropdownOpen(false)}
                              className="btn-primary text-white-force inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#D97706] to-[#EA580C] hover:from-[#EA580C] hover:to-[#D97706] text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-lg shadow-[#D97706]/20 mt-6"
                            >
                              <span>Explore Full Catalog</span>
                              <ArrowRight size={14} />
                            </Link>
                          </div>

                          {/* Product Grid Panel */}
                          <div className="w-7/12 p-5 bg-[#0E121A]/95 overflow-y-auto max-h-[380px]">
                            <div className="grid grid-cols-2 gap-2">
                              {products.map((product) => (
                                <Link
                                  key={product.id}
                                  to={`/products/${product.slug}`}
                                  onClick={() => setIsDropdownOpen(false)}
                                  className="group flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all duration-200"
                                >
                                  <div className="w-8 h-8 rounded-lg bg-[#D97706]/15 group-hover:bg-[#D97706] flex items-center justify-center text-[#F59E0B] group-hover:text-white transition-colors flex-shrink-0">
                                    {productIcons[product.name] || <Box size={16} />}
                                  </div>
                                  <div className="min-w-0">
                                    <span className="block font-semibold text-slate-200 group-hover:text-white text-xs truncate transition-colors">
                                      {product.name}
                                    </span>
                                    <span className="block text-[10px] text-slate-500 truncate">
                                      ASTM / ASME Grades
                                    </span>
                                  </div>
                                </Link>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) =>
                      `px-4 py-2 rounded-lg text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${
                        isActive
                          ? "nav-link-active text-[#D97706] bg-[#D97706]/10 border border-[#D97706]/40 shadow-sm"
                          : "text-slate-700 dark:text-slate-300 hover:text-[#D97706] dark:hover:text-white hover:bg-white/5"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              })}

              {/* Get Quote Quick Button */}
              <Link
                to="/contact"
                className="btn-primary text-white-force ml-2 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#D97706] to-[#EA580C] hover:from-[#EA580C] hover:to-[#D97706] text-white text-xs font-extrabold uppercase tracking-widest transition-all duration-300 shadow-lg shadow-[#D97706]/20 border border-[#F59E0B]/30 hover:scale-105"
              >
                <span>Request Quote</span>
                <ArrowRight size={14} />
              </Link>

              {/* Theme Toggle Button (Desktop) */}
              <div className="ml-1 hidden sm:block">
                <ThemeToggle />
              </div>
            </nav>

            {/* Mobile Actions (Theme Toggle & Menu Button) */}
            <div className="flex items-center gap-2 lg:hidden">
              <ThemeToggle />

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-slate-700 dark:text-slate-200 hover:text-[#D97706] dark:hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Toggle Menu"
              >
                {mobileOpen ? <X size={20} className="text-[#D97706]" /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </div>


      {/* Mobile Overlay Menu */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[100px] bg-[#080B10]/98 backdrop-blur-2xl border-b border-white/10 transition-all duration-400 ease-in-out overflow-hidden ${
          mobileOpen ? "max-h-[calc(100vh-100px)] opacity-100 py-6" : "max-h-0 opacity-0 py-0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 overflow-y-auto max-h-[calc(100vh-140px)] space-y-4">
          <nav className="flex flex-col gap-2">
            {navLinks.map((item) => {
              if (item.hasDropdown) {
                return (
                  <div key={item.to} className="flex flex-col rounded-xl bg-white/5 overflow-hidden">
                    <button
                      onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                      className="w-full flex items-center justify-between px-4 py-3 text-slate-200 font-semibold text-sm uppercase tracking-wider"
                    >
                      <span className={mobileProductsOpen ? "text-[#F59E0B]" : ""}>
                        {item.label}
                      </span>
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-300 ${
                          mobileProductsOpen ? "rotate-180 text-[#D97706]" : "text-slate-400"
                        }`}
                      />
                    </button>

                    {mobileProductsOpen && (
                      <div className="grid grid-cols-2 gap-2 p-3 bg-[#0E121A]/80 border-t border-white/5">
                        {products.map((product) => (
                          <Link
                            key={product.id}
                            to={`/products/${product.slug}`}
                            onClick={() => setMobileOpen(false)}
                            className="flex flex-col p-2.5 rounded-lg bg-white/5 border border-white/5 text-xs text-slate-300 hover:text-white"
                          >
                            <span className="font-semibold text-slate-200 truncate">{product.name}</span>
                            <span className="text-[10px] text-slate-500">ASTM Grade</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl font-semibold text-sm uppercase tracking-wider transition-all ${
                      isActive
                        ? "bg-[#D97706] text-white"
                        : "bg-white/5 text-slate-300 hover:bg-white/10"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center py-3 rounded-xl bg-gradient-to-r from-[#D97706] to-[#EA580C] text-white font-extrabold text-xs uppercase tracking-widest shadow-lg shadow-[#D97706]/20"
            >
              Request Quote
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
