import React, { useState, useMemo } from "react";
import {
  Trash2,
  Bookmark,
  Percent,
  Calendar,
  Lock,
  ArrowRight,
  ShoppingBag,
  Ticket,
  Truck,
  Check,
  ChevronRight,
  ShieldCheck
} from "lucide-react";
import { CartItem, Coupon } from "../types";

interface CartPageProps {
  cart: CartItem[];
  coupons: Coupon[];
  onUpdateQty: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
  onToggleSaveLater: (id: string) => void;
  onNavigate: (route: string) => void;
  activeCouponCode: string;
  onApplyCoupon: (code: string) => void;
  displayPrice: (val: number) => string;
}

export const CartPage: React.FC<CartPageProps> = ({
  cart,
  coupons,
  onUpdateQty,
  onRemove,
  onToggleSaveLater,
  onNavigate,
  activeCouponCode,
  onApplyCoupon,
  displayPrice,
}) => {
  const [zipInput, setZipInput] = useState("");
  const [shippingType, setShippingType] = useState<"standard" | "overnight">("standard");

  const activeItems = cart.filter((item) => !item.savedForLater);
  const savedItems = cart.filter((item) => item.savedForLater);

  const subtotal = activeItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  // Volume bulk discount calculation
  // Buy 2 items -> 5% off items, buy 3+ -> 10% off items
  const activeItemsCount = activeItems.reduce((sum, item) => sum + item.quantity, 0);
  const bulkDiscountPercent = useMemo(() => {
    if (activeItemsCount >= 3) return 10;
    if (activeItemsCount >= 2) return 5;
    return 0;
  }, [activeItemsCount]);

  const bulkDiscountAmount = subtotal * (bulkDiscountPercent / 105); // bulk percentage multiplier

  // Applied Coupon code discount
  const activeCoupon = coupons.find((c) => c.code === activeCouponCode && c.claimed);
  const couponDiscountAmount = useMemo(() => {
    if (!activeCoupon) return 0;
    const taxableTotal = subtotal - bulkDiscountAmount;
    if (taxableTotal >= activeCoupon.minAmount) {
      return taxableTotal * (activeCoupon.discountPercent / 100);
    }
    return 0;
  }, [activeCoupon, subtotal, bulkDiscountAmount]);

  // Shipping cost
  const shippingCost = shippingType === "overnight" ? 15.0 : 0.0;

  // Taxes
  const estimatedTax = (subtotal - bulkDiscountAmount - couponDiscountAmount) * 0.08; // 8% average tax

  // Grand Total calculation
  const grandTotal = subtotal - bulkDiscountAmount - couponDiscountAmount + shippingCost + estimatedTax;

  const handleApplyPromoCode = (code: string) => {
    onApplyCoupon(code);
  };

  return (
    <div className="font-sans min-h-screen bg-slate-50 dark:bg-zinc-950 pb-20 select-none text-xs">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6 text-left">
        <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-zinc-100 mb-2">Shopping Cart</h1>
        <p className="text-slate-400 text-xs leading-none">Review items, configure bulk discounts, and claim active promotional coupons ahead of checkout.</p>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 gap-8 grid grid-cols-1 lg:grid-cols-3">
        {/* Active Items columns */}
        <div className="lg:col-span-2 space-y-6">
          {/* Active Items Card list */}
          <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-805 rounded-3xl p-5 md:p-6 shadow-xs text-left">
            <h2 className="font-extrabold text-sm text-slate-900 dark:text-zinc-100 flex items-center gap-1.5 border-b pb-4 mb-4">
              <ShoppingBag className="w-5 h-5 text-indigo-600" />
              Active Shopping Bag ({activeItems.length} Products)
            </h2>

            {activeItems.length === 0 ? (
              <div className="text-center py-16 text-slate-400">
                <ShoppingBag className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="font-bold text-slate-700 dark:text-zinc-300 mb-1">Your cart is empty</h3>
                <p className="text-xs max-w-sm mx-auto leading-relaxed mb-6">Explore our collection, add premium acoustic headphones, and claim saving vouchers!</p>
                <button
                  onClick={() => onNavigate("home")}
                  className="font-extrabold text-white bg-primary hover:bg-slate-800 px-5 h-10 rounded-xl transition-all shadow cursor-pointer text-xs"
                >
                  Start Shopping Now
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {activeItems.map((item) => (
                  <div key={item.id} className="flex flex-col sm:flex-row gap-4 pb-4 border-b border-slate-100 dark:border-zinc-850 last:border-0 last:pb-0" id={`cart-row-${item.id}`}>
                    {/* Thumbnail */}
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-slate-50 border p-1 mix-blend-multiply flex-shrink-0">
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>

                    {/* Specs info */}
                    <div className="flex-grow min-w-0">
                      <h3
                        onClick={() => onNavigate(`product/${item.product.id}`)}
                        className="font-extrabold text-xs text-slate-900 dark:text-zinc-150 hover:text-indigo-600 cursor-pointer truncate"
                      >
                        {item.product.name}
                      </h3>
                      <span className="text-[10px] text-slate-400 block mt-0.5">
                        Brand: <b>{item.product.brand}</b> • Color: <b>{item.selectedColor}</b> • Config: <b>{item.selectedConfig}</b>
                      </span>

                      {/* Operation utility buttons */}
                      <div className="flex items-center gap-4 mt-3">
                        {/* Stepper qty */}
                        <div className="flex items-center border border-slate-205 rounded-lg overflow-hidden h-7 bg-white dark:bg-zinc-800">
                          <button
                            onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className="w-7 h-full flex items-center justify-center hover:bg-slate-50 text-slate-500 font-extrabold disabled:opacity-40"
                          >
                            -
                          </button>
                          <span className="w-7 text-center text-xs font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                            className="w-7 h-full flex items-center justify-center hover:bg-slate-50 text-slate-500 font-bold"
                          >
                            +
                          </button>
                        </div>

                        <span className="text-slate-200">|</span>

                        <button
                          onClick={() => onRemove(item.id)}
                          className="text-slate-400 hover:text-rose-600 font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Delete
                        </button>

                        <span className="text-slate-200">|</span>

                        <button
                          onClick={() => onToggleSaveLater(item.id)}
                          className="text-slate-400 hover:text-indigo-600 font-semibold flex items-center gap-1 transition-colors cursor-pointer animate-pulse"
                        >
                          <Bookmark className="w-3.5 h-3.5" />
                          Save for Later
                        </button>
                      </div>
                    </div>

                    {/* Pricing info */}
                    <div className="text-right flex-shrink-0 flex sm:flex-col justify-between sm:justify-start items-center sm:items-end gap-2">
                      <span className="font-extrabold text-slate-900 dark:text-zinc-100 text-sm">
                        {displayPrice(item.product.price * item.quantity)}
                      </span>
                      {item.quantity > 1 && (
                        <span className="text-[10px] text-slate-400 font-semibold">
                          ({displayPrice(item.product.price)} each)
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Volume progress bars */}
          {activeItems.length > 0 && (
            <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-801 rounded-3xl p-5 shadow-xs text-left select-none">
              <span className="text-[10px] font-black text-indigo-600 block tracking-widest uppercase mb-1.5 flex items-center gap-1">
                <Percent className="w-4 h-4 text-indigo-500" />
                Active Volume Bulk pricing discounts scale
              </span>
              <p className="text-[11px] text-slate-400 leading-tight mb-4">
                Buy 2 acoustic products to get **5% items discount**, buy 3 or more to unlock **10% premium savings**!
              </p>
              
              {/* Progress bar visualizer */}
              <div className="space-y-2">
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden relative">
                  <div
                    className="bg-indigo-600 h-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (activeItemsCount / 3) * 100)}%` }}
                  />
                </div>
                <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold">
                  <span className={`${activeItemsCount >= 1 ? "text-indigo-600" : ""}`}>1 Product (Standard)</span>
                  <span className={`${activeItemsCount >= 2 ? "text-indigo-600" : ""}`}>2 Products (5% Off)</span>
                  <span className={`${activeItemsCount >= 3 ? "text-indigo-600" : ""}`}>3+ Products (10% Off!)</span>
                </div>
              </div>
            </div>
          )}

          {/* Saved for Later section */}
          {savedItems.length > 0 && (
            <div className="bg-slate-100/50 dark:bg-zinc-900/40 border border-slate-200/50 dark:border-zinc-800 rounded-3xl p-5 shadow-xs text-left">
              <h3 className="font-extrabold text-xs text-slate-900 dark:text-zinc-200 flex items-center gap-1.5 mb-4">
                <Bookmark className="w-4 h-4 text-indigo-600 animate-bounce" />
                Saved for Later ({savedItems.length} Products)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {savedItems.map((item) => (
                  <div key={item.id} className="bg-white dark:bg-zinc-900 border border-slate-200/40 dark:border-zinc-800 p-4 rounded-2xl flex gap-3 shadow-xs">
                    <img src={item.product.image} alt={item.product.name} className="w-14 h-14 object-cover rounded bg-slate-50 border p-1" />
                    <div className="min-w-0">
                      <h4 className="font-extrabold text-[11px] text-slate-900 dark:text-zinc-200 truncate">{item.product.name}</h4>
                      <span className="text-[10px] text-indigo-600 font-bold block mt-1">{displayPrice(item.product.price)}</span>
                      <div className="flex gap-2.5 items-center mt-3">
                        <button
                          onClick={() => onToggleSaveLater(item.id)}
                          className="font-extrabold text-[10px] text-indigo-650 hover:underline cursor-pointer"
                        >
                          Move to active Bag
                        </button>
                        <span className="text-slate-200 text-[10px]">|</span>
                        <button
                          onClick={() => onRemove(item.id)}
                          className="font-semibold text-[10px] text-red-500 hover:underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right billing summary details column */}
        <div className="space-y-6">
          {/* Coupon discount slot card */}
          <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-805 rounded-3xl p-5 shadow-xs text-left">
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-zinc-100 flex items-center gap-1.5 mb-3">
              <Ticket className="w-4.5 h-4.5 text-indigo-600" />
              Claimed Promo Coupons
            </h3>
            <p className="text-[10px] text-slate-400 mb-4 leading-normal">
              Select any collected or active promo coupons below to instantly verify discount criteria.
            </p>

            <div className="space-y-2.5">
              {coupons.filter(c => c.claimed).map((c) => {
                const isSelected = activeCouponCode === c.code;
                const totalEligible = subtotal >= c.minAmount;
                return (
                  <button
                    key={c.code}
                    onClick={() => handleApplyPromoCode(c.code)}
                    disabled={!totalEligible}
                    className={`w-full p-3 rounded-2xl text-left border flex justify-between items-center transition-all ${
                      isSelected
                        ? "border-emerald-500 bg-emerald-50/20 text-emerald-800"
                        : !totalEligible
                        ? "border-slate-100 opacity-55 cursor-not-allowed bg-slate-50 text-slate-400"
                        : "border-slate-200 hover:border-slate-350 bg-slate-50 text-slate-750"
                    }`}
                  >
                    <div>
                      <span className="font-extrabold font-mono tracking-wider block text-xs">{c.code}</span>
                      <span className="text-[9px] text-slate-450 block mt-0.5">{c.description}</span>
                    </div>
                    <div className="flex-shrink-0">
                      {isSelected ? (
                        <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center">
                          <Check className="w-3 h-3" />
                        </div>
                      ) : (
                        <span className="text-[10px] font-extrabold text-emerald-600">Apply</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Delivery schedules widget */}
          <div className="bg-white dark:bg-zinc-905 border border-slate-200 dark:border-zinc-800 rounded-3xl p-5 shadow-xs text-left select-none space-y-4">
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-zinc-100 flex items-center gap-1.5">
              <Truck className="w-4.5 h-4.5 text-indigo-600" />
              Logistic Delivery Forecast
            </h3>
            
            <div className="space-y-3">
              <label className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 hover:border-indigo-200 transition-colors cursor-pointer">
                <input
                  type="radio"
                  name="shipping"
                  checked={shippingType === "standard"}
                  onChange={() => setShippingType("standard")}
                  className="w-4 h-4 text-indigo-600"
                />
                <div className="text-left leading-tight">
                  <span className="font-extrabold text-slate-800 dark:text-zinc-200 block text-xs">Standard Free Delivery</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Arrives Wednesday, June 17th</span>
                </div>
              </label>

              <label className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 hover:border-indigo-200 transition-colors cursor-pointer">
                <input
                  type="radio"
                  name="shipping"
                  checked={shippingType === "overnight"}
                  onChange={() => setShippingType("overnight")}
                  className="w-4 h-4 text-indigo-600"
                />
                <div className="text-left leading-tight">
                  <span className="font-extrabold text-slate-800 dark:text-zinc-200 block text-xs">Overnight Air Cargo (+$15)</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Arrives Tomorrow, June 15th guaranteed</span>
                </div>
              </label>
            </div>
          </div>

          {/* Order Checkout calculations summary */}
          <div className="bg-white dark:bg-zinc-909 border border-slate-220 dark:border-zinc-800 rounded-3xl p-5 shadow-md text-left select-none space-y-4 font-sans">
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-zinc-100 border-b pb-3 block">Order billing checkout</h3>

            <div className="space-y-2 text-xs font-semibold text-slate-650 dark:text-zinc-350">
              <div className="flex justify-between items-center">
                <span>Cart Subtotal:</span>
                <span className="text-slate-850 dark:text-zinc-150">{displayPrice(subtotal)}</span>
              </div>
              
              {bulkDiscountAmount > 0 && (
                <div className="flex justify-between items-center text-emerald-600">
                  <span>Volume Bulk Discount ({bulkDiscountPercent}%):</span>
                  <span>-{displayPrice(bulkDiscountAmount)}</span>
                </div>
              )}

              {couponDiscountAmount > 0 && (
                <div className="flex justify-between items-center text-emerald-600 font-bold">
                  <span>Claimed Coupon Discount:</span>
                  <span>-{displayPrice(couponDiscountAmount)}</span>
                </div>
              )}

              <div className="flex justify-between items-center">
                <span>Shipping fee:</span>
                <span className="text-slate-850 dark:text-zinc-150">
                  {shippingCost === 0 ? "FREE" : displayPrice(shippingCost)}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span>Estimated CGST/SGST taxes (8%):</span>
                <span className="text-slate-850 dark:text-zinc-150">{displayPrice(estimatedTax)}</span>
              </div>

              <div className="h-px bg-slate-100 dark:bg-zinc-800 my-2" />

              <div className="flex justify-between items-center text-sm font-extrabold text-slate-950 dark:text-white">
                <span>Grand Checkout Total:</span>
                <span className="text-base text-indigo-605">{displayPrice(grandTotal)}</span>
              </div>
            </div>

            {subtotal > 0 ? (
              <button
                onClick={() => onNavigate("checkout")}
                className="w-full h-11 bg-amber-500 hover:bg-amber-600 text-zinc-950 font-black text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer mt-4"
                id="cart-checkout-cta"
              >
                Proceed to Secure Checkout
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                disabled
                className="w-full h-11 bg-slate-150 text-slate-400 rounded-xl font-bold text-xs cursor-not-allowed mt-4"
              >
                Cart is currently Empty
              </button>
            )}

            <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 text-center leading-normal pt-2 select-none font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Payments secured by bank grade SSL authentication</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
