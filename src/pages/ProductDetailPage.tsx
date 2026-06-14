import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
  ShoppingCart,
  Heart,
  TrendingDown,
  Info,
  ChevronDown,
  ChevronUp,
  Award,
  CircleAlert,
  Sparkles,
  Check,
  MessageSquare,
  BookmarkCheck
} from "lucide-react";
import { Product, CartItem } from "../types";
import { MOCK_PRODUCTS } from "../data";

interface ProductDetailPageProps {
  product: Product;
  onNavigate: (route: string) => void;
  onAddToCart: (prod: Product, color: string, qty: number, config: string) => void;
  onToggleWishlist: (prod: Product) => void;
  wishlistIds: string[];
  displayPrice: (val: number) => string;
  showToast: (msg: string, type?: "success" | "info" | "warning" | "error") => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  onNavigate,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
  displayPrice,
  showToast,
}) => {
  const [activeImage, setActiveImage] = useState<string>(product.image);
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0].name);
  const [selectedConfig, setSelectedConfig] = useState<string>(product.configs?.[0] || "Acoustic Standard Edition");
  const [selectedQty, setSelectedQty] = useState<number>(1);

  // Bundle offer states
  const [includeBundle, setIncludeBundle] = useState<boolean>(true);
  const bundleProduct = MOCK_PRODUCTS.find((p) => p.id === "walnut-headphone-stand") || MOCK_PRODUCTS[MOCK_PRODUCTS.length - 1];

  // Reviews submission
  const [showReviewModal, setShowReviewModal] = useState<boolean>(false);
  const [newRating, setNewRating] = useState<number>(5);
  const [newHeadline, setNewHeadline] = useState<string>("");
  const [newReviewBody, setNewReviewBody] = useState<string>("");
  const [reviewsList, setReviewsList] = useState([
    { author: "Vikram S.", rating: 5, date: "May 20, 2026", verified: true, headline: "Absolute Acoustic Perfection!", body: "The active noise cancellation is superior, completely silencing aircraft murmurs. Bass is deep without clouding high overtones." },
    { author: "Nisha M.", rating: 4, date: "April 14, 2026", verified: true, headline: "Ultra comfortable, battery life is real", body: "Wore this for an international flight and felt practically zero headband squeeze. Battery is at 80% after many days." }
  ]);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHeadline.trim() || !newReviewBody.trim()) return;

    setReviewsList((prev) => [
      {
        author: "You (Authorized verification)",
        rating: newRating,
        date: "Just now",
        verified: true,
        headline: newHeadline,
        body: newReviewBody,
      },
      ...prev,
    ]);
    setShowReviewModal(false);
    setNewHeadline("");
    setNewReviewBody("");
    showToast("Your verified acoustic review has been added to the catalog analytics matrix!", "success");
  };

  const handleAddWithBundle = () => {
    onAddToCart(product, selectedColor, selectedQty, selectedConfig);
    if (includeBundle) {
      onAddToCart(bundleProduct, bundleProduct.colors[0].name, 1, "Acoustic Standard Edition");
      showToast(`Added ${product.name} + accessory bundle to your active cart!`, "success");
    } else {
      showToast(`Added ${product.name} to your active cart!`, "success");
    }
  };

  const isWishlisted = wishlistIds.includes(product.id);

  // Price fluctuates analytics mock chart coordinates
  const priceHistory = [
    { label: "Mar", val: product.price + 45 },
    { label: "Apr", val: product.price + 20 },
    { label: "May", val: product.price + 10 },
    { label: "Jun (Current)", val: product.price }
  ];

  return (
    <div className="font-sans bg-slate-50 dark:bg-zinc-950 pb-20 select-none">
      {/* Primary Breadcrumbs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between text-[11px] text-slate-400 select-none">
        <div className="flex gap-2">
          <button onClick={() => onNavigate("home")} className="hover:text-indigo-600 hover:underline cursor-pointer">Explore Home</button>
          <span>/</span>
          <button onClick={() => onNavigate(`category/${product.categorySlug}`)} className="hover:text-indigo-600 hover:underline cursor-pointer">{product.category}</button>
          <span>/</span>
          <span className="text-slate-650 dark:text-zinc-200 font-bold truncate max-w-[200px]">{product.name}</span>
        </div>
        <span className="font-mono text-zinc-500 text-[10px]">SKU: {product.id.toUpperCase()}-2026</span>
      </section>

      {/* Main product presentation splitter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 text-left">
        {/* Images thumbnails left */}
        <div className="space-y-4">
          <div className="w-full aspect-square md:aspect-4/3 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl overflow-hidden p-6 flex items-center justify-center relative shadow-sm">
            <img
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-cover rounded-xl transition-all hover:scale-105 duration-300"
            />
            {product.discountPercent > 0 && (
              <span className="absolute top-4 left-4 bg-rose-500 text-white text-[10px] font-black uppercase px-2.5 py-1 rounded shadow-md">
                SAVE {product.discountPercent}% OFF
              </span>
            )}
          </div>

          {/* Miniature sub-images */}
          <div className="flex gap-3 overflow-x-auto py-1 hide-scrollbar">
            {(product.images && product.images.length > 0 ? product.images : [product.image]).map((imgSrc, idx) => (
              <button
                key={idx}
                onMouseEnter={() => setActiveImage(imgSrc)}
                onClick={() => setActiveImage(imgSrc)}
                className={`w-18 h-18 rounded-lg overflow-hidden flex-shrink-0 bg-white dark:bg-zinc-900 p-1 border transition-all cursor-pointer ${
                  activeImage === imgSrc ? "border-indigo-600 scale-[1.03] ring-1 ring-primary" : "border-slate-200 hover:border-slate-350"
                }`}
              >
                <img src={imgSrc} alt="specifications thumbnail" className="w-full h-full object-cover rounded" />
              </button>
            ))}
          </div>

          {/* Historical price fluctuating SVG graph */}
          <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl p-5 shadow-xs">
            <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 block tracking-widest uppercase mb-1.5 flex items-center gap-1">
              <TrendingDown className="w-4 h-4 text-emerald-500" />
              Live Price Tracking Matrix (LTD Deal Price)
            </span>
            <p className="text-[11px] text-slate-400 leading-tight mb-4">
              Our dynamic algorithm aggregates acoustic prices. Currently, you are buying at the **absolute 90-day historic low point**!
            </p>
            {/* Simple SVG Graph */}
            <div className="h-28 w-full bg-slate-50 dark:bg-zinc-950 rounded-xl p-2.5 relative flex items-end justify-between overflow-hidden">
              {/* Backing grids */}
              <div className="absolute inset-0 flex flex-col justify-between p-2 py-4 opacity-5 pointer-events-none">
                <div className="h-px bg-slate-450 w-full" />
                <div className="h-px bg-slate-450 w-full" />
                <div className="h-px bg-slate-450 w-full" />
              </div>
              
              {/* Coordinates line drawing */}
              <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                <path
                  d="M 10 70 L 90 50 L 170 30 L 250 80"
                  fill="none"
                  className="stroke-emerald-500 stroke-2"
                />
              </svg>

              {priceHistory.map((pt, index) => {
                const percentHeight = ((pt.val - 200) / 250) * 100; // Mock scale height
                return (
                  <div key={index} className="flex flex-col items-center z-10 w-1/4">
                    <span className="font-extrabold text-[10px] text-slate-700 dark:text-zinc-200 block mb-1">
                      ${pt.val.toFixed(0)}
                    </span>
                    <div className="w-2.5 h-2.5 rounded-full border-2 border-white dark:border-zinc-900 bg-emerald-500" />
                    <span className="text-[9px] text-slate-400 font-bold block mt-1.5">{pt.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Configurations column right */}
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1 text-[10px] font-black text-indigo-600 block uppercase p-1 px-2.5 bg-indigo-50 dark:bg-indigo-950/40 rounded-md border border-indigo-200/10">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Authorized ShopSmart Listing
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-zinc-100 leading-snug">
              {product.name}
            </h1>
            <div className="flex items-center gap-4 text-xs font-bold select-none">
              <span className="text-slate-450 block truncate">Brand: <span className="text-slate-700 dark:text-zinc-200 font-extrabold">{product.brand}</span></span>
              <span className="text-slate-300">|</span>
              <div className="flex items-center text-amber-500">
                <Star className="w-4 h-4 fill-amber-500 mr-0.5" />
                {product.rating} ({product.reviewCount} verified reviews)
              </div>
            </div>
          </div>

          {/* Pricing parameters block */}
          <div className="bg-slate-100/60 dark:bg-zinc-900/50 border border-slate-205/60 dark:border-zinc-800 rounded-2xl p-5 select-none-item relative">
            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-extrabold text-slate-905 dark:text-zinc-100">
                {displayPrice(product.price)}
              </span>
              {product.discountPercent > 0 && (
                <>
                  <span className="text-xs line-through text-slate-400">{displayPrice(product.mrp)}</span>
                  <span className="text-xs text-rose-500 font-black">({product.discountPercent}% Off)</span>
                </>
              )}
            </div>
            
            {/* Stock Countdown Alert widget */}
            <div className="mt-3.5 pt-3 border-t border-slate-200/40">
              {product.stock === 0 ? (
                <div className="flex items-center gap-1.5 text-red-500 font-extrabold text-xs">
                  <CircleAlert className="w-4 h-4" />
                  <span>Out of stock - Check alternative models or check back next week</span>
                </div>
              ) : product.stock <= 5 ? (
                <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-black text-xs animate-pulse">
                  <div className="w-1.5 h-1.5 bg-rose-605 rounded-full" />
                  <span>Only {product.stock} units left in stock - Checkout immediately!</span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold text-xs">
                  <Check className="w-4 h-4" />
                  <span>Verified stock in HSR logistics center (Ships in 24 hours)</span>
                </div>
              )}
            </div>
          </div>

          {/* Variant selections */}
          <div className="space-y-4 pt-2">
            {/* Color variants option circles */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[10px] tracking-wider font-extrabold text-slate-400 uppercase">
                <span>Configure Housing Color</span>
                <span className="text-slate-800 dark:text-zinc-200 font-black">{selectedColor}</span>
              </div>
              <div className="flex gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c.name)}
                    className={`h-10 px-3.5 rounded-lg border text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                      selectedColor === c.name
                        ? "border-indigo-600 bg-indigo-50/20 text-indigo-700 font-bold"
                        : "border-slate-200 dark:border-zinc-800 hover:bg-slate-50 text-slate-650"
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full border border-white/20" style={{ backgroundColor: c.hex }} />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            {/* RAM/Memory or accessory bundling Option selections */}
            {product.configs && (
              <div className="space-y-2">
                <span className="text-[10px] tracking-wider font-extrabold text-slate-400 uppercase block">Select Driver Package Spec</span>
                <div className="grid grid-cols-1 gap-2">
                  {product.configs.map((configOpt) => (
                    <button
                      key={configOpt}
                      onClick={() => setSelectedConfig(configOpt)}
                      className={`w-full p-3 rounded-xl border text-xs font-semibold select-none flex justify-between items-center transition-all cursor-pointer ${
                        selectedConfig === configOpt
                          ? "border-indigo-650 bg-indigo-55/10 text-indigo-700 font-extrabold"
                          : "border-slate-200 dark:border-zinc-800 text-slate-650"
                      }`}
                    >
                      <span>{configOpt}</span>
                      {selectedConfig === configOpt && (
                        <div className="w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                          <Check className="w-2.5 h-2.5" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Qty and Actions bar */}
            <div className="flex gap-4 items-center pt-2">
              <div className="space-y-2 flex-grow-0">
                <span className="text-[10px] tracking-wider font-extrabold text-slate-400 uppercase block">Billing Volume</span>
                <div className="flex items-center border border-slate-200 dark:border-zinc-750 rounded-xl h-11 bg-white dark:bg-zinc-800 overflow-hidden">
                  <button
                    onClick={() => setSelectedQty((q) => Math.max(1, q - 1))}
                    className="w-10 h-full flex items-center justify-center hover:bg-slate-50 text-slate-500 font-extrabold"
                    aria-label="Reduce"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-bold text-xs">{selectedQty}</span>
                  <button
                    onClick={() => setSelectedQty((q) => q + 1)}
                    className="w-10 h-full flex items-center justify-center hover:bg-slate-50 text-slate-500 font-extrabold"
                    aria-label="Increase"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex-grow space-y-2">
                <span className="text-[10px] text-transparent block pointer-events-none">Gap</span>
                <div className="flex gap-2.5">
                  <button
                    onClick={handleAddWithBundle}
                    disabled={product.stock === 0}
                    className="h-11 flex-grow bg-primary hover:bg-slate-800 text-white dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 font-extrabold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                    id="pdp-add-to-cart-btn"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Combine & Collect Item
                  </button>
                  <button
                    onClick={() => onToggleWishlist(product)}
                    className="w-11 h-11 border border-slate-200 dark:border-zinc-750 hover:bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 hover:text-rose-500 cursor-pointer"
                    title="Toggle save wishlist"
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? "fill-rose-500 text-rose-500" : ""}`} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Guarantee specs cards */}
          <div className="grid grid-cols-3 gap-3 border-t border-slate-200/50 dark:border-zinc-801 pt-4 select-none-card">
            <div className="bg-slate-100/40 dark:bg-zinc-900/30 p-3 rounded-xl text-center flex flex-col items-center">
              <Truck className="w-5 h-5 text-indigo-600 mb-1.5" />
              <span className="font-extrabold text-[10px] text-slate-900 dark:text-zinc-100 block">Fast Courier Delivery</span>
              <span className="text-[9px] text-slate-400">Free 3-5 days standard shipping</span>
            </div>
            <div className="bg-slate-100/40 dark:bg-zinc-900/30 p-3 rounded-xl text-center flex flex-col items-center">
              <RotateCcw className="w-5 h-5 text-indigo-600 mb-1.5" />
              <span className="font-extrabold text-[10px] text-slate-900 dark:text-zinc-100 block">30-day Protection</span>
              <span className="text-[9px] text-slate-400">Frictionless returns countdown</span>
            </div>
            <div className="bg-slate-100/40 dark:bg-zinc-900/30 p-3 rounded-xl text-center flex flex-col items-center">
              <ShieldCheck className="w-5 h-5 text-indigo-600 mb-1.5" />
              <span className="font-extrabold text-[10px] text-slate-900 dark:text-zinc-100 block">Verified Warranties</span>
              <span className="text-[9px] text-slate-400">{product.warranty.split(" ")[0]} Year brand covers</span>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently bought together accessory bundles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 text-left" id="pdp-bundle-offer">
        <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm select-none">
          <h3 className="font-extrabold text-sm text-slate-900 dark:text-zinc-100 flex items-center gap-1.5 mb-4">
            <Award className="w-4 h-4 text-orange-500" />
            Frequently Bought Together Bundle Promotion
          </h3>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="flex items-center gap-4 flex-wrap">
              {/* Primary */}
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-lg bg-slate-50 border p-1 overflow-hidden flex-shrink-0">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="text-left w-36 overflow-hidden">
                  <span className="font-extrabold text-[11px] block truncate">{product.name}</span>
                  <span className="text-slate-400 font-bold block text-[10px]">${product.price.toFixed(2)}</span>
                </div>
              </div>

              <span className="font-extrabold text-slate-400 text-sm font-sans">+</span>

              {/* Bundle Accessory */}
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-lg bg-slate-50 border p-1 overflow-hidden flex-shrink-0">
                  <img src={bundleProduct.image} alt={bundleProduct.name} className="w-full h-full object-cover" />
                </div>
                <div className="text-left w-36 overflow-hidden">
                  <span className="font-extrabold text-[11px] block truncate">{bundleProduct.name}</span>
                  <span className="text-slate-400 font-bold block text-[10px]">${bundleProduct.price.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Checkboxes combine */}
            <div className="border-t sm:border-t-0 sm:border-l border-slate-200/60 dark:border-zinc-800/80 pt-4 sm:pt-0 sm:pl-6 text-left flex-grow flex justify-between items-center w-full sm:w-auto">
              <div>
                <label className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={includeBundle}
                    onChange={(e) => setIncludeBundle(e.target.checked)}
                    className="w-4 h-4 rounded text-indigo-600 border-slate-200"
                  />
                  <span>Bundle both Acoustic devices with 15% bundled savings!</span>
                </label>
                <div className="flex items-baseline gap-2 mt-2 font-mono text-[11px]">
                  <span className="text-slate-400 uppercase font-sans font-bold">Combined price:</span>
                  <span className="font-black text-slate-900 dark:text-zinc-150 text-sm">
                    ${(product.price + (includeBundle ? bundleProduct.price : 0)).toFixed(2)}
                  </span>
                </div>
              </div>
              <button
                maxLength={undefined}
                onClick={handleAddWithBundle}
                className="bg-indigo-600 hover:bg-slate-800 text-white font-extrabold text-xs h-10 px-5 rounded-xl cursor-pointer shadow flex items-center gap-1 flex-shrink-0"
              >
                Add Combined Bundle
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews, Sentiment Indicators, write-a-review split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 text-left" id="pdp-reviews-split-section">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Sentiment analytic card */}
          <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl p-6 shadow-xs select-none space-y-4">
            <h3 className="font-extrabold text-slate-900 dark:text-zinc-100 text-sm">Verified Customer Sentiment Analysis</h3>
            
            <div className="flex items-center gap-4">
              <span className="font-black text-3xl text-slate-900 dark:text-zinc-100 block">4.8</span>
              <div>
                <div className="flex items-center text-amber-500 font-bold text-xs mb-1">
                  <Star className="w-4.5 h-4.5 fill-amber-500 mr-0.5" />
                  <Star className="w-4.5 h-4.5 fill-amber-500 mr-0.5" />
                  <Star className="w-4.5 h-4.5 fill-amber-500 mr-0.5" />
                  <Star className="w-4.5 h-4.5 fill-amber-500 mr-0.5" />
                  <Star className="w-4.5 h-4.5 fill-slate-200" />
                </div>
                <span className="text-[11px] text-slate-400 font-semibold block">Based on 1,245 global verified ratings</span>
              </div>
            </div>

            {/* Stars split */}
            <div className="space-y-2 pt-2 text-[11px]">
              <div className="flex items-center justify-between font-semibold">
                <span className="w-12 text-slate-400">5 star</span>
                <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden mx-3">
                  <div className="bg-amber-500 h-full w-[85%]" />
                </div>
                <span className="w-6 text-right">85%</span>
              </div>
              <div className="flex items-center justify-between font-semibold">
                <span className="w-12 text-slate-400">4 star</span>
                <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden mx-3">
                  <div className="bg-amber-500 h-full w-[10%]" />
                </div>
                <span className="w-6 text-right">10%</span>
              </div>
              <div className="flex items-center justify-between font-semibold">
                <span className="w-12 text-slate-400">3 star</span>
                <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden mx-3">
                  <div className="bg-amber-500 h-full w-[3%]" />
                </div>
                <span className="w-6 text-right">3%</span>
              </div>
              <div className="flex items-center justify-between font-semibold flex-wrap">
                <span className="w-12 text-slate-400">2 star / 1 star</span>
                <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden mx-3">
                  <div className="bg-amber-500 h-full w-[2%" />
                </div>
                <span className="w-6 text-right">2%</span>
              </div>
            </div>

            <div className="h-px bg-slate-100 dark:bg-zinc-800" />
            <button
              onClick={() => setShowReviewModal(true)}
              className="w-full h-10 border border-indigo-600 hover:bg-slate-50 text-indigo-700 font-extrabold rounded-xl text-center block transition-colors cursor-pointer"
              id="write-review-btn"
            >
              Write verified purchase review
            </button>
          </div>

          {/* List of comments */}
          <div className="md:col-span-2 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2 flex items-center gap-1.5 select-none animate-pulse">
              <MessageSquare className="w-4 h-4 text-indigo-500" />
              Verified Transaction Reviews
            </span>
            {reviewsList.map((rev, index) => (
              <div key={index} className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-805 rounded-2xl p-5 shadow-xs">
                <div className="flex justify-between items-start mb-2.5">
                  <div>
                    <span className="font-extrabold text-slate-900 dark:text-zinc-100 block">{rev.headline}</span>
                    <div className="flex items-center text-amber-500 font-bold mt-1 text-[10px]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`w-3.5 h-3.5 ${i < rev.rating ? "fill-amber-500 text-amber-500" : "text-slate-100"}`} />
                      ))}
                      <span className="text-[10px] text-slate-400 ml-2 font-semibold">{rev.date} • Verified buyer</span>
                    </div>
                  </div>
                  <span className="font-semibold text-slate-500 text-[10px]">{rev.author}</span>
                </div>
                <p className="text-slate-550 dark:text-zinc-400 leading-relaxed text-xs">{rev.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Write a review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 bg-primary/40 dark:bg-zinc-950/60 z-[150] flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl p-6 max-w-md w-full shadow-3xl text-xs text-left text-slate-700 dark:text-zinc-300">
            <form onSubmit={handleAddReview} className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-black text-indigo-650 block uppercase tracking-widest">FEEDBACK SUBMISSION</span>
                  <h3 className="font-extrabold text-amber-550 text-sm leading-tight mt-1">Review your sound purchase</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowReviewModal(false)}
                  className="p-1 border border-slate-100 hover:bg-slate-50 rounded-full"
                >
                  Close
                </button>
              </div>

              {/* Star rating selection */}
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Star review score</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setNewRating(s)}
                      className="p-1 focus:outline-none cursor-pointer"
                    >
                      <Star className={`w-6 h-6 ${s <= newRating ? "fill-amber-505 text-amber-500" : "text-slate-200"}`} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Headline */}
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Headline</label>
                <input
                  type="text"
                  required
                  value={newHeadline}
                  onChange={(e) => setNewHeadline(e.target.value)}
                  placeholder="e.g. Magnificent active noise reduction!"
                  className="w-full h-11 px-3 border border-slate-200 dark:border-zinc-700 rounded-xl bg-slate-50 dark:bg-zinc-800 text-slate-800 dark:text-zinc-200 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-primary text-xs font-semibold"
                />
              </div>

              {/* Body */}
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Detailed evaluation</label>
                <textarea
                  required
                  rows={4}
                  value={newReviewBody}
                  onChange={(e) => setNewReviewBody(e.target.value)}
                  placeholder="Tell customers about build materials, audio clarity, head clamping, battery..."
                  className="w-full p-3 border border-slate-200 dark:border-zinc-700/80 rounded-xl bg-slate-50 dark:bg-zinc-800 text-slate-850 dark:text-zinc-250 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-primary text-xs leading-relaxed"
                />
              </div>

              {/* CTA button */}
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-slate-800 text-white font-extrabold h-11 rounded-xl cursor-safe flex items-center justify-center gap-1.5 transition-all"
              >
                <BookmarkCheck className="w-4 h-4" />
                Publish Authorized review
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
