// src/pages/Contact.jsx
import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  Globe2,
  Building2,
  Factory,
  Users,
  ShieldCheck,
  Loader2,
  CheckCircle,
  ArrowRight,
  Smartphone,
  Bolt,
  Wrench,
  Globe,
  Sliders,
} from "lucide-react";

import heroBg from "../assets/about/about-hero.jpg";

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    country: "India",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const subject = `Industrial Inquiry from ${formData.fullName} - ${formData.company || "Company"}`;
    const body = `
Name: ${formData.fullName}
Company: ${formData.company || "N/A"}
Email: ${formData.email}
Phone: ${formData.phone}
Country: ${formData.country}

Message:
${formData.message}
    `;

    const mailtoLink = `mailto:sunlight.barmer@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;

    setIsSubmitting(false);
    setSubmitSuccess(true);
    setFormData({
      fullName: "",
      company: "",
      email: "",
      phone: "",
      country: "India",
      message: "",
    });

    setTimeout(() => setSubmitSuccess(false), 4000);
  };

  const leadership = [
    { name: "K. V. Dhaka", role: "Founder", phone: "+91 98336 36665" },
    { name: "Jayesh Bishnoi", role: "Managing Director", phone: "+91 98332 86629" },
    { name: "J. D. Dhaka", role: "CEO", phone: "+91 95820 14911" },
    { name: "Santosh Bishnoi", role: "Director", phone: "+91 96369 01159" },
    { name: "P. Bishnoi", role: "COO", phone: "+91 98696 07575" },
    { name: "Kamlesh Jani", role: "Chief Executive", phone: "+91 87692 37329" },
    { name: "Vijay Dhaka", role: "Marketing Chief", phone: "" },
  ];

  const corporateDetails = [
    { label: "GSTIN", value: "27AAWCS7415G1ZT" },
    { label: "CIN", value: "U27310MH2016PTC272167" },
    { label: "PAN", value: "AAWCS7415G" },
    { label: "MSME", value: "MH19B0008390" },
    { label: "IEC Code", value: "0316973211" },
    { label: "Established", value: "2006 (Unit I) / 2017 (Unit II)" },
    { label: "Banking Partner", value: "Bank of Baroda", span: "md:col-span-2" },
  ];

  const branches = ["Barmer (RJ)", "New Delhi", "Bangalore", "Ahmedabad"];

  const whyChooseUs = [
    { icon: Bolt, title: "Fast Technical Response", description: "Swift turnaround for quotations and metallurgical feasibility studies." },
    { icon: Wrench, title: "Expert Material Support", description: "Direct interaction with metal alloy specialists for design optimization." },
    { icon: Globe, title: "Global Export Logistics", description: "Robust logistics for export shipments across 50+ countries worldwide." },
    { icon: Sliders, title: "Bespoke Heavy Forging", description: "Custom-engineered components manufactured to your precise drawing specs." },
  ];

  return (
    <>
      <Helmet>
        <title>Contact Us | Sunlight Forge & Fitting Pvt. Ltd.</title>
        <meta
          name="description"
          content="Connect with Sunlight Forge & Fitting Pvt. Ltd. for technical consultations, RFQ inquiries, and high-yield steel component specifications."
        />
      </Helmet>

      {/* HERO SECTION */}
      <section className="relative py-20 bg-[#080B10] overflow-hidden border-b border-slate-200 dark:border-white/5">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <img src={heroBg} alt="Contact Metallurgy" className="w-full h-full object-cover" />
          <div className="absolute inset-0 hero-gradient-overlay" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-[#D97706] dark:text-[#F59E0B] text-xs font-extrabold uppercase tracking-widest mb-4 shadow-sm">
            <ShieldCheck size={14} className="text-[#D97706]" />
            Enterprise Contact & Technical Support
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase text-slate-900 dark:text-white font-heading">
            Connect With <span className="text-[#D97706]">Our Metallurgists</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-700 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Direct communication with our engineering team for RFQ quotes, technical specifications, and project logistics.
          </p>
        </div>
      </section>

      {/* CONTACT INFO CARDS */}
      <section className="py-16 bg-[#0E121A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-[#151B26]/70 backdrop-blur-md p-8 rounded-2xl border border-slate-200 dark:border-white/10 space-y-4 shadow-md">
              <div className="w-12 h-12 rounded-xl bg-[#D97706]/15 flex items-center justify-center text-[#D97706] dark:text-[#F59E0B]">
                <Building2 size={26} />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white uppercase font-heading">Corporate HQ</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Office No. 8, Ground Floor, Earth Enclave, VP Road, Girgaon, Mumbai – 400004
              </p>
            </div>

            <div className="bg-white dark:bg-[#151B26]/70 backdrop-blur-md p-8 rounded-2xl border border-slate-200 dark:border-white/10 space-y-4 shadow-md">
              <div className="w-12 h-12 rounded-xl bg-[#D97706]/15 flex items-center justify-center text-[#D97706] dark:text-[#F59E0B]">
                <Factory size={26} />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white uppercase font-heading">Manufacturing Plant</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Plot No. 1053, Steel Market, Kalamboli, Raigad, Navi Mumbai – 410218
              </p>
            </div>

            <div className="bg-white dark:bg-[#151B26]/70 backdrop-blur-md p-8 rounded-2xl border border-slate-200 dark:border-white/10 space-y-4 shadow-md">
              <div className="w-12 h-12 rounded-xl bg-[#D97706]/15 flex items-center justify-center text-[#D97706] dark:text-[#F59E0B]">
                <Phone size={26} />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white uppercase font-heading">Direct Inquiry</h3>
              <div className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <p><a href="tel:+919636901159" className="hover:text-[#D97706] dark:hover:text-[#F59E0B] transition-colors">+91 96369 01159</a></p>
                <p><a href="tel:+919833286629" className="hover:text-[#D97706] dark:hover:text-[#F59E0B] transition-colors">+91 98332 86629</a></p>
                <p><a href="mailto:sunlight.barmer@gmail.com" className="hover:text-[#D97706] dark:hover:text-[#F59E0B] transition-colors">sunlight.barmer@gmail.com</a></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FORM & MAP */}
      <section className="py-20 bg-[#080B10] border-t border-slate-200 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Form */}
            <div className="bg-white dark:bg-[#151B26]/80 backdrop-blur-md p-8 sm:p-10 rounded-3xl border border-slate-200 dark:border-white/10 shadow-2xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white uppercase font-heading mb-2">
                Request Technical Proposal
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-8">
                Fill out your specifications below for an expedited response from our technical team.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      className="w-full bg-slate-50 dark:bg-[#080B10] text-slate-900 dark:text-white text-xs px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 focus:border-[#D97706] focus:outline-none transition-colors"
                      placeholder="e.g. John Smith"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1.5">Company Name</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full bg-slate-50 dark:bg-[#080B10] text-slate-900 dark:text-white text-xs px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 focus:border-[#D97706] focus:outline-none transition-colors"
                      placeholder="e.g. Global Energy Corp"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1.5">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-slate-50 dark:bg-[#080B10] text-slate-900 dark:text-white text-xs px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 focus:border-[#D97706] focus:outline-none transition-colors"
                      placeholder="name@company.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1.5">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full bg-slate-50 dark:bg-[#080B10] text-slate-900 dark:text-white text-xs px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 focus:border-[#D97706] focus:outline-none transition-colors"
                      placeholder="+91 96369 01159"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1.5">Country / Location</label>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full bg-slate-50 dark:bg-[#080B10] text-slate-900 dark:text-white text-xs px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 focus:border-[#D97706] focus:outline-none transition-colors"
                    placeholder="e.g. UAE / Saudi Arabia / USA"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1.5">Material & Quantity Specifications *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    className="w-full bg-slate-50 dark:bg-[#080B10] text-slate-900 dark:text-white text-xs px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 focus:border-[#D97706] focus:outline-none transition-colors resize-none"
                    placeholder="Specify steel grades (e.g. 316L, F11, Duplex 2205), pressure ratings, and delivery timeline..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || submitSuccess}
                  className="btn-primary text-white-force w-full py-4 rounded-xl bg-gradient-to-r from-[#D97706] to-[#EA580C] hover:from-[#EA580C] hover:to-[#D97706] text-white font-extrabold text-xs uppercase tracking-widest transition-all shadow-lg shadow-[#D97706]/20 border border-[#F59E0B]/30 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : submitSuccess ? (
                    <CheckCircle size={16} className="text-emerald-400" />
                  ) : (
                    <Send size={16} />
                  )}
                  <span>{submitSuccess ? "Inquiry Dispatched" : "Submit RFQ Proposal"}</span>
                </button>
              </form>
            </div>

            {/* Google Map */}
            <div className="h-[480px] rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-2xl relative">
              <iframe
                title="Sunlight Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.659974154432!2d72.818321!3d18.948212!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7ce090333d839%3A0x6334585f949c5!2sCharni%20Road%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1714480000000!5m2!1sen!2sin"
                className="w-full h-full filter saturate-150 brightness-90"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* EXECUTIVE LEADERSHIP */}
      <section className="py-20 bg-[#0E121A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold uppercase text-slate-900 dark:text-white font-heading">
              Executive Leadership
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">Managing directors & operations heads driving manufacturing excellence</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {leadership.map((l, i) => (
              <div key={i} className="bg-white dark:bg-[#151B26]/70 p-5 rounded-2xl border border-slate-200 dark:border-white/10 text-center space-y-1 shadow-sm">
                <p className="font-extrabold text-slate-900 dark:text-white text-sm uppercase font-heading">{l.name}</p>
                <p className="text-xs text-[#D97706] dark:text-[#F59E0B] font-bold uppercase">{l.role}</p>
                {l.phone && (
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 font-mono pt-1">
                    <a href={`tel:${l.phone}`} className="hover:text-slate-900 dark:hover:text-white transition-colors">{l.phone}</a>
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORPORATE DETAILS */}
      <section className="py-20 bg-[#080B10] border-t border-slate-200 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl font-extrabold uppercase text-slate-900 dark:text-white font-heading">Corporate Credentials & Registrations</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {corporateDetails.map((detail, idx) => (
              <div key={idx} className={`bg-white dark:bg-[#151B26]/70 p-5 rounded-xl border border-slate-200 dark:border-white/10 shadow-sm ${detail.span || ''}`}>
                <p className="text-[10px] font-bold text-[#D97706] uppercase tracking-wider mb-1">{detail.label}</p>
                <p className="text-xs sm:text-sm font-black text-slate-900 dark:text-white font-mono">{detail.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
