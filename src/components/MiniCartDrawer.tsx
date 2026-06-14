import React from "react";
import { X, ShoppingBag, ArrowRight, Trash2, ShieldCheck, ShoppingCart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CartItem } from "../types";

interface MiniCartDrawerProps {
  isOpen?: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQty: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
  onNavigate: (route: string) => void;
  displayPrice?: (val: number) => string;
}

export const MiniCartDrawer: React.FC<MiniCartDrawerProps> = ({
  isOpen = true,
  onClose,
  cart,
  onUpdateQty,
  onRemove,
  onNavigate,
  displayPrice,
}) => {
  const activeItems = cart.filter((item) => !item.savedForLater);
  const subtotal = activeItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const getPriceText = (value: number) => {
    if (displayPrice) {
      return displayPrice(value);
    }
    return `$${value.toFixed(2)}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-primary/40 dark:bg-zinc-950/60 z-[90] cursor-pointer"
            id="mini-cart-scrim"
          />

          {/* Drawer Container */}
          <motion.aside
            initial={{ translateX: "100%" }}
            animate={{ translateX: 0 }}
            exit={{ translateX: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-sm bg-white dark:bg-zinc-900 z-[100] shadow-3xl border-l border-slate-200 dark:border-zinc-800 flex flex-col font-sans text-slate-800 dark:text-zinc-200"
            id="mini-cart-drawer"
            aria-modal="true"
            role="dialog"
            aria-label="Shopping Cart Drawer"
          >
            {/* Header */}
            <div className="p-4 flex justify-between items-center bg-slate-50 dark:bg-zinc-950 border-b border-slate-200 dark:border-zinc-800 flex-shrink-0">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <h2 className="font-bold text-base text-slate-900 dark:text-zinc-100">
                  Mini Cart ({activeItems.length})
                </h2>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-zinc-800 text-slate-500 hover:text-slate-700 dark:hover:text-zinc-200 transition-colors"
                id="close-mini-cart"
                aria-label="Close cart drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* List of Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
              {activeItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center text-slate-400 dark:text-zinc-500">
                  <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-zinc-800 flex items-center justify-center mb-4">
                    <ShoppingBag className="w-8 h-8 text-slate-400" />
                  </div>
                  <h3 className="font-semibold text-slate-700 dark:text-zinc-300 mb-1">Your cart is empty</h3>
                  <p className="text-xs max-w-xs leading-relaxed px-4">
                    Explore our collection of premium acoustic sound systems and and claim SAVE25 coupon!
                  </p>
                  <button
                    onClick={() => {
                      onClose();
                      onNavigate("home");
                    }}
                    className="mt-6 font-semibold text-indigo-600 dark:text-indigo-400 text-xs hover:underline"
                  >
                    Start Shopping &rarr;
                  </button>
                </div>
              ) : (
                activeItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 pb-4 border-b border-slate-100 dark:border-zinc-800/80 last:border-0"
                  >
                    {/* Thumbnail */}
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-slate-100 dark:bg-zinc-800/50 flex-shrink-0 border border-slate-200/50 dark:border-zinc-700/50">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Meta info */}
                    <div className="flex-grow flex flex-col justify-between min-w-0">
                      <div>
                        <h4
                          onClick={() => {
                            onClose();
                            onNavigate(`product/${item.product.id}`);
                          }}
                          className="font-semibold text-xs leading-snug text-slate-900 dark:text-zinc-100 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer truncate"
                          title={item.product.name}
                        >
                          {item.product.name}
                        </h4>
                        <span className="text-[10px] text-slate-400 block mt-0.5">
                          Variant: {item.selectedColor} • {item.selectedConfig}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        {/* Quantity Stepper */}
                        <div className="flex items-center border border-slate-200 dark:border-zinc-700 rounded-md overflow-hidden h-7 bg-white dark:bg-zinc-800">
                          <button
                            onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className="w-7 h-full flex items-center justify-center hover:bg-slate-50 dark:hover:bg-zinc-700 text-slate-500 disabled:opacity-40 transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <span className="text-xs font-bold">-</span>
                          </button>
                          <span className="w-7 text-center text-xs font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                            className="w-7 h-full flex items-center justify-center hover:bg-slate-50 dark:hover:bg-zinc-700 text-slate-500 transition-colors"
                            aria-label="Increase quantity"
                          >
                            <span className="text-xs font-bold">+</span>
                          </button>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() => onRemove(item.id)}
                          className="text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors p-1"
                          title="Remove item"
                          aria-label="Delete item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="flex-shrink-0 font-bold text-xs text-slate-900 dark:text-zinc-100 mt-0.5">
                      {getPriceText(item.product.price * item.quantity)}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Bottom Actions subtotal */}
            {activeItems.length > 0 && (
              <div className="p-4 bg-slate-50 dark:bg-zinc-950 border-t border-slate-200 dark:border-zinc-800 flex-shrink-0 mt-auto">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs text-slate-500 dark:text-zinc-400 font-medium">Subtotal</span>
                  <span className="font-extrabold text-slate-900 dark:text-zinc-100 text-base">
                    {getPriceText(subtotal)}
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => {
                      onClose();
                      onNavigate("checkout");
                    }}
                    className="w-full h-11 bg-amber-500 hover:bg-amber-600 text-zinc-950 font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-amber-500/10"
                    id="mini-cart-checkout-btn"
                  >
                    Quick Checkout
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      onClose();
                      onNavigate("cart");
                    }}
                    className="w-full h-11 border border-primary text-primary dark:border-zinc-700 dark:text-zinc-100 hover:bg-slate-100 dark:hover:bg-zinc-800 font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    id="mini-cart-view-cart-btn"
                  >
                    View Full Cart
                  </button>
                </div>
                <div className="mt-3 text-center flex items-center justify-center gap-1 text-[10px] text-slate-400">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Payments fully secured via 256-bit SSL encapsulation</span>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
