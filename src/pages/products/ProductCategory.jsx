// src/pages/products/ProductCategory.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ChevronRight,
  Home,
  Package,
  Search,
  Grid,
  List,
  ArrowRight,
  Phone,
  Mail,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import {
  getCategoryBySlug,
  getAllCategories,
} from "../../data/productCategories";

const ProductCategory = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("grid");

  const categoryData = getCategoryBySlug(category);
  const allCategories = getAllCategories();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [category]);

  if (!categoryData) {
    return (
      <div className="bg-[#080B10] min-h-screen py-20 flex items-center justify-center text-slate-100 font-sans">
        <div className="bg-[#151B26]/80 backdrop-blur-md rounded-3xl p-8 max-w-md w-full border border-white/10 text-center">
          <Package className="w-12 h-12 text-[#D97706] mx-auto mb-4" />
          <h2 className="text-2xl font-bold uppercase font-heading mb-2">Category Not Found</h2>
          <p className="text-slate-400 text-xs mb-6">The requested product classification is unavailable or moved.</p>
          <Link
            to="/products"
            className="inline-flex items-center justify-center w-full bg-gradient-to-r from-[#D97706] to-[#EA580C] text-white font-extrabold text-xs uppercase tracking-widest py-3.5 rounded-xl hover:from-[#EA580C] hover:to-[#D97706] shadow-lg shadow-[#D97706]/20 border border-[#F59E0B]/30 transition-all"
          >
            Explore Full Catalog
          </Link>
        </div>
      </div>
    );
  }

  const isSimpleArray = Array.isArray(categoryData);

  if (isSimpleArray) {
    const filteredItems = categoryData.filter(
      (item) => item.title?.toLowerCase().includes(searchTerm.toLowerCase()) || false
    );

    return (
      <div className="bg-[#080B10] min-h-screen py-10 text-slate-100 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs mb-6 bg-[#151B26]/60 p-3 rounded-xl border border-white/10 text-slate-400">
            <Link to="/" className="hover:text-white"><Home size={14} /></Link>
            <ChevronRight size={14} />
            <Link to="/products" className="hover:text-white">Products</Link>
            <ChevronRight size={14} />
            <span className="text-[#F59E0B] font-semibold">{categoryData.name || "Category"}</span>
          </nav>

          {/* Banner */}
          <div className="bg-gradient-to-r from-[#080B10] to-[#151B26] p-8 rounded-3xl border border-white/10 mb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold uppercase font-heading text-white">
              {categoryData.name || "Industrial Classification"}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl">
              High-yield mill certified products engineered to international ASTM / ASME specs.
            </p>
          </div>

          {/* Search */}
          <div className="bg-[#151B26]/60 p-4 rounded-2xl border border-white/10 mb-8 flex gap-4">
            <div className="flex-1 relative">
              <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search specs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#080B10] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#D97706]"
              />
            </div>
          </div>

          {/* Items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => navigate(`/products/${categoryData.slug}/${item.slug}`)}
                className="group cursor-pointer bg-[#151B26]/60 p-5 rounded-2xl border border-white/10 hover:border-[#D97706] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-full h-44 rounded-xl overflow-hidden bg-[#080B10] mb-4">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <h2 className="text-sm font-extrabold uppercase text-white font-heading group-hover:text-[#F59E0B]">{item.title}</h2>
                  <p className="text-xs text-slate-400 mt-1.5 line-clamp-2">{item.shortDescription}</p>
                </div>
                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-bold text-[#D97706] group-hover:text-[#F59E0B]">
                  <span>Details</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const allTypes = [];
  if (categoryData.categories) {
    categoryData.categories.forEach((subCategory) => {
      if (subCategory.types) {
        subCategory.types.forEach((type) => {
          allTypes.push({
            ...type,
            subCategoryTitle: subCategory.title,
            subCategoryId: subCategory.id,
            parentCategorySlug: categoryData.slug,
          });
        });
      }
    });
  }

  const subCategories = categoryData.categories || [];

  return (
    <div className="bg-[#080B10] min-h-screen py-10 text-slate-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs mb-6 bg-[#151B26]/60 p-3 rounded-xl border border-white/10 text-slate-400">
          <Link to="/" className="hover:text-white"><Home size={14} /></Link>
          <ChevronRight size={14} />
          <Link to="/products" className="hover:text-white">Products</Link>
          <ChevronRight size={14} />
          <span className="text-[#F59E0B] font-semibold">{categoryData.name}</span>
        </nav>

        {/* Header */}
        <div className="bg-gradient-to-r from-[#080B10] to-[#151B26] p-8 rounded-3xl border border-white/10 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D97706]/15 text-[#F59E0B] text-[10px] font-extrabold uppercase tracking-widest mb-3">
            <ShieldCheck size={12} /> {categoryData.badge || "ASTM Verified Metallurgy"}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold uppercase font-heading text-white">
            {categoryData.name}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed">
            {categoryData.shortDescription || categoryData.longDescription}
          </p>
        </div>

        {/* Specs Table */}
        {categoryData.specifications && (
          <div className="bg-[#151B26]/60 p-6 rounded-2xl border border-white/10 mb-8">
            <h2 className="text-xs font-extrabold text-[#D97706] uppercase tracking-widest mb-4">Technical Specifications Matrix</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {Object.entries(categoryData.specifications).map(([key, value]) => (
                <div key={key} className="bg-[#080B10] p-3.5 rounded-xl border border-white/5">
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">{key}</span>
                  <span className="text-xs font-bold text-white mt-1 block">{value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Subcategories */}
        {subCategories.map((subCategory) => {
          const typesToShow =
            subCategory.types?.filter(
              (type) => type.title?.toLowerCase().includes(searchTerm.toLowerCase()) || false
            ) || [];

          if (typesToShow.length === 0) return null;

          return (
            <div key={subCategory.id} className="bg-[#151B26]/60 rounded-2xl border border-white/10 p-6 mb-8">
              <h2 className="text-xl font-extrabold text-white uppercase font-heading mb-6">{subCategory.title}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {typesToShow.map((type) => (
                  <div
                    key={`${subCategory.id}-${type.id}`}
                    onClick={() => navigate(`/products/${categoryData.slug}/${type.slug}`)}
                    className="group cursor-pointer bg-[#080B10] p-5 rounded-xl border border-white/5 hover:border-[#D97706] transition-all flex flex-col justify-between"
                  >
                    <div>
                      <h3 className="text-sm font-extrabold text-white uppercase font-heading group-hover:text-[#F59E0B]">
                        {type.title}
                      </h3>
                      {type.specs && type.specs.length > 0 && (
                        <p className="text-xs text-slate-400 mt-2 line-clamp-2">{type.specs[0]}</p>
                      )}
                    </div>
                    <div className="pt-4 border-t border-white/5 mt-4 flex items-center justify-between text-xs font-bold text-[#D97706] group-hover:text-[#F59E0B]">
                      <span>Specifications</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {/* Explore Other Categories */}
        <div className="bg-[#151B26]/60 p-8 rounded-2xl border border-white/10 mt-12">
          <h2 className="text-lg font-extrabold text-white uppercase font-heading mb-6">Explore Other Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {allCategories
              .filter((c) => (c.slug || c.name) !== category)
              .slice(0, 8)
              .map((cat, idx) => (
                <Link
                  key={idx}
                  to={`/products/${cat.slug || cat.name?.toLowerCase().replace(/\s+/g, "-")}`}
                  className="p-4 rounded-xl bg-[#080B10] border border-white/5 hover:border-[#D97706] transition-all flex items-center justify-between text-xs font-bold text-slate-200 hover:text-white"
                >
                  <span>{cat.name || cat.title}</span>
                  <ArrowRight size={14} className="text-[#D97706]" />
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCategory;
