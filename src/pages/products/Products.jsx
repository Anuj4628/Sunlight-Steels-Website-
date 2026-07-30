// src/pages/products/Products.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Package, Search, Grid, List, ArrowRight, ShieldCheck } from "lucide-react";
import products from "../../data/products";
import { getAllCategories } from "../../data/productCategories";

const Products = () => {
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    let active = true;
    Promise.resolve(getAllCategories()).then((data) => {
      if (active) setCategories(data || []);
    });
    return () => {
      active = false;
    };
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.shortDescription?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory ? product.slug === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-[#080B10] min-h-screen py-16 text-slate-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#F59E0B] text-xs font-extrabold uppercase tracking-widest mb-4">
            <ShieldCheck size={14} className="text-[#D97706]" />
            ASTM / ASME / DIN Certified Catalogue
          </div>
          <h1 className="text-4xl sm:text-5xl font-black uppercase text-white font-heading tracking-tight">
            Heavy Metallurgy <span className="text-[#D97706]">Products</span>
          </h1>
          <p className="text-slate-400 mt-4 text-sm sm:text-base leading-relaxed">
            High-yield pipes, forged fittings, flanges, and specialized alloy hardware engineered for severe-pressure infrastructure.
          </p>
        </div>

        {/* Controls */}
        <div className="bg-[#151B26]/70 backdrop-blur-md rounded-2xl border border-white/10 p-4 mb-8">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-1 relative w-full">
              <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search products by grade, standard, or keyword..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-[#080B10] border border-white/10 rounded-xl text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D97706]"
              />
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-3 rounded-xl border transition-all ${
                  viewMode === "grid"
                    ? "bg-[#D97706] border-[#D97706] text-white"
                    : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
                }`}
              >
                <Grid size={18} />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-3 rounded-xl border transition-all ${
                  viewMode === "list"
                    ? "bg-[#D97706] border-[#D97706] text-white"
                    : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
                }`}
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border transition-all ${
              selectedCategory === null
                ? "bg-[#D97706] border-[#D97706] text-white"
                : "bg-white/5 border-white/10 text-slate-300 hover:border-[#D97706]/50"
            }`}
          >
            All Products
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border transition-all ${
                selectedCategory === cat.slug
                  ? "bg-[#D97706] border-[#D97706] text-white"
                  : "bg-white/5 border-white/10 text-slate-300 hover:border-[#D97706]/50"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Products Display */}
        {filteredProducts.length > 0 ? (
          viewMode === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/products/${product.slug}`}
                  className="group relative bg-[#151B26]/70 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden hover:border-[#D97706]/60 hover:shadow-[0_15px_40px_-10px_rgba(217,119,6,0.3)] transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-full h-48 overflow-hidden bg-[#080B10]">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                      />
                    </div>
                    <div className="p-5">
                      <h2 className="text-base font-extrabold text-white uppercase font-heading group-hover:text-[#F59E0B] transition-colors">
                        {product.name}
                      </h2>
                      <p className="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                        {product.shortDescription}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-white/5">
                    <span className="text-xs font-bold text-[#D97706] uppercase tracking-wider group-hover:text-[#F59E0B]">
                      Specifications
                    </span>
                    <ArrowRight size={14} className="text-[#D97706] group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/products/${product.slug}`}
                  className="group bg-[#151B26]/70 backdrop-blur-md rounded-2xl border border-white/10 p-4 hover:border-[#D97706] transition-all flex items-center gap-5"
                >
                  <div className="w-24 h-24 rounded-xl overflow-hidden bg-[#080B10] flex-shrink-0">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-base font-extrabold text-white uppercase font-heading group-hover:text-[#F59E0B]">
                      {product.name}
                    </h2>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">{product.shortDescription}</p>
                  </div>
                  <ArrowRight size={16} className="text-[#D97706] group-hover:translate-x-1 transition-transform flex-shrink-0" />
                </Link>
              ))}
            </div>
          )
        ) : (
          <div className="text-center py-20 bg-[#151B26]/40 rounded-2xl border border-white/10">
            <Package size={48} className="text-slate-500 mx-auto mb-4" />
            <p className="text-slate-400 text-sm">No products found matching query.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
