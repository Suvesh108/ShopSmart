import React, { useState, useMemo } from "react";
import {
  Heart,
  ShoppingCart,
  Trash2,
  Bell,
  BellOff,
  Sparkles,
  ArrowRight,
  ChevronRight,
  ShoppingBag,
  Info,
  CheckCircle,
  Clock,
  ArrowLeft
} from "lucide-react";
import { Product, WishlistItem } from "../types";

interface WishlistPageProps {
  wishlist: WishlistItem[];
  onRemoveFromWishlist: (product: Product) => void;
  onAddToCart: (
    product: Product,
    quantity: number,
    color?: string,
    size?: string,
    config?: string
  ) => void;
  onNavigate: (route: string) => void;
  displayPrice: (val: number) => string;
  allProducts: Product[];
}

export const WishlistPage: React.FC<WishlistPageProps> = ({
  wishlist,
  onRemoveFromWishlist,
  onAddToCart,
  onNavigate,
  displayPrice,
  allProducts,
}) => {
  // Local state to keep track of alert state overrides dynamically
  const [alertOverrides, setAlertOverrides] = useState<Record<string, boolean>>({});
  const [justAddedProductIds, setJustAddedProductIds] = useState<string[]>([]);

  // Toggle active notifications for price drops
  const handleToggleAlert = (productId: string, currentVal: boolean) => {
    const isCurrentlyOn = alertOverrides[productId] !== undefined ? alertOverrides[productId] : currentVal;
    setAlertOverrides((prev) => ({
      ...prev,
      [productId]: !isCurrentlyOn,
    }));
  };

  // Move single item to Cart
  const handleMoveToCart = (product: Product) => {
    // Select default attributes if available
    const defaultColor = product.colors && product.colors.length > 0 ? product.colors[0].name : "Standard";
    const defaultSize = product.sizes && product.sizes.length > 0 ? product.sizes[0] : "Standard";
    const defaultConfig = product.configs && product.configs.length > 0 ? product.configs[0] : "Standard";

    // Add to main globally managed shopping cart
    onAddToCart(product, 1, defaultColor, defaultSize, defaultConfig);

    // Provide visual brief toast indicators
    setJustAddedProductIds((prev) => [...prev, product.id]);
    setTimeout(() => {
      setJustAddedProductIds((prev) => prev.filter((id) => id !== product.id));
    }, 2500);

    // Remove from the wishlist to simulate standard ecommerce logic
    onRemoveFromWishlist(product);
  };

  // Clear all wishlist products
  const handleClearAll = () => {
    wishlist.forEach((item) => {
      onRemoveFromWishlist(item.product);
    });
  };

  // Find highly rated products (not in the current wishlist) to offer as personalized suggestions
  const recommendations = useMemo(() => {
    const wishlistProductIds = new Set(wishlist.map((item) => item.product.id));
    return allProducts
      .filter((p) => !wishlistProductIds.has(p.id))
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 4);
  }, [wishlist, allProducts]);

  return (
    <div className="font-sans min-h-screen bg-slate-50 dark:bg-zinc-950 pb-20 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 text-left">
        {/* Page title area */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-8 border-b border-slate-200/60 dark:border-zinc-800">
          <div className="space-y-1">
            <h1 className="font-extrabold text-2xl text-slate-900 dark:text-zinc-100 flex items-center gap-2.5 tracking-tight">
              <div className="p-2.5 bg-rose-50 dark:bg-rose-950/30 rounded-2xl">
                <Heart className="w-6 h-6 text-rose-500 fill-rose-500 animate-pulse" />
              </div>
              My Saved Favorites
            </h1>
            <p className="text-xs text-slate-500 dark:text-zinc-400">
              Review and manage your curated lists. Enable automatic price drop warnings.
            </p>
          </div>

          <div className="mt-4 md:mt-0 flex gap-2.5">
            <button
              onClick={() => onNavigate("home")}
              className="px-4 py-2.5 text-xs text-slate-600 dark:text-zinc-300 font-bold bg-white dark:bg-zinc-900 border border-slate-205 dark:border-zinc-850 hover:bg-slate-50 dark:hover:bg-zinc-800 rounded-xl flex items-center gap-1.5 cursor-pointer shadow-xs transition-all"
            >
              <ArrowLeft className="w-4 h-4 text-slate-500" />
              <span>Explore Boutique</span>
            </button>

            {wishlist.length > 0 && (
              <button
                onClick={handleClearAll}
                className="px-4 py-2.5 text-xs text-rose-600 dark:text-rose-400 font-bold bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-955 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl flex items-center gap-1.5 cursor-pointer transition-all"
              >
                <Trash2 className="w-4 h-4 text-rose-500" />
                <span>Clear Favorites</span>
              </button>
            )}
          </div>
        </div>

        {wishlist.length === 0 ? (
          /* Empty Favorites list visual placeholder card */
          <div className="bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-853 rounded-3xl p-10 md:p-16 text-center space-y-6 shadow-xs max-w-2xl mx-auto my-6">
            <div className="w-16 h-16 rounded-3xl bg-rose-50 dark:bg-rose-950/20 flex items-center justify-center mx-auto text-rose-500">
              <Heart className="w-8 h-8 text-rose-450 stroke-1" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-zinc-100">
                Your boutique list is waiting
              </h3>
              <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed max-w-md mx-auto">
                No items have been marked with favorites yet. Star any of our award-winning premium active audio, smart watches, and travel travel kits to place them here.
              </p>
            </div>
            <button
              onClick={() => onNavigate("category/all")}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold h-11 px-6 rounded-xl text-xs cursor-pointer shadow-lg shadow-indigo-650/10 hover:shadow-indigo-650/20 transition-all inline-flex items-center gap-1.5"
            >
              Start Curating Catalogues
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          /* List grid view */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlist.map((item) => {
              const prod = item.product;
              const hasAlert = alertOverrides[prod.id] !== undefined ? alertOverrides[prod.id] : item.priceDropAlert;
              const isJustAdded = justAddedProductIds.includes(prod.id);

              return (
                <div
                  key={prod.id}
                  className="bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group h-full"
                >
                  {/* Image banner slot */}
                  <div className="relative aspect-square w-full bg-slate-100 dark:bg-zinc-800/60 cursor-pointer overflow-hidden" onClick={() => onNavigate(`product/${prod.id}`)}>
                    <img
                      src={prod.image}
                      alt={prod.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Stock status indicator badge */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      {prod.stock === 0 ? (
                        <span className="p-1 px-2.5 rounded-lg bg-zinc-900/80 backdrop-blur-xs text-white text-[9px] font-extrabold tracking-wider uppercase">
                          Out of Stock
                        </span>
                      ) : prod.stock <= 3 ? (
                        <span className="p-1 px-2.5 rounded-lg bg-amber-500 text-neutral-950 text-[9px] font-extrabold tracking-wider uppercase">
                          Only {prod.stock} Left
                        </span>
                      ) : (
                        <span className="p-1 px-2.5 rounded-lg bg-emerald-600/90 text-white text-[9px] font-extrabold tracking-wider uppercase">
                          In Stock
                        </span>
                      )}
                    </div>

                    {/* Quick remove trigger */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveFromWishlist(prod);
                      }}
                      className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-white dark:bg-zinc-900/95 dark:hover:bg-zinc-850 text-slate-500 hover:text-rose-500 rounded-xl shadow-xs transition-colors cursor-pointer"
                      title="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    
                    {/* Discount ribbon */}
                    {prod.discountPercent > 0 && (
                      <div className="absolute bottom-3 left-3 bg-indigo-600 text-white font-black text-[9px] uppercase px-1.5 py-0.5 rounded-md shadow-xs">
                        {prod.discountPercent}% OFF
                      </div>
                    )}
                  </div>

                  {/* Info details block */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5 cursor-pointer" onClick={() => onNavigate(`product/${prod.id}`)}>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-400 uppercase tracking-widest text-[9px]">
                          {prod.brand}
                        </span>
                        
                        {/* Saved timestamp */}
                        <span className="text-[10px] text-slate-400 flex items-center gap-1 font-mono">
                          <Clock className="w-3.5 h-3.5 text-slate-350" />
                          Curated
                        </span>
                      </div>
                      
                      <h3 className="font-extrabold text-sm text-slate-800 dark:text-zinc-200 line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {prod.name}
                      </h3>
                      
                      <p className="text-slate-450 text-[11px] leading-snug line-clamp-2 dark:text-zinc-400">
                        {prod.description}
                      </p>
                    </div>

                    {/* Price & Discount lines */}
                    <div className="flex items-baseline gap-2 pt-1">
                      <span className="font-extrabold text-sm text-slate-900 dark:text-zinc-100">
                        {displayPrice(prod.price)}
                      </span>
                      {prod.discountPercent > 0 && (
                        <span className="text-slate-400 line-through text-[10px]">
                          {displayPrice(prod.mrp)}
                        </span>
                      )}
                    </div>

                    {/* Price Drop alert toggle trigger */}
                    <div className="pt-3 border-t border-slate-100 dark:border-zinc-800/80 flex items-center justify-between">
                      <button
                        onClick={() => handleToggleAlert(prod.id, item.priceDropAlert)}
                        className={`flex items-center gap-1.5 p-2 px-3 rounded-lg border font-bold transition-all cursor-pointer ${
                          hasAlert
                            ? "border-emerald-200 bg-emerald-500/5 text-emerald-600 dark:text-emerald-450 dark:border-emerald-900"
                            : "border-slate-200 text-slate-500 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-820"
                        }`}
                        title={hasAlert ? "Deactivate Alerts" : "Activate Alerts"}
                      >
                        {hasAlert ? (
                          <>
                            <Bell className="w-3.5 h-3.5 text-emerald-500 animate-bounce" />
                            <span>Price Alert On</span>
                          </>
                        ) : (
                          <>
                            <BellOff className="w-3.5 h-3.5 text-slate-400" />
                            <span>Mute Alerts</span>
                          </>
                        )}
                      </button>

                      {/* Display Alert indicator tag */}
                      {hasAlert && (
                        <span className="text-[9px] bg-emerald-100/60 dark:bg-emerald-950/30 text-emerald-600 font-extrabold p-0.5 px-2 rounded-full flex items-center gap-1 animate-pulse font-mono">
                          <CheckCircle className="w-3 h-3" />
                          Tracking Live
                        </span>
                      )}
                    </div>

                    {/* Add to Cart actionable button */}
                    <button
                      onClick={() => handleMoveToCart(prod)}
                      disabled={prod.stock === 0}
                      className={`w-full h-11 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm ${
                        prod.stock === 0
                          ? "bg-slate-100 text-slate-400 cursor-not-allowed dark:bg-zinc-800 dark:text-zinc-650"
                          : isJustAdded
                          ? "bg-emerald-650 text-white"
                          : "bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-650 dark:hover:bg-indigo-550 text-white"
                      }`}
                    >
                      {isJustAdded ? (
                        <>
                          <CheckCircle className="w-4 h-4 text-white animate-bounce" />
                          <span>Sent to Cart!</span>
                        </>
                      ) : prod.stock === 0 ? (
                        <span>Out of Stock</span>
                      ) : (
                        <>
                          <ShoppingCart className="w-4 h-4" />
                          <span>Add to Shopping Cart</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Personalized Recommendations Shelf */}
        {recommendations.length > 0 && (
          <div className="mt-16 pt-10 border-t border-slate-200/60 dark:border-zinc-800">
            <div className="flex items-center gap-2 mb-6">
              <div className="p-1.5 bg-indigo-50 dark:bg-indigo-950/40 rounded-lg">
                <Sparkles className="w-4 h-4 text-indigo-605" />
              </div>
              <h2 className="font-extrabold text-base text-slate-900 dark:text-zinc-100">
                Fresh boutique trends for you
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommendations.map((prod) => (
                <div
                  key={prod.id}
                  onClick={() => onNavigate(`product/${prod.id}`)}
                  className="bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800 rounded-2xl p-4 flex flex-col justify-between cursor-pointer hover:shadow-md transition-shadow group text-left"
                >
                  <div className="relative aspect-video w-full rounded-xl bg-slate-50 dark:bg-zinc-800 overflow-hidden mb-3">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">
                      {prod.brand}
                    </span>
                    <h3 className="font-extrabold text-xs text-slate-700 dark:text-zinc-300 truncate">
                      {prod.name}
                    </h3>
                    <div className="flex items-center justify-between pt-1">
                      <span className="font-extrabold text-xs text-slate-900 dark:text-zinc-100">
                        {displayPrice(prod.price)}
                      </span>
                      <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold flex items-center">
                        Explore
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
