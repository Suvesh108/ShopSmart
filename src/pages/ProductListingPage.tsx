import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Filter,
  Grid,
  List,
  ChevronDown,
  Star,
  Sparkles,
  Heart,
  ShoppingCart,
  CheckCircle,
  Eye,
  Columns2,
  X,
  Plus,
  Minus,
  Check,
  RotateCcw
} from "lucide-react";
import { Product } from "../types";

interface ProductListingPageProps {
  products: Product[];
  initialCategory?: string;
  initialQuery?: string;
  onNavigate: (route: string) => void;
  onAddToCart: (prod: Product, color: string, qty: number, config: string) => void;
  onToggleWishlist: (prod: Product) => void;
  wishlistIds: string[];
  displayPrice: (val: number) => string;
}

export const ProductListingPage: React.FC<ProductListingPageProps> = ({
  products,
  initialCategory,
  initialQuery,
  onNavigate,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
  displayPrice,
}) => {
  // Filters State
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [priceMax, setPriceMax] = useState<number>(400);
  const [onlyInStock, setOnlyInStock] = useState<boolean>(false);
  
  // Layout and sorting
  const [isGridView, setIsGridView] = useState<boolean>(true);
  const [sortBy, setSortBy] = useState<string>("featured");

  // Quick view drawer state
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [qvColor, setQvColor] = useState<string>("");
  const [qvQty, setQvQty] = useState<number>(1);
  const [qvConfig, setQvConfig] = useState<string>("");

  // Comparison list state
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [showComparisonModal, setShowComparisonModal] = useState<boolean>(false);

  // Extract all available brands
  const allBrands = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.brand)));
  }, [products]);

  // Filter & Sort Logic
  const processedProducts = useMemo(() => {
    let result = [...products];

    // Filter by Category path
    if (initialCategory && initialCategory !== "all" && initialCategory !== "audio") {
      result = result.filter((p) => p.categorySlug === initialCategory);
    }

    // Filter by Search Query
    if (initialQuery) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(initialQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(initialQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(initialQuery.toLowerCase())
      );
    }

    // Filter by Brands checkbox
    if (selectedBrands.length > 0) {
      result = result.filter((p) => selectedBrands.includes(p.brand));
    }

    // Filter by Minimum cumulative rating
    if (selectedRating !== null) {
      result = result.filter((p) => p.rating >= selectedRating);
    }

    // Filter by Price range max
    result = result.filter((p) => p.price <= priceMax);

    // Filter by Inventory stock
    if (onlyInStock) {
      result = result.filter((p) => p.stock > 0);
    }

    // Sort mappings
    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "discount") {
      result.sort((a, b) => b.discountPercent - a.discountPercent);
    }

    return result;
  }, [initialCategory, initialQuery, selectedBrands, selectedRating, priceMax, onlyInStock, sortBy]);

  const handleBrandToggle = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const handleResetFilters = () => {
    setSelectedBrands([]);
    setSelectedRating(null);
    setPriceMax(400);
    setOnlyInStock(false);
    setSortBy("featured");
  };

  const triggerQuickView = (prod: Product) => {
    setQuickViewProduct(prod);
    setQvColor(prod.colors[0].name);
    setQvQty(1);
    setQvConfig(prod.configs?.[0] || "Acoustic Standard Edition");
  };

  const handleToggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        return prev; // limit to 3 products
      }
      return [...prev, id];
    });
  };

  const compareProducts = useMemo(() => {
    return products.filter((p) => compareIds.includes(p.id));
  }, [products, compareIds]);

  return (
    <div className="font-sans min-h-screen bg-slate-50 dark:bg-zinc-950 pb-16">
      {/* Title block */}
      <section className="bg-white dark:bg-zinc-900 border-b border-slate-205 dark:border-zinc-800 p-6 md:p-10 select-none text-left">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] uppercase tracking-widest font-black text-indigo-600 block">SHOP SMART CATALOG</span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-zinc-100 flex items-center gap-2 mt-1">
              {initialQuery ? `Search Results for "${initialQuery}"` : "Audio Headsets & Accessories"}
              <span className="text-xs bg-slate-100 dark:bg-zinc-805 text-slate-500 rounded-full px-3 py-1 font-semibold">
                {processedProducts.length} Products
              </span>
            </h1>
          </div>
          <div className="flex items-center gap-3">
            {/* Visual view togglers */}
            <div className="border border-slate-200 dark:border-zinc-700/60 rounded-lg p-1 flex items-center gap-1 bg-slate-50 dark:bg-zinc-800">
              <button
                onClick={() => setIsGridView(true)}
                className={`p-1.5 rounded transition-all cursor-pointer ${isGridView ? "bg-white dark:bg-zinc-700 shadow-xs text-primary dark:text-zinc-100" : "text-slate-400 hover:text-slate-600"}`}
                title="Grid layout representation"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsGridView(false)}
                className={`p-1.5 rounded transition-all cursor-pointer ${!isGridView ? "bg-white dark:bg-zinc-700 shadow-xs text-primary dark:text-zinc-100" : "text-slate-400 hover:text-slate-600"}`}
                title="List layout rows"
              >
                <List className="w-4 h-4" />
              </button>
            </div>

            {/* Sorters dropdown */}
            <div className="flex items-center gap-2 border border-slate-200 dark:border-zinc-700 p-2 px-3 rounded-lg bg-white dark:bg-zinc-800">
              <span className="text-xs text-slate-400 font-bold">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-xs font-bold text-slate-705 dark:text-zinc-200 focus:outline-none cursor-pointer p-0.5"
              >
                <option value="featured">Featured Spotlights</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated Stars</option>
                <option value="discount">Largest Discount %</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Main filters split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Advanced Multi-axis Sidebar */}
          <aside className="w-full md:w-64 flex-shrink-0 select-none text-left space-y-6" id="catalog-sidebar-filters">
            <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl p-5 shadow-xs">
              <div className="flex justify-between items-center pb-4 border-b border-slate-150 dark:border-zinc-800 mb-4">
                <span className="font-extrabold text-sm text-slate-900 dark:text-zinc-100 flex items-center gap-2">
                  <Filter className="w-4 h-4 text-slate-500" />
                  Apply Filters
                </span>
                <button
                  onClick={handleResetFilters}
                  className="text-[10px] text-indigo-600 hover:underline flex items-center gap-1 font-bold"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset all
                </button>
              </div>

              {/* Price filter slide-bar */}
              <div className="space-y-3 pb-5 border-b border-slate-100 dark:border-zinc-800">
                <span className="text-xs font-extrabold text-slate-800 dark:text-zinc-200 block">Price Ceiling</span>
                <div className="space-y-1">
                  <input
                    type="range"
                    min="10"
                    max="400"
                    step="10"
                    value={priceMax}
                    onChange={(e) => setPriceMax(parseInt(e.target.value, 10))}
                    className="w-full accent-indigo-650"
                  />
                  <div className="flex justify-between items-center text-[11px] text-slate-400 font-bold">
                    <span>$10</span>
                    <span className="text-indigo-650 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 p-1 px-2 rounded">
                      Up to ${priceMax}
                    </span>
                  </div>
                </div>
              </div>

              {/* Brands Checkboxes */}
              <div className="space-y-3 py-5 border-b border-slate-100 dark:border-zinc-800">
                <span className="text-xs font-extrabold text-slate-800 dark:text-zinc-200 block">Official Manufacturers</span>
                <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar pr-1">
                  {allBrands.map((brand) => (
                    <label key={brand} className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-zinc-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand)}
                        onChange={() => handleBrandToggle(brand)}
                        className="w-4 h-4 rounded text-indigo-600 border-slate-200 cursor-pointer"
                      />
                      <span className="font-semibold">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Minimum stars review score limit */}
              <div className="space-y-3 py-5 border-b border-slate-100 dark:border-zinc-800">
                <span className="text-xs font-extrabold text-slate-800 dark:text-zinc-200 block">Minimum Rating</span>
                <div className="space-y-2 pr-1">
                  {[4.5, 4.0, 3.5].map((starVal) => (
                    <button
                      key={starVal}
                      onClick={() => setSelectedRating(selectedRating === starVal ? null : starVal)}
                      className={`w-full flex items-center justify-between text-xs p-2 rounded-lg text-left transition-colors cursor-pointer ${
                        selectedRating === starVal
                          ? "bg-indigo-600 text-white font-bold"
                          : "bg-slate-50 dark:bg-zinc-800 hover:bg-slate-100 dark:hover:bg-zinc-700 text-slate-650 dark:text-zinc-350"
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <Star className={`w-3.5 h-3.5 ${selectedRating === starVal ? "fill-white" : "fill-amber-500 text-amber-500"}`} />
                        {starVal} & Up Rating
                      </span>
                      <span className="text-[10px] opacity-75">✓</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Stock switch selection */}
              <div className="py-4 flex justify-between items-center text-xs">
                <div>
                  <span className="font-extrabold text-slate-800 dark:text-zinc-200 block">In Stock Only</span>
                  <span className="text-[10px] text-slate-400">Available immediately</span>
                </div>
                <input
                  type="checkbox"
                  checked={onlyInStock}
                  onChange={(e) => setOnlyInStock(e.target.checked)}
                  className="w-4 h-4 rounded text-indigo-600 border-slate-200 cursor-pointer"
                />
              </div>
            </div>
          </aside>

          {/* List display pane */}
          <div className="flex-grow">
            {processedProducts.length === 0 ? (
              <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl py-24 text-center text-slate-400 p-6 select-none shadow-xs">
                <Filter className="w-16 h-16 text-slate-350 mx-auto mb-4" />
                <h3 className="font-bold text-slate-800 dark:text-zinc-200 text-base mb-1">No products match current parameters</h3>
                <p className="text-xs max-w-sm mx-auto leading-relaxed mb-6">
                  Try decreasing price ceiling barriers, unchecking brands constraints or query toggles.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="h-10 px-6 bg-primary text-white dark:bg-zinc-100 dark:text-zinc-900 rounded-xl font-bold text-xs cursor-pointer shadow"
                >
                  Reset All Filters
                </button>
              </div>
            ) : isGridView ? (
              /* Grid representation */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {processedProducts.map((prod) => {
                  const isWishlisted = wishlistIds.includes(prod.id);
                  const inCompare = compareIds.includes(prod.id);
                  return (
                    <div
                      key={prod.id}
                      className="bg-white dark:bg-zinc-900 border border-slate-220 dark:border-zinc-800 rounded-2xl overflow-hidden group shadow-sm hover:shadow-xl hover:border-indigo-200/60 dark:hover:border-zinc-700/65 p-4 flex flex-col justify-between relative transition-all text-left text-xs"
                      id={`pdp-grid-card-${prod.id}`}
                    >
                      {/* Floating operations */}
                      <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
                        <button
                          onClick={() => onToggleWishlist(prod)}
                          className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-xs dark:bg-zinc-950/85 border shadow-sm flex items-center justify-center text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
                          aria-label="Wishlist trigger"
                        >
                          <Heart className={`w-3.5 h-3.5 ${isWishlisted ? "fill-rose-500 text-rose-500" : ""}`} />
                        </button>
                        <button
                          onClick={() => triggerQuickView(prod)}
                          className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-xs dark:bg-zinc-950/85 border shadow-sm flex items-center justify-center text-slate-400 hover:text-indigo-650 transition-colors cursor-pointer"
                          title="Quick View summary"
                          aria-label="Quick View trigger"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Display special labels */}
                      {prod.isSponsored ? (
                        <span className="absolute top-3 left-3 z-10 bg-indigo-50 dark:bg-indigo-950 text-indigo-650 dark:text-indigo-450 font-extrabold text-[8px] uppercase tracking-wider px-2 py-0.5 rounded shadow-xs border border-indigo-200/10">
                          SPONSORED
                        </span>
                      ) : prod.isBestseller ? (
                        <span className="absolute top-3 left-3 z-10 bg-orange-500 text-zinc-950 font-extrabold text-[8px] uppercase tracking-wider px-2 py-0.5 rounded shadow-xs">
                          BESTSELLER
                        </span>
                      ) : null}

                      {/* Cover image */}
                      <div
                        onClick={() => onNavigate(`product/${prod.id}`)}
                        className="w-full aspect-square bg-slate-50 dark:bg-zinc-800/10 rounded-xl overflow-hidden mb-4 cursor-pointer relative"
                      >
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                        />
                      </div>

                      {/* Details specs */}
                      <div className="flex-grow flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-1.5 font-semibold text-[10px]">
                            <span className="text-indigo-600 block bg-indigo-50 dark:bg-indigo-950/30 px-2 py-0.5 rounded-md font-bold text-[9px] uppercase tracking-wider">
                              {prod.brand}
                            </span>
                            <div className="flex items-center text-amber-500 font-bold text-[10px]">
                              <Star className="w-3 h-3 fill-amber-500 mr-0.5" />
                              {prod.rating}
                            </div>
                          </div>
                          <h3
                            onClick={() => onNavigate(`product/${prod.id}`)}
                            className="font-bold text-slate-900 dark:text-zinc-150 text-xs sm:text-xs leading-snug hover:text-indigo-650 cursor-pointer truncate-2-lines min-h-[36px]"
                          >
                            {prod.name}
                          </h3>
                        </div>

                        <div className="mt-4 border-t border-slate-100 dark:border-zinc-800 pt-3">
                          {/* Price metrics */}
                          <div className="flex items-baseline gap-2 mb-3">
                            <span className="text-sm font-extrabold text-slate-905 dark:text-zinc-100">
                              {displayPrice(prod.price)}
                            </span>
                            {prod.discountPercent > 0 ? (
                              <span className="text-[10px] text-rose-500 font-bold">
                                -{prod.discountPercent}% OFF
                              </span>
                            ) : null}
                          </div>

                          {/* Compare checkbox selector & Add action */}
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleToggleCompare(prod.id)}
                              className={`h-9 px-2.5 rounded-lg border text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer flex-shrink-0 ${
                                inCompare
                                  ? "bg-slate-100 dark:bg-zinc-850 border-slate-300 dark:border-zinc-700 text-indigo-650"
                                  : "border-slate-200 dark:border-zinc-800 hover:bg-slate-50 text-slate-500 dark:text-zinc-300"
                              }`}
                              title={inCompare ? "Remove from specifications comparison list" : "Add to specifications comparison list"}
                            >
                              <Columns2 className="w-3.5 h-3.5" />
                              {inCompare ? "Compared ✓" : "Compare"}
                            </button>
                            
                            {prod.stock === 0 ? (
                              <button
                                disabled
                                className="h-9 bg-slate-100 dark:bg-zinc-800 text-slate-400 rounded-lg font-bold flex-grow text-[11px] cursor-not-allowed"
                              >
                                Sold Out
                              </button>
                            ) : (
                              <button
                                onClick={() => onAddToCart(prod, prod.colors[0].name, 1, prod.configs?.[0] || "Acoustic Standard Edition")}
                                className="h-9 bg-primary dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 text-white font-bold text-[11px] rounded-lg transition-colors flex items-center justify-center gap-1.5 flex-grow cursor-pointer"
                              >
                                <ShoppingCart className="w-3.5 h-3.5" />
                                Add
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* List Block represent */
              <div className="space-y-4">
                {processedProducts.map((prod) => {
                  const isWishlisted = wishlistIds.includes(prod.id);
                  const inCompare = compareIds.includes(prod.id);
                  return (
                    <div
                      key={prod.id}
                      className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-805 rounded-2xl overflow-hidden group shadow-sm hover:shadow-md p-4 flex gap-5 relative transition-all text-left text-xs"
                    >
                      {/* Floating operations */}
                      <button
                        onClick={() => onToggleWishlist(prod)}
                        className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/80 dark:bg-zinc-955 shadow-sm border flex items-center justify-center text-slate-400 hover:text-rose-500 transition-colors cursor-pointer animate-pulse"
                      >
                        <Heart className={`w-3.5 h-3.5 ${isWishlisted ? "fill-rose-500 text-rose-500" : ""}`} />
                      </button>

                      {/* Image block */}
                      <div
                        onClick={() => onNavigate(`product/${prod.id}`)}
                        className="w-40 h-40 rounded-xl overflow-hidden bg-slate-50 dark:bg-zinc-800 flex-shrink-0 cursor-pointer"
                      >
                        <img src={prod.image} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                      </div>

                      {/* Specs meta */}
                      <div className="flex-grow flex flex-col justify-between min-w-0">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-extrabold text-[10px] bg-slate-100 dark:bg-zinc-800 text-indigo-650 px-2 py-0.5 rounded uppercase font-bold">
                              {prod.brand}
                            </span>
                            <div className="flex items-center text-amber-500 font-bold text-[10px]">
                              <Star className="w-3.5 h-3.5 fill-amber-500 mr-0.5" />
                              {prod.rating} ({prod.reviewCount} reviews)
                            </div>
                          </div>
                          <h3
                            onClick={() => onNavigate(`product/${prod.id}`)}
                            className="font-black text-slate-900 dark:text-zinc-100 text-sm leading-snug cursor-pointer hover:text-indigo-600 transition-colors"
                          >
                            {prod.name}
                          </h3>
                          <p className="text-slate-400 text-[11px] leading-relaxed mt-2 line-clamp-2 max-w-2xl">{prod.description}</p>
                        </div>

                        <div className="flex items-end justify-between mt-4">
                          <div className="flex items-baseline gap-2">
                            <span className="text-base font-extrabold text-slate-900 dark:text-zinc-150">
                              {displayPrice(prod.price)}
                            </span>
                            {prod.discountPercent > 0 && (
                              <>
                                <span className="text-xs text-slate-400 line-through">{displayPrice(prod.mrp)}</span>
                                <span className="text-xs text-rose-500 font-black">-{prod.discountPercent}% OFF</span>
                              </>
                            )}
                          </div>

                          <div className="flex gap-2">
                            <button
                              onClick={() => triggerQuickView(prod)}
                              className="h-9 px-3 bg-slate-55 dark:bg-zinc-800 text-slate-600 dark:text-zinc-350 hover:bg-slate-100 rounded-lg font-semibold cursor-pointer"
                              title="Inspect variant"
                            >
                              Quick View
                            </button>
                            <button
                              onClick={() => handleToggleCompare(prod.id)}
                              className={`h-9 px-3 rounded-lg border font-bold text-xs flex items-center gap-1.5 cursor-pointer ${
                                inCompare ? "bg-slate-100 dark:bg-zinc-800 text-indigo-600 border-slate-300" : "border-slate-200 text-slate-500"
                              }`}
                            >
                              <Columns2 className="w-4 h-4" />
                              {inCompare ? "In Comparison" : "Add Compare"}
                            </button>
                            <button
                              onClick={() => onAddToCart(prod, prod.colors[0].name, 1, prod.configs?.[0] || "Acoustic Standard Edition")}
                              disabled={prod.stock === 0}
                              className="h-9 px-4.5 bg-primary dark:bg-zinc-100 dark:text-zinc-900 hover:bg-slate-800 rounded-lg font-bold text-white transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                            >
                              <ShoppingCart className="w-4 h-4" />
                              Add
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Slide-out Quick View Drawer */}
      <AnimatePresence>
        {quickViewProduct && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuickViewProduct(null)}
              className="fixed inset-0 bg-primary/40 dark:bg-zinc-950/60 z-[120] cursor-pointer"
            />
            <motion.aside
              initial={{ translateX: "100%" }}
              animate={{ translateX: 0 }}
              exit={{ translateX: "100%" }}
              className="fixed top-0 right-0 h-full w-full max-w-sm bg-white dark:bg-zinc-900 border-l border-slate-200 dark:border-zinc-800 shadow-3xl z-[130] flex flex-col font-sans select-none text-left"
              id="quick-view-drawer"
            >
              {/* Header */}
              <div className="p-4 border-b border-slate-150 dark:border-zinc-800 flex justify-between items-center bg-slate-50 dark:bg-zinc-950">
                <div>
                  <span className="text-[10px] font-black text-indigo-600 block uppercase">VARIANT SPECS SHEET</span>
                  <h3 className="font-bold text-slate-900 dark:text-zinc-150 text-sm">Quick Selection</h3>
                </div>
                <button
                  onClick={() => setQuickViewProduct(null)}
                  className="p-1 text-slate-400 hover:text-slate-650 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Contents */}
              <div className="flex-grow overflow-y-auto p-5 space-y-5 custom-scrollbar text-xs">
                <div className="w-full aspect-square bg-slate-100 rounded-xl overflow-hidden border">
                  <img src={quickViewProduct.image} alt={quickViewProduct.name} className="w-full h-full object-cover" />
                </div>

                <div className="space-y-1">
                  <span className="font-black text-indigo-600 uppercase text-[9px] block mb-1">{quickViewProduct.brand}</span>
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-zinc-100 leading-snug">{quickViewProduct.name}</h4>
                  <div className="flex items-center text-amber-500 font-bold mt-1">
                    <Star className="w-3.5 h-3.5 fill-amber-500 mr-0.5" />
                    {quickViewProduct.rating} ({quickViewProduct.reviewCount} Reviews stars)
                  </div>
                </div>

                <div className="flex items-baseline gap-2 py-3 border-y border-slate-100/60 dark:border-zinc-800">
                  <span className="text-base font-extrabold text-slate-900 dark:text-zinc-100">
                    {displayPrice(quickViewProduct.price)}
                  </span>
                  {quickViewProduct.discountPercent > 0 && (
                    <>
                      <span className="text-xs line-through text-slate-400">{displayPrice(quickViewProduct.mrp)}</span>
                      <span className="text-xs text-rose-500 font-bold">-{quickViewProduct.discountPercent}% OFF</span>
                    </>
                  )}
                </div>

                {/* Colors Select */}
                <div className="space-y-2">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">Colors Available</span>
                  <div className="flex gap-2">
                    {quickViewProduct.colors.map((c) => (
                      <button
                        key={c.name}
                        onClick={() => setQvColor(c.name)}
                        className={`p-2.5 rounded-lg border text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                          qvColor === c.name
                            ? "bg-slate-900 text-white dark:bg-zinc-100 dark:text-zinc-950 border-transparent shadow"
                            : "bg-white dark:bg-zinc-800 hover:bg-slate-50 text-slate-650"
                        }`}
                      >
                        <span className="w-3.5 h-3.5 rounded-full border border-white/20" style={{ backgroundColor: c.hex }} />
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Configurations Select style */}
                {quickViewProduct.configs && (
                  <div className="space-y-2">
                    <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">Select Acoustic Config</span>
                    <div className="grid grid-cols-1 gap-1.5">
                      {quickViewProduct.configs.map((configOpt) => (
                        <button
                          key={configOpt}
                          onClick={() => setQvConfig(configOpt)}
                          className={`w-full text-left p-2.5 rounded-lg border font-bold transition-all flex justify-between items-center cursor-pointer ${
                            qvConfig === configOpt
                              ? "border-indigo-600 bg-indigo-50/20 text-indigo-700"
                              : "border-slate-205 dark:border-zinc-805 text-slate-650"
                          }`}
                        >
                          <span>{configOpt}</span>
                          {qvConfig === configOpt && <Check className="w-4 h-4 text-indigo-600" />}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantities */}
                <div className="space-y-2">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">Adjustment Quantities</span>
                  <div className="flex items-center border border-slate-200 dark:border-zinc-750 max-w-[120px] rounded-lg h-9 bg-slate-50 dark:bg-zinc-855 overflow-hidden">
                    <button
                      onClick={() => setQvQty((q) => Math.max(1, q - 1))}
                      className="w-10 h-full flex items-center justify-center hover:bg-slate-100 dark:hover:bg-zinc-700 font-extrabold text-slate-500"
                    >
                      -
                    </button>
                    <span className="w-10 text-center font-bold">{qvQty}</span>
                    <button
                      onClick={() => setQvQty((q) => q + 1)}
                      className="w-10 h-full flex items-center justify-center hover:bg-slate-100 dark:hover:bg-zinc-700 font-extrabold text-slate-500"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom Quick Cart actions */}
              <div className="p-4 border-t border-slate-150 bg-slate-55 dark:bg-zinc-950 dark:border-zinc-805">
                <button
                  onClick={() => {
                    onAddToCart(quickViewProduct, qvColor, qvQty, qvConfig);
                    setQuickViewProduct(null);
                  }}
                  className="w-full h-11 bg-indigo-650 hover:bg-indigo-700 text-white font-extrabold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                  id="qv-drawer-add-to-cart-btn"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Add Variant to Shopping basket
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Sticky Bottom Comparison Panel */}
      {compareIds.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-zinc-900 border-t border-slate-200 dark:border-zinc-800 z-50 p-4 select-none shadow-2xl font-sans text-xs">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-left">
              <span className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-zinc-800 flex items-center justify-center text-indigo-600 font-bold">
                <Columns2 className="w-5 h-5" />
              </span>
              <div>
                <span className="font-extrabold text-slate-900 dark:text-zinc-100 block">Specification Comparison Drawer</span>
                <span className="text-[10px] text-slate-400 block">{compareIds.length} of 3 models added to review matrix</span>
              </div>
            </div>

            {/* Thumbnails review */}
            <div className="flex gap-2.5 items-center flex-grow justify-center">
              {compareProducts.map((p) => (
                <div key={p.id} className="relative bg-slate-100 dark:bg-zinc-800 rounded-lg p-1.5 px-3 border flex items-center gap-2 max-w-[200px]">
                  <img src={p.image} alt={p.name} className="w-6 h-6 object-cover rounded" />
                  <span className="font-semibold text-[10px] text-slate-700 dark:text-zinc-200 truncate">{p.brand} {p.name.split(" ")[0]}</span>
                  <button
                    onClick={() => handleToggleCompare(p.id)}
                    className="p-0.5 text-slate-400 hover:text-red-500 rounded-full"
                    title="Remove from sheet"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setShowComparisonModal(true)}
                className="bg-indigo-600 hover:bg-slate-800 text-white font-extrabold h-10 px-5 rounded-xl transition-colors cursor-pointer"
                id="view-compare-sheet-btn"
              >
                Assemble Comparison Sheet
              </button>
              <button
                onClick={() => setCompareIds([])}
                className="border border-slate-200 dark:border-zinc-700 hover:bg-slate-50 text-slate-500 dark:text-zinc-350 h-10 px-4 rounded-xl font-bold cursor-pointer"
              >
                Clear comparison items
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Comparison Specifications Matrix Modal */}
      {showComparisonModal && (
        <div className="fixed inset-0 bg-primary/45 dark:bg-zinc-955/80 z-[140] flex items-center justify-center p-4 select-none font-sans text-xs text-left">
          <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-3xl flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-slate-150 dark:border-zinc-850 flex justify-between items-center bg-slate-50 dark:bg-zinc-950 flex-shrink-0">
              <div className="flex items-center gap-2">
                <Columns2 className="w-5 h-5 text-indigo-600" />
                <h3 className="font-extrabold text-sm text-slate-909 dark:text-zinc-100">Product Technical Matrix Comparisons</h3>
              </div>
              <button
                onClick={() => setShowComparisonModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Matrix Sheet Table Grid */}
            <div className="flex-grow overflow-auto p-6 scrollbar">
              <table className="w-full text-slate-700 dark:text-zinc-300 border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-zinc-800">
                    <th className="py-4 text-xs font-extrabold text-slate-400 w-1/4">Specification Factor</th>
                    {compareProducts.map((p) => (
                      <th key={p.id} className="py-4 text-center w-1/4 px-4 font-extrabold">
                        <div className="flex flex-col items-center gap-2">
                          <img src={p.image} alt={p.name} className="w-14 h-14 object-cover rounded-lg border shadow-xs" />
                          <span className="font-black text-slate-900 dark:text-zinc-100 text-xs block">{p.name}</span>
                          <span className="text-[10px] text-slate-400">{p.brand}</span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-zinc-800/80">
                  <tr>
                    <td className="py-3 font-bold text-slate-450 uppercase text-[10px]">Merchant Price</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="py-3 text-center font-black text-sm text-slate-900 dark:text-zinc-100">
                        {displayPrice(p.price)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 font-bold text-slate-450 uppercase text-[10px]">Acoustic Driver size</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="py-3 text-center text-slate-650">
                        {p.specs["Driver Diameter"] || p.specs["Transducer Size"] || "40mm Dynamic Driver"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 font-bold text-slate-450 uppercase text-[10px]">Battery Life Specs</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="py-3 text-center text-slate-650">
                        {p.specs["Battery Life"] || p.specs["Battery Span"] || "Up to 30 Hours of playback"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 font-bold text-slate-450 uppercase text-[10px]">Wireless Connection</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="py-3 text-center text-slate-655 font-semibold">
                        {p.specs["Bluetooth Version"] || "Bluetooth Wireless 5.0"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 font-bold text-slate-450 uppercase text-[10px]">Brand Warranty Period</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="py-3 text-center text-slate-655 text-xs">
                        {p.warranty}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Matrix Actions */}
            <div className="p-4 border-t border-slate-200 dark:border-zinc-805 bg-slate-50 dark:bg-zinc-950 flex justify-end gap-2 flex-shrink-0">
              <button
                onClick={() => setShowComparisonModal(false)}
                className="bg-primary text-white dark:bg-zinc-100 dark:text-zinc-900 hover:bg-slate-800 h-10 px-6 rounded-xl font-bold cursor-pointer"
              >
                Close Comparison Matrix
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
