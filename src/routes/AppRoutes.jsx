// src/routes/AppRoutes.jsx
import React, { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "../components/layout/Layout";

// Lazy-loaded pages for optimized bundle splitting & fast initial paint
const Home = lazy(() => import("../pages/Home"));
const About = lazy(() => import("../pages/About"));
const Contact = lazy(() => import("../pages/Contact"));
const Certifications = lazy(() => import("../pages/Certifications"));
const Products = lazy(() => import("../pages/products/Products"));
const ProductCategory = lazy(() => import("../pages/products/ProductCategory"));
const ProductDetails = lazy(() => import("../pages/products/ProductDetails"));

// Fallback loader component matching dark industrial luxury design
const LoadingFallback = () => (
  <div className="min-h-screen bg-[#080B10] flex items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-4 border-[#D97706]/20 border-t-[#D97706] rounded-full animate-spin" />
      <span className="text-xs font-extrabold uppercase tracking-widest text-[#F59E0B] font-heading">
        Loading Sunlight Metallurgy...
      </span>
    </div>
  </div>
);

const AppRoutes = () => {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/certifications" element={<Certifications />} />

          {/* Products Routes */}
          <Route path="/products" element={<Products />} />
          <Route path="/products/:category" element={<ProductCategory />} />
          <Route path="/products/:category/:slug" element={<ProductDetails />} />
          <Route path="/products/:category/:subCategory/:slug" element={<ProductDetails />} />

          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
