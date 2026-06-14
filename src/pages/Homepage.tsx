import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Tag,
  Star,
  Plus,
  ShoppingCart,
  Heart,
  ArrowRight,
  Zap,
  Award,
  Sparkles,
  ArrowUpRight
} from "lucide-react";
import { Product, Coupon } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface HomepageProps {
  products: Product[];
  onNavigate: (route: string) => void;
  onAddToCart: (prod: Product, color: string, qty: number, config: string) => void;
  onToggleWishlist: (prod: Product) => void;
  wishlistIds: string[];
  displayPrice: (val: number) => string;
}

export const Homepage: React.FC<HomepageProps> = ({
  products,
  onNavigate,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
  displayPrice,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Audio Perfection Redefined",
      subtitle: "Aura Acoustics SonicPro Ultra ANC",
      description: "60 hours of play time, beryllium drivers, and hybrid ANC.",
      mrp: "$399.00",
      price: "$299.00",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAwPGfoStv1Npa06vt-aN1nhIQD8fcpCf2IyfS3pCygeq6VYlN-V3lm8w5HEZLAyGaCFkdlneutkOOl0MwwBFjQMFr89G8TyrOVc5aAiRSq0HdTOfkZUN4MBP59AKgoyqmOtssE_8zX3tFiyiLL85MKQfGlExbEsE8W4udQ2Um6CTObGPar9wjlzv1viBKwGxjl9pWA2sMFOMvdhG5HTV5rezK0slZ_ERRjtaDeuXhIabkiIpP7_xBn9dlljWM82-rEG9hpR60-ofJP",
      productId: "sonicpro-ultra-anc",
      bgColor: "bg-slate-900 border-zinc-800",
    },
    {
      title: "Customized Comfort Acoustics",
      subtitle: "Bose QuietComfort Ultra Series",
      description: "Revolutionary spatial audio streams that adapt to your ear shapes.",
      mrp: "$299.00",
      price: "$249.00",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDw4KxZwcfeBgzi8Kb2fTdWocMozFcpDGhQABfBzb2MKKu1S0lukAQm83Oi5iPROcU-9g2M68c5xJj96YqpeDPpI-ZCu7P4zmHR02EoxCB70mz1kALB1AdC5g8QXum8X9N2EjQ4maSbewlypqeMH3DtlGcdF10R4poUR3cu5-eMPWfmhIyjlCknDwkgiIkgUkCcS9StSI8Urs2FO4zf8AFuVrfdGIWWwxkJYdv2KtXcHz-Cu4LINTkOXQxFRJpx1HqeMZ-zGF3L7WPV",
      productId: "bose-qc-ultra",
      bgColor: "bg-neutral-900 border-neutral-850",
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const bestSellers = products.filter((p) => p.isBestseller || p.rating >= 4.7);
  const lightningDeals = products.filter((p) => p.discountPercent >= 20);

  const categories = [
    { name: "Over-Ear Audio", id: "audio", count: products.filter(p => p.categorySlug === "audio").length, icon: "🎧" },
    { name: "Smart Wearables", id: "wearables", count: products.filter(p => p.categorySlug === "wearables").length, icon: "⌚" },
    { name: "Gear Accessories", id: "accessories", count: products.filter(p => p.categorySlug === "accessories").length, icon: "🪵" }
  ];

  const brandSpots = [
    { name: "Bose", tag: "Spatial Precision", logo: "bose" },
    { name: "Sony", tag: "Intelligence ANC", logo: "sony" },
    { name: "JBL", tag: "Pure Bass Signature", logo: "jbl" },
    { name: "Aura Acoustics", tag: "Acoustical Premium", logo: "aura" },
    { name: "Sennheiser", tag: "Studio Reference", logo: "sennheiser" }
  ];

  return (
    <div className="font-sans min-h-screen bg-slate-50 dark:bg-zinc-950 pb-16 space-y-12">
      {/* Dynamic Billboard Carousel */}
      <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 pt-6 select-none" id="hero-billboard-section">
        <div className="overflow-hidden rounded-3xl relative min-h-[560px] sm:min-h-[500px] md:min-h-[460px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.5 }}
              className={`absolute inset-0 w-full h-full flex flex-col md:flex-row items-center p-6 sm:p-10 md:p-16 gap-6 md:gap-8 justify-between text-white ${slides[currentSlide].bgColor} border shadow-2xl`}
            >
              {/* Text Specs */}
              <div className="flex-1 text-left max-w-lg space-y-4">
                <span className="inline-flex items-center gap-1 bg-indigo-600/35 text-indigo-300 font-bold tracking-widest text-[10px] uppercase p-1.5 px-3 rounded-full border border-indigo-500/20">
                  ⚡ HIGHLIGHT SPOTLIGHT OF THE MONTH
                </span>
                <h1 className="font-extrabold text-3xl sm:text-4xl md:text-5xl leading-tight tracking-tight text-white">
                  {slides[currentSlide].title}
                </h1>
                <p className="font-medium text-slate-350 text-sm">{slides[currentSlide].subtitle}</p>
                <p className="text-slate-400 text-xs leading-relaxed max-w-md">{slides[currentSlide].description}</p>
                <div className="flex items-center gap-4 py-2 border-t border-slate-800/60 max-w-xs mt-4">
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase font-bold">Offer price</span>
                    <span className="text-xl font-extrabold text-amber-400 block">{slides[currentSlide].price}</span>
                  </div>
                  <div className="border-l border-slate-700/60 pl-4">
                    <span className="text-[10px] text-slate-500 block uppercase font-bold">Standard MRP</span>
                    <span className="text-xs line-through text-slate-400 block">{slides[currentSlide].mrp}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    onClick={() => onNavigate(`product/${slides[currentSlide].productId}`)}
                    className="bg-white hover:bg-slate-100 text-slate-900 font-extrabold text-xs h-11 px-6 rounded-xl transition-colors cursor-pointer flex items-center gap-1.5 shadow-lg"
                    id={`hero-cta-view-${slides[currentSlide].productId}`}
                  >
                    Configure Variant
                    <ArrowRight className="w-4 h-4 text-slate-900" />
                  </button>
                  <button
                    onClick={() => onNavigate("category/audio")}
                    className="bg-transparent hover:bg-white/10 text-white font-bold border border-white/20 text-xs h-11 px-5 rounded-xl transition-all cursor-pointer"
                  >
                    See Full Range
                  </button>
                </div>
              </div>

              {/* Layout Graphic */}
              <div className="flex-shrink-0 w-44 h-44 sm:w-60 sm:h-60 md:w-80 md:h-80 relative flex items-center justify-center">
                <div className="absolute inset-0 bg-indigo-500/10 blur-3xl rounded-full" />
                <img
                  src={slides[currentSlide].image}
                  alt={slides[currentSlide].subtitle}
                  className="w-full h-full object-cover rounded-2xl relative hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Steppers */}
          <button
            onClick={handlePrevSlide}
            className="absolute left-4 w-10 h-10 bg-black/45 hover:bg-black/60 rounded-full flex items-center justify-center text-white cursor-pointer select-none"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNextSlide}
            className="absolute right-4 w-10 h-10 bg-black/45 hover:bg-black/60 rounded-full flex items-center justify-center text-white cursor-pointer select-none"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Structured Category Hub Buttons */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6" id="category-hub-section">
        <div className="flex justify-between items-center mb-6">
          <div className="text-left">
            <span className="text-[10px] font-black text-indigo-600 block tracking-widest uppercase">DISCOVER BRANDS</span>
            <h2 className="text-lg sm:text-xl font-bold text-slate-930 dark:text-zinc-100 flex items-center gap-1.5">
              Browse Audio Categories
            </h2>
          </div>
          <button
            onClick={() => onNavigate("category/audio")}
            className="text-xs font-bold text-indigo-650 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
          >
            See All Catalog &rarr;
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              onClick={() => onNavigate(`category/${cat.id}`)}
              className="bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 p-5 rounded-2xl flex justify-between items-center hover:shadow-lg hover:border-indigo-200/80 cursor-pointer select-none group transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl bg-slate-50 dark:bg-zinc-800 p-2.5 rounded-xl group-hover:scale-110 transition-transform">
                  {cat.icon}
                </span>
                <div className="text-left">
                  <h3 className="font-extrabold text-slate-900 dark:text-zinc-100 text-sm group-hover:text-indigo-650 transition-colors">
                    {cat.name}
                  </h3>
                  <span className="text-[11px] text-slate-400">{cat.count} Available Products</span>
                </div>
              </div>
              <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-zinc-800 flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </section>



      {/* Custom Bestsellers Scroll Carousel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6" id="bestsellers-carousel-section">
        <div className="flex justify-between items-end mb-6">
          <div className="text-left">
            <span className="text-[10px] font-black text-indigo-600 block tracking-widest uppercase flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-amber-500" />
              SPOTLIGHT HOTLIST
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-zinc-100">
              High-Rating Best Sellers
            </h2>
          </div>
          <button
            onClick={() => onNavigate("category/audio")}
            className="text-xs font-bold text-indigo-650 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer animate-pulse"
          >
            All headphones &rarr;
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {bestSellers.slice(0, 4).map((prod) => {
            const isWishlisted = wishlistIds.includes(prod.id);
            return (
              <div
                key={prod.id}
                className="bg-white dark:bg-zinc-900 border border-slate-200/70 dark:border-zinc-800 rounded-2xl overflow-hidden group shadow-xs hover:shadow-lg hover:border-indigo-200/50 dark:hover:border-zinc-700/60 flex flex-col justify-between p-4 relative transition-all text-xs"
                id={`bestseller-card-${prod.id}`}
              >
                {/* Wishlist floating toggle */}
                <button
                  onClick={() => onToggleWishlist(prod)}
                  className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/80 backdrop-blur-xs dark:bg-zinc-950/80 shadow-md border border-slate-200/20 flex items-center justify-center text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
                  title="Toggle wishlist item"
                  aria-label="Wishlist heart trigger"
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? "fill-rose-500 text-rose-500" : ""}`} />
                </button>

                {/* Bestseller banner tag */}
                {prod.isBestseller && (
                  <span className="absolute top-3 left-3 z-10 bg-amber-500 text-zinc-950 font-extrabold text-[9px] uppercase tracking-wide px-2 py-0.5 rounded shadow-sm">
                    BESTSELLER
                  </span>
                )}

                {/* Cover Thumbnail */}
                <div
                  onClick={() => onNavigate(`product/${prod.id}`)}
                  className="w-full aspect-square bg-slate-50 dark:bg-zinc-800/20 rounded-xl overflow-hidden mb-4 cursor-pointer relative"
                >
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>

                {/* Info and action */}
                <div className="text-left flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 mb-1.5 select-none">
                      <span className="inline-block text-[9px] uppercase tracking-wider text-indigo-650 bg-indigo-50 dark:bg-indigo-950/40 p-0.5 px-2 rounded-md font-bold">
                        {prod.brand}
                      </span>
                      <div className="flex items-center text-amber-500 font-bold text-[10px]">
                        <Star className="w-3 h-3 fill-amber-500 mr-0.5" />
                        {prod.rating}
                      </div>
                    </div>
                    <h3
                      onClick={() => onNavigate(`product/${prod.id}`)}
                      className="font-bold text-slate-900 dark:text-zinc-150 text-xs sm:text-xs leading-snug hover:text-indigo-650 dark:hover:text-indigo-400 cursor-pointer truncate-2-lines min-h-[36px]"
                    >
                      {prod.name}
                    </h3>
                  </div>

                  <div className="mt-4">
                    {/* Prices */}
                    <div className="flex items-end gap-2 mb-3">
                      <span className="text-sm font-extrabold text-slate-900 dark:text-zinc-100">
                        {displayPrice(prod.price)}
                      </span>
                      {prod.discountPercent > 0 && (
                        <>
                          <span className="text-[10px] line-through text-slate-400">
                            {displayPrice(prod.mrp)}
                          </span>
                          <span className="text-[10px] text-rose-500 font-extrabold">
                            ({prod.discountPercent}% OFF)
                          </span>
                        </>
                      )}
                    </div>

                    {/* CTA button */}
                    {prod.stock === 0 ? (
                      <button
                        disabled
                        className="w-full h-9 bg-slate-100 dark:bg-zinc-800 text-slate-400 rounded-lg text-[11px] font-bold cursor-not-allowed"
                      >
                        Out of Stock
                      </button>
                    ) : (
                      <button
                        onClick={() => onAddToCart(prod, prod.colors[0].name, 1, prod.configs?.[0] || "Acoustic Standard Edition")}
                        className="w-full h-9 bg-primary dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 text-white font-bold text-[11px] rounded-lg cursor-pointer hover:bg-slate-800 transition-colors flex items-center justify-center gap-1 shadow-sm"
                        id={`bestseller-add-to-cart-${prod.id}`}
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        Add to Cart
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Brand Spotlights list */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6" id="brand-spotlights-section">
        <div className="bg-slate-100 dark:bg-zinc-900/50 border border-slate-200/50 dark:border-zinc-800/80 rounded-3xl p-6 select-none">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div className="text-left">
              <span className="text-[10px] font-black text-indigo-650 block tracking-widest uppercase">AUDIO HOTSPOTS</span>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Acoustic Brand Spotlights</h2>
            </div>
            <p className="text-slate-400 text-xs max-w-md text-left leading-snug">
              Access curated firmware integrations, custom audio drivers, and manufacturer warranties by shopping through our official brand gates.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {brandSpots.map((brand, idx) => (
              <div
                key={idx}
                onClick={() => onNavigate(`category/audio?brand=${brand.name}`)}
                className="bg-white dark:bg-zinc-900 border border-slate-200/40 dark:border-zinc-800/60 p-4 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-indigo-305 hover:shadow-md transition-all text-center group"
              >
                <span className="font-black text-sm text-slate-800 dark:text-zinc-100 tracking-wider group-hover:text-indigo-650 transition-colors">
                  {brand.name}
                </span>
                <span className="text-[9px] text-slate-400 block mt-1 uppercase font-semibold">{brand.tag}</span>
                <div className="mt-3 flex items-center text-[10px] font-bold text-indigo-600 dark:text-indigo-400 gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  Enter Shop &rarr;
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
