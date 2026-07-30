// src/pages/products/ProductDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ChevronRight,
  Home,
  Package,
  Phone,
  Mail,
  ArrowLeft,
  Check,
  PhoneCall,
  ShieldCheck,
  Send,
  X,
  FileText,
} from "lucide-react";
import { MdOutlineWhatsapp } from "react-icons/md";
import { getCategoryBySlug } from "../../data/productCategories";
import productDetailsMap from "../../components/productdetails/index";

const ProductDetails = () => {
  const { category, slug } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [parentCategory, setParentCategory] = useState(null);
  const [categoryData, setCategoryData] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [showRfqModal, setShowRfqModal] = useState(false);

  const contactDetails = {
    phone: "+91 96369 01159",
    email: "sunlight.barmer@gmail.com",
    company: "Sunlight Forge & Fitting Pvt. Ltd.",
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    const data = getCategoryBySlug(category);
    setCategoryData(data);

    if (data) {
      if (Array.isArray(data)) {
        const foundProduct = data.find((item) => item.slug === slug);
        if (foundProduct) {
          setProduct(foundProduct);
          setRelatedProducts(data.filter((item) => item.slug !== slug).slice(0, 4));
        }
        return;
      }

      if (data.categories) {
        let foundProduct = null;
        let foundParent = null;

        for (const subCategory of data.categories) {
          if (subCategory.types) {
            const found = subCategory.types.find((t) => t.slug === slug);
            if (found) {
              foundProduct = found;
              foundParent = subCategory;
              break;
            }
          }
        }

        setProduct(foundProduct);
        setParentCategory(foundParent);

        if (foundParent && foundParent.types) {
          setRelatedProducts(foundParent.types.filter((t) => t.slug !== slug).slice(0, 4));
        }
      }
    }
  }, [category, slug]);

  const SpecializedComponent = productDetailsMap[slug];

  if (SpecializedComponent) {
    return <SpecializedComponent />;
  }

  if (!product) {
    return (
      <div className="bg-[#080B10] min-h-screen py-20 flex items-center justify-center text-slate-100 font-sans">
        <div className="bg-[#151B26]/80 backdrop-blur-md rounded-3xl p-8 max-w-md w-full border border-white/10 text-center">
          <Package className="w-16 h-16 text-[#D97706] mx-auto mb-4" />
          <h2 className="text-2xl font-bold uppercase font-heading mb-2">Product Not Found</h2>
          <p className="text-slate-400 text-xs mb-6">Product "{slug}" not found in category "{category}".</p>
          <button
            onClick={() => navigate(-1)}
            className="inline-block bg-gradient-to-r from-[#D97706] to-[#EA580C] text-white px-6 py-3 rounded-xl font-extrabold text-xs uppercase tracking-widest hover:from-[#EA580C] hover:to-[#D97706] shadow-lg shadow-[#D97706]/20 border border-[#F59E0B]/30"
          >
            Return to Catalogue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#080B10] min-h-screen py-10 text-slate-100 font-sans relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Top */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#151B26] border border-white/10 text-xs font-bold uppercase tracking-wider text-slate-200 rounded-xl hover:bg-white/10"
          >
            <ArrowLeft size={16} /> Back
          </button>

          <nav className="flex items-center gap-2 text-xs bg-[#151B26]/60 px-4 py-2 rounded-xl border border-white/10 text-slate-400">
            <Link to="/" className="hover:text-white"><Home size={14} /></Link>
            <ChevronRight size={14} />
            <Link to="/products" className="hover:text-white">Products</Link>
            <ChevronRight size={14} />
            <Link to={`/products/${category}`} className="hover:text-white">{categoryData?.name || category}</Link>
            <ChevronRight size={14} />
            <span className="text-[#F59E0B] font-bold">{product.title}</span>
          </nav>
        </div>

        {/* Product Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-6 bg-[#151B26]/60 p-6 rounded-3xl border border-white/10 flex items-center justify-center">
            <img src={product.image} alt={product.title} className="w-full max-h-[420px] object-cover rounded-2xl" />
          </div>

          <div className="lg:col-span-6 bg-[#151B26]/60 p-8 rounded-3xl border border-white/10 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D97706]/15 text-[#F59E0B] text-[10px] font-extrabold uppercase tracking-widest mb-4">
                <ShieldCheck size={12} /> ASTM / ASME Grade Specification
              </div>
              <h1 className="text-3xl font-extrabold uppercase font-heading text-white mb-4">
                {product.title}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                {product.shortDescription || product.description}
              </p>

              {product.specs && product.specs.length > 0 && (
                <div className="space-y-2 mb-8">
                  <h3 className="text-xs font-bold text-[#D97706] uppercase tracking-wider">Metallurgical Features</h3>
                  <div className="grid grid-cols-1 gap-2">
                    {product.specs.map((spec, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                        <Check size={14} className="text-[#D97706]" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-6 border-t border-white/5 flex flex-wrap gap-4">
              <button
                onClick={() => setShowRfqModal(true)}
                className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-[#D97706] to-[#EA580C] hover:from-[#EA580C] hover:to-[#D97706] text-white font-extrabold text-xs uppercase tracking-widest transition-all shadow-lg shadow-[#D97706]/20 border border-[#F59E0B]/30 flex items-center justify-center gap-2"
              >
                <FileText size={16} /> Request RFQ Quote
              </button>
              <a
                href={`tel:${contactDetails.phone}`}
                className="px-6 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-bold text-xs uppercase tracking-widest hover:bg-white/10 flex items-center gap-2"
              >
                <Phone size={16} /> Direct Call
              </a>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="bg-[#151B26]/60 p-8 rounded-3xl border border-white/10 mb-12">
            <h3 className="text-lg font-extrabold uppercase font-heading text-white mb-6">Related Heavy Components</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/products/${category}/${rel.slug}`}
                  className="bg-[#080B10] p-4 rounded-2xl border border-white/5 hover:border-[#D97706] transition-all flex flex-col justify-between"
                >
                  <h4 className="text-xs font-bold text-white uppercase font-heading line-clamp-1">{rel.title}</h4>
                  <span className="text-[10px] font-bold text-[#D97706] mt-3 block">View Specs →</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* RFQ MODAL */}
      {showRfqModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#080B10] border border-white/10 rounded-3xl p-8 max-w-lg w-full relative">
            <button
              onClick={() => setShowRfqModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X size={20} />
            </button>
            <h3 className="text-2xl font-extrabold text-white uppercase font-heading mb-2">Request Quote (RFQ)</h3>
            <p className="text-xs text-slate-400 mb-6">Product: {product.title}</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const subject = `RFQ Inquiry: ${product.title}`;
                const body = `Inquiry regarding ${product.title}.\nPhone: ${contactDetails.phone}`;
                window.location.href = `mailto:${contactDetails.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                setShowRfqModal(false);
              }}
              className="space-y-4 text-xs"
            >
              <div>
                <label className="block text-slate-300 font-bold uppercase mb-1">Estimated Quantity</label>
                <input required type="text" placeholder="e.g. 500 units / 5 metric tons" className="w-full bg-[#151B26] text-white p-3 rounded-xl border border-white/10 focus:outline-none focus:border-[#D97706]" />
              </div>
              <div>
                <label className="block text-slate-300 font-bold uppercase mb-1">Target Steel Grade</label>
                <input required type="text" placeholder="e.g. Stainless Steel 316L / F11 Class 2" className="w-full bg-[#151B26] text-white p-3 rounded-xl border border-white/10 focus:outline-none focus:border-[#D97706]" />
              </div>
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#D97706] to-[#EA580C] hover:from-[#EA580C] hover:to-[#D97706] text-white font-extrabold text-xs uppercase tracking-widest shadow-lg shadow-[#D97706]/20 border border-[#F59E0B]/30 flex items-center justify-center gap-2"
              >
                <Send size={16} /> Dispatch RFQ Inquiry
              </button>
            </form>
          </div>
        </div>
      )}

      {/* FLOATING ACTION BUTTONS */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        <a
          href={`tel:${contactDetails.phone}`}
          className="w-12 h-12 rounded-full bg-[#D97706] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform shadow-[#D97706]/40"
          aria-label="Call Direct"
        >
          <PhoneCall size={22} />
        </a>
        <a
          href={`https://wa.me/${contactDetails.phone.replace(/[^0-9]/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform shadow-emerald-500/40"
          aria-label="WhatsApp Us"
        >
          <MdOutlineWhatsapp size={24} />
        </a>
      </div>
    </div>
  );
};

export default ProductDetails;
