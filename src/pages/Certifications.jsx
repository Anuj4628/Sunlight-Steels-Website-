// src/pages/Certifications.jsx
import React from "react";
import { Helmet } from "react-helmet-async";
import { ShieldCheck, Award, FileCheck, Building2, Download, ExternalLink, CheckCircle2 } from "lucide-react";

import registration from "../assets/certificate/registeration.pdf";
import udyam from "../assets/certificate/udyam.pdf";

const Certifications = () => {
  const certificates = [
    {
      id: 1,
      title: "Company Incorporation & Registration",
      description: "Official Certificate of Incorporation for Sunlight Forge & Fitting Pvt. Ltd. verifying corporate compliance and legal operational status.",
      file: registration,
      icon: Building2,
      category: "Corporate Registration",
    },
    {
      id: 2,
      title: "UDYAM MSME Registration",
      description: "Government of India UDYAM registration certificate for Micro, Small & Medium Enterprises industrial manufacturing class.",
      file: udyam,
      icon: FileCheck,
      category: "Government Credential",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Quality Certifications | Sunlight Forge & Fitting Pvt. Ltd.</title>
        <meta
          name="description"
          content="Explore the ISO 9001:2015 quality certifications and government registrations held by Sunlight Forge & Fitting Pvt. Ltd."
        />
      </Helmet>

      {/* HERO SECTION */}
      <section className="relative py-20 bg-[#080B10] overflow-hidden border-b border-slate-200 dark:border-white/5">
        <div className="absolute inset-0 pointer-events-none steel-grid-bg opacity-25" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-[#D97706] dark:text-[#F59E0B] text-xs font-extrabold uppercase tracking-widest mb-4 shadow-sm">
            <ShieldCheck size={14} className="text-[#D97706]" />
            Regulatory Verification & Quality Standards
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase text-slate-900 dark:text-white font-heading">
            Corporate <span className="text-[#D97706]">Certifications</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-700 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Verified compliance, ISO 9001:2015 quality frameworks, and official government registrations guaranteeing full metallurgical traceability.
          </p>
        </div>
      </section>

      {/* CERTIFICATES GRID */}
      <section className="py-20 bg-[#0E121A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {certificates.map((cert) => {
              const Icon = cert.icon;
              return (
                <div
                  key={cert.id}
                  className="industrial-card rounded-2xl p-8 hover:border-[#D97706]/60 hover:shadow-[0_15px_40px_-10px_rgba(217,119,6,0.3)] transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between mb-6">
                      <div className="w-14 h-14 rounded-xl bg-[#D97706]/15 group-hover:bg-[#D97706] flex items-center justify-center text-[#D97706] dark:text-[#F59E0B] group-hover:text-white transition-all duration-300">
                        <Icon size={28} />
                      </div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#D97706] dark:text-[#F59E0B] bg-white/80 dark:bg-white/5 px-3 py-1 rounded-full border border-slate-200 dark:border-white/10 shadow-sm">
                        {cert.category}
                      </span>
                    </div>

                    <h2 className="text-xl font-extrabold text-slate-900 dark:text-white uppercase font-heading group-hover:text-[#D97706] dark:group-hover:text-[#F59E0B] transition-colors mb-3">
                      {cert.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
                      {cert.description}
                    </p>
                  </div>

                  <a
                    href={cert.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary text-white-force inline-flex items-center justify-between px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#D97706] to-[#EA580C] hover:from-[#EA580C] hover:to-[#D97706] text-white text-xs font-extrabold uppercase tracking-widest transition-all duration-300 shadow-lg shadow-[#D97706]/20 border border-[#F59E0B]/30"
                  >
                    <span className="flex items-center gap-2">
                      <Download size={16} /> View Official PDF
                    </span>
                    <ExternalLink size={14} className="opacity-75" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY QUALITY MATTERS */}
      <section className="py-20 bg-[#080B10] border-t border-slate-200 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="industrial-glass p-8 sm:p-12 rounded-3xl text-slate-900 dark:text-white max-w-4xl mx-auto shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <ShieldCheck size={28} className="text-[#D97706]" />
              <h2 className="text-2xl font-extrabold uppercase font-heading text-slate-900 dark:text-white">Zero-Defect Quality Assurance Protocol</h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
              Every order dispatched from Sunlight Forge & Fitting Pvt. Ltd. is accompanied by Mill Test Certificates (MTC) in accordance with EN 10204 3.1, confirming positive material identification (PMI), hydrostatic pressure tolerance, and physical dimensions.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-bold text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#D97706]" /> ISO 9001:2015 Quality Management</div>
              <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#D97706]" /> UDYAM Govt Registered Enterprise</div>
              <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#D97706]" /> EN 10204 3.1 MTC Documentation</div>
              <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#D97706]" /> Third-Party Inspection Approved</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Certifications;
