import React, { useState, useMemo } from "react";
import {
  MapPin,
  Gift,
  CreditCard,
  CheckCircle,
  ChevronRight,
  ShieldCheck,
  ShoppingBag,
  CircleCheck,
  CircleAlert,
  Calendar,
  Check,
  ArrowRight,
  Sparkles,
  Home,
  Briefcase,
  Lock,
  Plus,
  Compass,
  Truck,
  Heart,
  FileText
} from "lucide-react";
import { CartItem, Address, SavedCard, SavedUPI, Order } from "../types";

interface CheckoutFlowProps {
  cart: CartItem[];
  addresses: Address[];
  savedCards: SavedCard[];
  savedUPIs: SavedUPI[];
  activeCouponCode: string;
  coupons: any[];
  onPlaceOrder: (order: Order) => void;
  displayPrice: (val: number) => string;
}

export const luhnCheck = (numStr: string): boolean => {
  const clean = numStr.replace(/\D/g, "");
  if (!clean || clean.length < 13 || clean.length > 19) return false;
  let sum = 0;
  let shouldDouble = false;
  for (let i = clean.length - 1; i >= 0; i--) {
    let digit = parseInt(clean.charAt(i), 10);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
};

export const getCardBrand = (numStr: string): "visa" | "mastercard" | "amex" | "discover" | "generic" => {
  const clean = numStr.replace(/\D/g, "");
  if (clean.startsWith("4")) return "visa";
  if (/^5[1-5]/.test(clean) || /^22[2-9]/.test(clean)) return "mastercard";
  if (/^3[47]/.test(clean)) return "amex";
  if (/^6011|^65/.test(clean)) return "discover";
  return "generic";
};

export const CheckoutFlow: React.FC<CheckoutFlowProps> = ({
  cart,
  addresses,
  savedCards,
  savedUPIs,
  activeCouponCode,
  coupons,
  onPlaceOrder,
  displayPrice,
}) => {
  const [step, setStep] = useState<number>(1); // 1: Shipping, 2: Packing, 3: Payment & Place Order

  // Forms state
  const [selectedAddressId, setSelectedAddressId] = useState<string>(addresses[0]?.id || "");
  const [useNewAddress, setUseNewAddress] = useState<boolean>(false);
  const [newAddress, setNewAddress] = useState({
    firstName: "",
    lastName: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    pinCode: "",
    country: "India",
    phone: "",
    type: "home" as "home" | "work" | "other",
  });

  // Packing wrap options
  const [selectedPacking, setSelectedPacking] = useState<"standard" | "gift" | "eco">("standard");
  const [giftNoteMessage, setGiftNoteMessage] = useState<string>("");

  // Payment select
  const [paymentType, setPaymentType] = useState<"card" | "upi" | "cod">("card");
  const [selectedCardId, setSelectedCardId] = useState<string>(savedCards[0]?.id || "");
  const [newCardNumber, setNewCardNumber] = useState<string>("");
  const [newCardExpiry, setNewCardExpiry] = useState<string>("");
  const [newCardCVV, setNewCardCVV] = useState<string>("");
  const [newCardHolder, setNewCardHolder] = useState<string>("");

  // Focused state for card to simulate flip or CVV highlight
  const [isCVVFocused, setIsCVVFocused] = useState<boolean>(false);

  const [selectedUPIId, setSelectedUPIId] = useState<string>(savedUPIs[0]?.id || "");
  const [customUPI, setCustomUPI] = useState<string>("");

  const cardValidation = useMemo(() => {
    if (!newCardNumber) return { valid: false, brand: "generic" as const };
    const valid = luhnCheck(newCardNumber);
    const brand = getCardBrand(newCardNumber);
    return { valid, brand };
  }, [newCardNumber]);

  const upiValidation = useMemo(() => {
    if (!customUPI) return false;
    return /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/.test(customUPI); // validation of standard regex VPA handle
  }, [customUPI]);

  // Totals calculations
  const subtotal = cart.filter((item) => !item.savedForLater).reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const activeItemsCount = cart.filter((item) => !item.savedForLater).reduce((sum, item) => sum + item.quantity, 0);

  const bulkDiscountPercent = activeItemsCount >= 3 ? 10 : activeItemsCount >= 2 ? 5 : 0;
  const bulkDiscountAmount = subtotal * (bulkDiscountPercent / 105);

  const activeCoupon = coupons.find((c) => c.code === activeCouponCode && c.claimed);
  const couponDiscountAmount = useMemo(() => {
    if (!activeCoupon) return 0;
    const taxableTotal = subtotal - bulkDiscountAmount;
    if (taxableTotal >= activeCoupon.minAmount) {
      return taxableTotal * (activeCoupon.discountPercent / 100);
    }
    return 0;
  }, [activeCoupon, subtotal, bulkDiscountAmount]);

  const packingCost = selectedPacking === "gift" ? 5.0 : 0.0;
  const estimatedTax = (subtotal - bulkDiscountAmount - couponDiscountAmount + packingCost) * 0.08;
  const grandTotal = subtotal - bulkDiscountAmount - couponDiscountAmount + packingCost + estimatedTax;

  // Compile active address
  const activeAddress = useMemo(() => {
    if (useNewAddress) {
      return {
        id: "addr-" + Math.random().toString(36).substring(2, 5),
        firstName: newAddress.firstName,
        lastName: newAddress.lastName,
        addressLine1: newAddress.addressLine1,
        addressLine2: newAddress.addressLine2,
        city: newAddress.city,
        state: newAddress.state,
        pinCode: newAddress.pinCode,
        country: newAddress.country,
        phone: newAddress.phone,
        type: newAddress.type,
        isDefault: false,
      } as Address;
    }
    return (addresses.find((a) => a.id === selectedAddressId) || addresses[0]) as Address;
  }, [useNewAddress, newAddress, selectedAddressId, addresses]);

  const handlePlaceOrder = () => {
    // Generate simulated order object
    const simulatedOrder: Order = {
      id: "SMART-" + Math.floor(Math.random() * 900000 + 100000),
      date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
      status: "Placed",
      items: cart
        .filter((item) => !item.savedForLater)
        .map((item) => ({
          product: item.product,
          quantity: item.quantity,
          price: item.product.price,
          selectedColor: item.selectedColor,
          selectedSize: item.selectedSize,
          selectedConfig: item.selectedConfig,
        })),
      shippingAddress: activeAddress,
      deliveryMethod: { id: "std", name: "Standard HSR Courier service", price: 0, eta: "Wednesday, June 17th" },
      paymentMethod: paymentType === "card" ? "Credit Card" : paymentType === "upi" ? "UPI Handle" : "Cash on Delivery",
      paymentDetails: paymentType === "card" ? `${getCardBrand(newCardNumber).toUpperCase()} Card: **** **** **** ${newCardNumber.slice(-4) || "8829"}` : paymentType === "upi" ? (customUPI || "UPI handle default") : "Unpaid COD",
      totalSummary: {
        subtotal,
        shipping: 0,
        discount: bulkDiscountAmount + couponDiscountAmount,
        taxes: estimatedTax,
        grandTotal,
      },
      couponCodeUsed: activeCouponCode || undefined,
      trackingSteps: [
        { status: "Placed", date: "Just Now", description: "Your purchase has been verified and registered on ShopSmart cloud structures.", completed: true },
        { status: "Confirmed", date: "Soon", description: `HSR warehousing staff confirms inventory readiness.${selectedPacking === "gift" ? " Gift notes are queued for printing." : ""}`, completed: false },
        { status: "Shipped", date: "Scheduled", description: `En-route to dispatch center with ${selectedPacking} wrapping.`, completed: false },
        { status: "Out for Delivery", date: "Scheduled", description: "Dispatch master delivers directly to your door location.", completed: false },
        { status: "Delivered", date: "Schedule Date", description: "Handover is verified and invoice signature completed.", completed: false },
      ],
      returnEligibleCountdownDays: 30,
    };

    onPlaceOrder(simulatedOrder);
  };

  // Helper custom card formatter
  const formattedCardNumber = useMemo(() => {
    if (!newCardNumber) return "•••• •••• •••• ••••";
    const chunks = newCardNumber.match(/.{1,4}/g) || [];
    const formatted = chunks.join(" ");
    return formatted.padEnd(19, "•").substring(0, 19);
  }, [newCardNumber]);

  return (
    <div className="font-sans min-h-screen bg-neutral-50 dark:bg-zinc-950 pb-24 text-xs">
      {/* Top Stepper Track Ribbon */}
      <section className="bg-white dark:bg-zinc-900 border-b border-slate-200 dark:border-zinc-800 py-8 text-center shadow-xs">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center justify-between relative">
            {/* Background connection progress lines */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-100 dark:bg-zinc-800 -translate-y-1/2 z-0" />
            
            {/* Animated current state bar fill */}
            <div 
              className="absolute top-1/2 left-0 h-0.5 bg-indigo-600 -translate-y-1/2 transition-all duration-500 z-0" 
              style={{ width: step === 1 ? "0%" : step === 2 ? "50%" : "100%" }}
            />

            {/* Stepper Node 1 */}
            <button
              onClick={() => step > 1 && setStep(1)}
              className="flex flex-col items-center gap-2 relative z-10 focus:outline-none group cursor-pointer"
            >
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold font-mono text-sm transition-all shadow-md ${
                  step >= 1 
                    ? "bg-indigo-600 text-white ring-4 ring-indigo-100 dark:ring-indigo-950" 
                    : "bg-white dark:bg-zinc-800 text-slate-400 border border-slate-200 dark:border-zinc-700"
                }`}
              >
                {step > 1 ? <Check className="w-5 h-5 text-white" /> : "1"}
              </div>
              <span className={`font-extrabold tracking-tight ${step >= 1 ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400"}`}>
                Shipping Drop
              </span>
            </button>

            {/* Stepper Node 2 */}
            <button
              onClick={() => step > 2 && setStep(2)}
              className="flex flex-col items-center gap-2 relative z-10 focus:outline-none group cursor-pointer"
            >
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold font-mono text-sm transition-all shadow-md ${
                  step >= 2 
                    ? "bg-indigo-600 text-white ring-4 ring-indigo-100 dark:ring-indigo-950" 
                    : "bg-white dark:bg-zinc-805 text-slate-400 border border-slate-200 dark:border-zinc-700"
                }`}
              >
                {step > 2 ? <Check className="w-5 h-5 text-white" /> : "2"}
              </div>
              <span className={`font-extrabold tracking-tight ${step >= 2 ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400"}`}>
                Packaging Wrap
              </span>
            </button>

            {/* Stepper Node 3 */}
            <div className="flex flex-col items-center gap-2 relative z-10 select-none">
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold font-mono text-sm transition-all shadow-md ${
                  step >= 3 
                    ? "bg-indigo-600 text-white ring-4 ring-indigo-100 dark:ring-indigo-950" 
                    : "bg-white dark:bg-zinc-800 text-slate-400 border border-slate-200 dark:border-zinc-700"
                }`}
              >
                3
              </div>
              <span className={`font-extrabold tracking-tight ${step >= 3 ? "text-indigo-650 dark:text-indigo-400" : "text-slate-400"}`}>
                Secure Payment
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main flow grids */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            
            {/* Step 1: Shipping destination */}
            {step === 1 && (
              <div className="bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl p-6 md:p-8 shadow-sm transition-all duration-300">
                <div className="flex justify-between items-center border-b border-slate-100 dark:border-zinc-800 pb-5 mb-6">
                  <h2 className="font-extrabold text-base text-slate-900 dark:text-zinc-100 flex items-center gap-2.5">
                    <div className="p-2 bg-indigo-50 dark:bg-indigo-950/40 rounded-xl">
                      <MapPin className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    Configure Delivery Destination
                  </h2>
                  <span className="text-xs text-slate-400 font-mono">1 of 3</span>
                </div>

                <div className="space-y-6">
                  {/* Select saved */}
                  {!useNewAddress && (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Choose Saved Address</span>
                        <span className="text-[10px] bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 px-2 py-0.5 rounded-full font-bold">
                          {addresses.length} Available Locations
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {addresses.map((addr) => {
                          const isSel = selectedAddressId === addr.id;
                          return (
                            <div
                              key={addr.id}
                              onClick={() => setSelectedAddressId(addr.id)}
                              className={`p-5 rounded-2xl border text-left cursor-pointer transition-all relative overflow-hidden group ${
                                isSel
                                  ? "border-indigo-600 bg-indigo-50/10 shadow-md ring-1 ring-indigo-600"
                                  : "border-slate-200 hover:border-indigo-200 dark:border-zinc-800 dark:hover:border-zinc-700 bg-white dark:bg-zinc-900 shadow-xs"
                              }`}
                            >
                              {/* Selected check ornament */}
                              {isSel && (
                                <div className="absolute top-0 right-0 w-8 h-8 bg-indigo-600 flex items-center justify-center rounded-bl-xl text-white">
                                  <Check className="w-4 h-4 text-white" />
                                </div>
                              )}

                              <div className="flex items-center gap-2 mb-2 pr-4">
                                {addr.type === "home" ? (
                                  <Home className="w-4 h-4 text-slate-400 dark:text-zinc-500" />
                                ) : (
                                  <Briefcase className="w-4 h-4 text-slate-400 dark:text-zinc-500" />
                                )}
                                <span className="font-extrabold text-sm text-slate-800 dark:text-zinc-200">
                                  {addr.firstName} {addr.lastName}
                                </span>
                              </div>

                              <p className="text-slate-500 dark:text-zinc-400 leading-relaxed text-xs">
                                {addr.addressLine1}
                                {addr.addressLine2 ? `, ${addr.addressLine2}` : ""}
                              </p>
                              <p className="text-slate-500 dark:text-zinc-400 font-medium text-xs mt-0.5">
                                {addr.city}, {addr.state} - <span className="font-mono text-slate-900 dark:text-white font-bold">{addr.pinCode}</span>
                              </p>
                              
                              <div className="flex items-center justify-between border-t border-slate-100 dark:border-zinc-800/60 pt-3 mt-4">
                                <span className="text-[10px] text-slate-400 font-mono">Mobile: {addr.phone}</span>
                                <span className="text-[9px] uppercase font-bold text-slate-400 bg-slate-50 dark:bg-zinc-850 p-0.5 px-2 rounded-full border border-slate-100 dark:border-zinc-800">
                                  {addr.type}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Toggle new option */}
                  <div className="pt-2 flex">
                    <button
                      onClick={() => setUseNewAddress(!useNewAddress)}
                      className="font-extrabold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 flex items-center gap-1.5 cursor-pointer bg-indigo-50 dark:bg-indigo-950/20 px-4 py-2 rounded-xl border border-indigo-100/50 dark:border-indigo-950 transition-colors"
                    >
                      {useNewAddress ? (
                        <>
                          <span>← Use Saved Address</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" />
                          <span>Add New Drop Location Address</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* New address forms */}
                  {useNewAddress && (
                    <div className="space-y-4 pt-5 border-t border-slate-100 dark:border-zinc-800/80">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Shipping Drop Location Form</span>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] text-slate-400 uppercase font-black block mb-1">First Name</label>
                          <input
                            type="text"
                            placeholder="e.g. Suvesh"
                            value={newAddress.firstName}
                            onChange={(e) => setNewAddress({ ...newAddress, firstName: e.target.value })}
                            className="w-full h-11 px-3 border border-slate-200 dark:border-zinc-700 rounded-xl bg-slate-50 dark:bg-zinc-800 text-xs text-slate-800 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-600 transition-shadow placeholder-slate-400"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-400 uppercase font-black block mb-1">Last Name</label>
                          <input
                            type="text"
                            placeholder="e.g. Kumar"
                            value={newAddress.lastName}
                            onChange={(e) => setNewAddress({ ...newAddress, lastName: e.target.value })}
                            className="w-full h-11 px-3 border border-slate-200 dark:border-zinc-700 rounded-xl bg-slate-50 dark:bg-zinc-800 text-xs text-slate-800 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-600 transition-shadow placeholder-slate-400"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="text-[10px] text-slate-400 uppercase font-black block mb-1">Address Line 1</label>
                          <input
                            type="text"
                            placeholder="Street, flat address details"
                            value={newAddress.addressLine1}
                            onChange={(e) => setNewAddress({ ...newAddress, addressLine1: e.target.value })}
                            className="w-full h-11 px-3 border border-slate-200 dark:border-zinc-700/80 rounded-xl bg-slate-50 dark:bg-zinc-800 text-xs text-slate-800 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-600 transition-shadow placeholder-slate-400"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="text-[10px] text-slate-400 uppercase font-black block mb-1">Address Line 2 (Optional)</label>
                          <input
                            type="text"
                            placeholder="Apartment, suite, landmark info"
                            value={newAddress.addressLine2}
                            onChange={(e) => setNewAddress({ ...newAddress, addressLine2: e.target.value })}
                            className="w-full h-11 px-3 border border-slate-200 dark:border-zinc-700/80 rounded-xl bg-slate-50 dark:bg-zinc-800 text-xs text-slate-800 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-600 transition-shadow placeholder-slate-400"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-400 uppercase font-black block mb-1">City</label>
                          <input
                            type="text"
                            placeholder="e.g. Bengaluru"
                            value={newAddress.city}
                            onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                            className="w-full h-11 px-3 border border-slate-200 dark:border-zinc-700 rounded-xl bg-slate-50 dark:bg-zinc-800 text-xs text-slate-800 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-600 transition-shadow placeholder-slate-400"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-400 uppercase font-black block mb-1">Postal PIN Code</label>
                          <input
                            type="text"
                            maxLength={6}
                            placeholder="e.g. 560102"
                            value={newAddress.pinCode}
                            onChange={(e) => setNewAddress({ ...newAddress, pinCode: e.target.value })}
                            className="w-full h-11 px-3 border border-slate-200 dark:border-zinc-700 rounded-xl bg-slate-50 dark:bg-zinc-800 text-xs text-slate-800 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-600 transition-shadow placeholder-slate-400"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-400 uppercase font-black block mb-1">Primary Mobile Phone</label>
                          <input
                            type="tel"
                            placeholder="+91 98765 43210"
                            value={newAddress.phone}
                            onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                            className="w-full h-11 px-3 border border-slate-200 dark:border-zinc-700 rounded-xl bg-slate-50 dark:bg-zinc-800 text-xs text-slate-800 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-600 transition-shadow placeholder-slate-400"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-400 uppercase font-black block mb-1">Address Tag category</label>
                          <select
                            value={newAddress.type}
                            onChange={(e) => setNewAddress({ ...newAddress, type: e.target.value as any })}
                            className="w-full h-11 px-3 border border-slate-200 dark:border-zinc-700 rounded-xl bg-slate-50 dark:bg-zinc-800 text-xs text-slate-800 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-600 transition-shadow cursor-pointer"
                          >
                            <option value="home">Home Drop-off</option>
                            <option value="work">Business Office Drop</option>
                            <option value="other">Other drop zone</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Validate and proceed */}
                  <div className="pt-6 border-t border-slate-100 dark:border-zinc-800 flex justify-end">
                    <button
                      onClick={() => setStep(2)}
                      className="bg-indigo-650 hover:bg-indigo-700 text-white dark:bg-indigo-600 dark:hover:bg-indigo-500 h-11 px-6 rounded-xl font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-md shadow-indigo-600/10 hover:shadow-lg hover:shadow-indigo-600/20"
                      id="checkout-step-1-next"
                    >
                      Configure Packaging Wrap
                      <ChevronRight className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Packaging Wrap choice */}
            {step === 2 && (
              <div className="bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl p-6 md:p-8 shadow-sm transition-all duration-300">
                <div className="flex justify-between items-center border-b border-slate-100 dark:border-zinc-800 pb-5 mb-6">
                  <h2 className="font-extrabold text-base text-slate-909 dark:text-zinc-100 flex items-center gap-2.5">
                    <div className="p-2 bg-indigo-50 dark:bg-indigo-950/40 rounded-xl">
                      <Gift className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    Select Shipment Parcel Wrapping
                  </h2>
                  <span className="text-xs text-slate-400 font-mono">2 of 3</span>
                </div>

                <div className="space-y-6">
                  <p className="text-xs text-slate-500 leading-normal dark:text-zinc-400">
                    Your audio product receives secure bubble cargo casing. Upgrade to a premium gift box package complete with personal messaging text options, or select fully organic starchy biodegradable wrappers.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Standard wrap */}
                    <div
                      onClick={() => setSelectedPacking("standard")}
                      className={`p-5 rounded-2xl border cursor-pointer text-left transition-all flex flex-col justify-between relative group ${
                        selectedPacking === "standard"
                          ? "border-indigo-600 bg-indigo-50/10 shadow-md ring-1 ring-indigo-600"
                          : "border-slate-200 dark:border-zinc-800 hover:border-slate-350 dark:hover:border-zinc-700 bg-white dark:bg-zinc-900"
                      }`}
                    >
                      <div className="text-left text-xs mb-4">
                        <div className="flex justify-between items-center">
                          <span className="p-1 px-2 rounded bg-slate-100 dark:bg-zinc-800 text-[9px] uppercase font-bold text-slate-500">
                            Secure standard
                          </span>
                          <div className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center ${selectedPacking === "standard" ? "border-indigo-650 bg-indigo-600" : "border-slate-300"}`}>
                            {selectedPacking === "standard" && <div className="w-2 h-2 rounded-full bg-white" />}
                          </div>
                        </div>

                        <span className="font-extrabold text-sm text-slate-900 dark:text-zinc-100 block mt-3">
                          Standard Cargo Wrap
                        </span>
                        <span className="text-xs text-slate-400 block mt-1 leading-normal">
                          Cardboard shield fitted with micro cell double foam layers.
                        </span>
                      </div>
                      <span className="text-emerald-600 dark:text-emerald-400 block font-bold text-xs">
                        FREE Packaging
                      </span>
                    </div>

                    {/* Premium gift wrap */}
                    <div
                      onClick={() => setSelectedPacking("gift")}
                      className={`p-5 rounded-2xl border cursor-pointer text-left transition-all flex flex-col justify-between relative group ${
                        selectedPacking === "gift"
                          ? "border-indigo-600 bg-indigo-50/15 shadow-md ring-1 ring-indigo-600"
                          : "border-slate-200 dark:border-zinc-800 hover:border-slate-350 dark:hover:border-zinc-700 bg-white dark:bg-zinc-900"
                      }`}
                    >
                      <div className="text-left text-xs mb-4">
                        <div className="flex justify-between items-center">
                          <span className="p-1 px-2 rounded bg-amber-500/10 text-[9px] uppercase font-bold text-amber-600 flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-amber-500 animate-pulse" />
                            Premium Golden Case
                          </span>
                          <div className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center ${selectedPacking === "gift" ? "border-indigo-650 bg-indigo-600" : "border-slate-300"}`}>
                            {selectedPacking === "gift" && <div className="w-2 h-2 rounded-full bg-white" />}
                          </div>
                        </div>

                        <span className="font-extrabold text-sm text-slate-900 dark:text-zinc-105 block mt-3">
                          Luxury Gift Box
                        </span>
                        <span className="text-xs text-slate-400 block mt-1 leading-normal">
                          Certified satin velvet textured exterior casing with custom notes.
                        </span>
                      </div>
                      <span className="text-indigo-600 dark:text-indigo-400 block font-black text-xs">
                        +5.00 INR flat fee
                      </span>
                    </div>

                    {/* Eco wrap */}
                    <div
                      onClick={() => setSelectedPacking("eco")}
                      className={`p-5 rounded-2xl border cursor-pointer text-left transition-all flex flex-col justify-between relative group ${
                        selectedPacking === "eco"
                          ? "border-indigo-600 bg-indigo-50/10 shadow-md ring-1 ring-indigo-600"
                          : "border-slate-200 dark:border-zinc-800 hover:border-slate-350 dark:hover:border-zinc-700 bg-white dark:bg-zinc-900"
                      }`}
                    >
                      <div className="text-left text-xs mb-4">
                        <div className="flex justify-between items-center">
                          <span className="p-1 px-2 rounded bg-emerald-500/10 text-[9px] uppercase font-bold text-emerald-600">
                            100% Bio-Envelope
                          </span>
                          <div className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center ${selectedPacking === "eco" ? "border-indigo-655 bg-indigo-600" : "border-slate-300"}`}>
                            {selectedPacking === "eco" && <div className="w-2 h-2 rounded-full bg-white" />}
                          </div>
                        </div>

                        <span className="font-extrabold text-sm text-slate-900 dark:text-zinc-100 block mt-3">
                          Organic Plant Starch
                        </span>
                        <span className="text-xs text-slate-400 block mt-1 leading-normal">
                          Starch starch envelopes, fully compostable water-soluble design.
                        </span>
                      </div>
                      <span className="text-emerald-600 dark:text-emerald-400 block font-bold text-xs">
                        FREE Packaging
                      </span>
                    </div>
                  </div>

                  {/* Conditional Customized Note Section for Premium Gift wrap */}
                  {selectedPacking === "gift" && (
                    <div className="p-4 bg-amber-500/5 dark:bg-amber-950/20 border border-amber-500/10 rounded-2xl animate-fadeIn text-left space-y-3">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4.5 h-4.5 text-amber-600" />
                        <span className="font-bold text-slate-800 dark:text-zinc-200">Personalize Your Printed Card Message</span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-normal">
                        Type a customized note below. Our warehousing crew will print it onto an elegant silk greetings card placed right inside the packaging container box!
                      </p>
                      <textarea
                        value={giftNoteMessage}
                        onChange={(e) => setGiftNoteMessage(e.target.value)}
                        placeholder="e.g. Happy Birthday Suvesh! Cheers to pristine audio and smart listening. From, ShopSmart Teams..."
                        className="w-full h-20 p-3 rounded-xl border border-amber-500/15 focus:ring-1 focus:ring-amber-500 focus:outline-none bg-white dark:bg-zinc-800 text-xs text-slate-800 dark:text-zinc-100 leading-relaxed placeholder-slate-400"
                        maxLength={180}
                      />
                      <div className="text-[10px] text-slate-400 text-right font-mono">
                        {giftNoteMessage.length}/180 characters limit
                      </div>
                    </div>
                  )}

                  {/* Navigation steps */}
                  <div className="pt-6 border-t border-slate-100 dark:border-zinc-800 flex justify-between items-center mt-6">
                    <button
                      onClick={() => setStep(1)}
                      className="text-slate-500 hover:text-indigo-600 font-extrabold bg-slate-100 hover:bg-indigo-50 dark:bg-zinc-800 dark:hover:bg-zinc-750 px-4 py-2.5 rounded-xl transition-colors"
                    >
                      &larr; Back to Shipping
                    </button>
                    <button
                      onClick={() => setStep(3)}
                      className="bg-indigo-650 hover:bg-indigo-700 text-white dark:bg-indigo-600 dark:hover:bg-indigo-500 font-bold h-11 px-6 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer shadow-md"
                      id="checkout-step-2-next"
                    >
                      Configure Payment Method
                      <ChevronRight className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Payment select gate */}
            {step === 3 && (
              <div className="bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl p-6 md:p-8 shadow-sm transition-all duration-300">
                <div className="flex justify-between items-center border-b border-slate-100 dark:border-zinc-800 pb-5 mb-6">
                  <h2 className="font-extrabold text-base text-slate-910 dark:text-zinc-100 flex items-center gap-2.5">
                    <div className="p-2 bg-indigo-50 dark:bg-indigo-950/40 rounded-xl">
                      <CreditCard className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    Configure Multi-Gate Secure Payment
                  </h2>
                  <span className="text-xs text-slate-400 font-mono">3 of 3</span>
                </div>

                {/* Tab layout selectors */}
                <div className="grid grid-cols-3 gap-2 bg-slate-100/60 dark:bg-zinc-850 p-1.5 rounded-2xl mb-6">
                  <button
                    onClick={() => setPaymentType("card")}
                    className={`py-3 rounded-xl text-xs font-extrabold transition-all duration-200 cursor-pointer flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
                      paymentType === "card"
                        ? "bg-white dark:bg-zinc-800 text-indigo-650 dark:text-indigo-400 shadow-sm border border-slate-200/30"
                        : "text-slate-500 hover:text-slate-700 dark:hover:text-zinc-300"
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Card Visa/MC</span>
                  </button>
                  
                  <button
                    onClick={() => setPaymentType("upi")}
                    className={`py-3 rounded-xl text-xs font-extrabold transition-all duration-200 cursor-pointer flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
                      paymentType === "upi"
                        ? "bg-white dark:bg-zinc-800 text-indigo-650 dark:text-indigo-400 shadow-sm border border-slate-200/30"
                        : "text-slate-500 hover:text-slate-700 dark:hover:text-zinc-300"
                    }`}
                  >
                    <Compass className="w-4 h-4" />
                    <span>UPI Handle</span>
                  </button>
                  
                  <button
                    onClick={() => setPaymentType("cod")}
                    className={`py-3 rounded-xl text-xs font-extrabold transition-all duration-200 cursor-pointer flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
                      paymentType === "cod"
                        ? "bg-white dark:bg-zinc-800 text-indigo-650 dark:text-indigo-400 shadow-sm border border-slate-200/30"
                        : "text-slate-500 hover:text-slate-700 dark:hover:text-zinc-300"
                    }`}
                  >
                    <Truck className="w-4 h-4" />
                    <span>COD Cash</span>
                  </button>
                </div>

                {/* Sub-form selectors */}
                {paymentType === "card" && (
                  <div className="space-y-6">
                    
                    {/* Live Realistic Credit Card Previewer */}
                    <div className="relative group perspective">
                      <div 
                        className={`w-full max-w-sm mx-auto aspect-[1.586/1] rounded-2xl p-6 flex flex-col justify-between text-white shadow-lg saturate-130 transition-all duration-500 transform-style preserve-3d relative ${
                          cardValidation.brand === "visa"
                            ? "bg-gradient-to-tr from-blue-700 via-indigo-700 to-slate-900"
                            : cardValidation.brand === "mastercard"
                            ? "bg-gradient-to-tr from-rose-600 via-orange-600 to-amber-950"
                            : cardValidation.brand === "amex"
                            ? "bg-gradient-to-tr from-emerald-700 via-teal-700 to-zinc-900"
                            : cardValidation.brand === "discover"
                            ? "bg-gradient-to-tr from-amber-600 via-orange-700 to-stone-900"
                            : "bg-gradient-to-tr from-slate-800 via-indigo-950 to-zinc-900"
                        }`}
                      >
                        {/* Metallic shining chip illustration */}
                        <div className="flex justify-between items-start">
                          <div className="w-10 h-8 rounded bg-gradient-to-br from-amber-200 via-amber-300 to-amber-100 flex items-center justify-center relative overflow-hidden border border-amber-400/20 shadow-xs">
                            <div className="absolute inset-0 bg-radial-gradient flex flex-wrap gap-1 p-0.5 opacity-60">
                              <div className="w-3.5 h-1 border-r border-b border-amber-600/40" />
                              <div className="w-3.5 h-1 border-b border-amber-600/40" />
                              <div className="w-3.5 h-1 border-l border-b border-amber-600/40" />
                              <div className="w-3.5 h-1.5 border-r border-amber-600/40" />
                              <div className="w-3.5 h-1.5 border-l border-amber-600/40" />
                            </div>
                          </div>
                          
                          {/* Brand label */}
                          <span className="font-extrabold uppercase italic tracking-widest text-xs tracking-tighter opacity-80 bg-white/10 px-2 py-1 rounded-md backdrop-blur-xs">
                            {cardValidation.brand === "generic" ? "ShopSmart Secure" : cardValidation.brand}
                          </span>
                        </div>

                        {/* Card Number */}
                        <div className="my-3 text-center">
                          <span className="font-mono text-base tracking-widest text-[15px] block font-semibold drop-shadow-md">
                            {formattedCardNumber}
                          </span>
                        </div>

                        {/* Holder Details */}
                        <div className="flex justify-between items-end border-t border-white/10 pt-3">
                          <div className="text-left">
                            <span className="text-[8px] uppercase tracking-wider text-slate-300 block">Cardholder</span>
                            <span className="font-mono text-[10px] tracking-wide block uppercase font-bold text-white truncate max-w-[180px]">
                              {newCardHolder || "Suvesh Kumar"}
                            </span>
                          </div>
                          <div className="text-right">
                            <span className="text-[8px] uppercase tracking-wider text-slate-300 block">Expires</span>
                            <span className="font-mono text-[10px] tracking-wider block font-bold text-white">
                              {newCardExpiry || "MM/YY"}
                            </span>
                          </div>
                          <div className="text-right">
                            <span className="text-[8px] uppercase tracking-wider text-slate-300 block">CVV</span>
                            <span className="font-mono text-[10px] tracking-widest block font-extrabold text-amber-300 bg-white/10 px-1.5 py-0.5 rounded">
                              {isCVVFocused ? (newCardCVV || "•••") : "•••"}
                            </span>
                          </div>
                        </div>

                        {/* Holographic Security Overlay circle */}
                        <div className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-gradient-to-tr from-white/5 to-white/10 pointer-events-none blur-md" />
                      </div>
                    </div>

                    {/* Inputs */}
                    <div className="space-y-4 max-w-md mx-auto text-left">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block">Input Card Details (Luhn Verification)</span>
                      
                      <div className="space-y-3">
                        <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Cardholder Name</label>
                          <input
                            type="text"
                            placeholder="e.g. Suvesh Kumar"
                            value={newCardHolder}
                            onChange={(e) => setNewCardHolder(e.target.value)}
                            onFocus={() => setIsCVVFocused(false)}
                            className="w-full h-11 px-3 border border-slate-200 dark:border-zinc-700 rounded-xl bg-slate-50 dark:bg-zinc-800 text-xs text-slate-800 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-600 placeholder-slate-400 transition-shadow"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Credit Card Number</label>
                          <div className="relative">
                            <input
                              type="text"
                              maxLength={16}
                              value={newCardNumber}
                              onChange={(e) => setNewCardNumber(e.target.value.replace(/\D/g, "").slice(0, 16))}
                              onFocus={() => setIsCVVFocused(false)}
                              placeholder="e.g. 4532728912345678"
                              className="w-full h-11 px-3 pr-10 border border-slate-200 dark:border-zinc-700/80 rounded-xl bg-slate-50 dark:bg-zinc-800 text-xs text-slate-800 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-600 placeholder-slate-400 transition-shadow"
                            />
                            {/* Alert valid indicators checkmark */}
                            {newCardNumber && (
                              <div className="absolute right-3 top-3">
                                {cardValidation.valid ? (
                                  <CircleCheck className="w-5 h-5 text-emerald-500" />
                                ) : (
                                  <CircleAlert className="w-5 h-5 text-rose-500 animate-pulse" />
                                )}
                              </div>
                            )}
                          </div>
                          {newCardNumber && (
                            <div className="flex justify-between items-center text-[9px] mt-1.5 font-bold font-mono">
                              <span className="text-slate-400 dark:text-zinc-500 capitalize">Detected brand: <b className="text-indigo-600 dark:text-indigo-400">{cardValidation.brand}</b></span>
                              <span className={cardValidation.valid ? "text-emerald-600 dark:text-emerald-400" : "text-rose-500 italic animate-pulse"}>
                                {cardValidation.valid ? "Luhn Format checks: VALID ✓" : "Format is invalid! Try standard Visa 4xxx..."}
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Expiry Date</label>
                            <input
                              type="text"
                              placeholder="MM/YY"
                              maxLength={5}
                              value={newCardExpiry}
                              onChange={(e) => {
                                let val = e.target.value.replace(/\D/g, "");
                                if (val.length > 2) {
                                  val = val.substring(0, 2) + "/" + val.substring(2, 4);
                                }
                                setNewCardExpiry(val);
                              }}
                              onFocus={() => setIsCVVFocused(false)}
                              className="w-full h-11 px-3 border border-slate-200 dark:border-zinc-700/80 rounded-xl bg-slate-50 dark:bg-zinc-800 text-xs text-slate-800 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-600 placeholder-slate-400 transition-shadow"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">CVV Code</label>
                            <input
                              type="password"
                              placeholder="123"
                              maxLength={3}
                              value={newCardCVV}
                              onChange={(e) => setNewCardCVV(e.target.value.replace(/\D/g, ""))}
                              onFocus={() => setIsCVVFocused(true)}
                              onBlur={() => setIsCVVFocused(false)}
                              className="w-full h-11 px-3 border border-slate-200 dark:border-zinc-700/80 rounded-xl bg-slate-50 dark:bg-zinc-800 text-xs text-slate-800 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-600 placeholder-slate-400 transition-shadow"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {paymentType === "upi" && (
                  <div className="space-y-6 text-left max-w-md mx-auto">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block">Configure UPI Virtual Handle</span>
                    
                    {/* Visual Preset selection cards */}
                    <div className="space-y-3">
                      <span className="text-[10px] text-slate-400 font-black block">Tap Quick-Use App Presets</span>
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          type="button"
                          onClick={() => setCustomUPI("suveshkumar9@okaxis")}
                          className="h-10 border border-slate-200 dark:border-zinc-800 hover:border-indigo-300 dark:hover:border-indigo-950 hover:bg-slate-50 dark:hover:bg-zinc-850 rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-colors"
                        >
                          <span className="font-extrabold text-blue-600 font-mono text-[10px]">Google Pay</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setCustomUPI("suvesh@ybl")}
                          className="h-10 border border-slate-200 dark:border-zinc-800 hover:border-violet-300 dark:hover:border-violet-950 hover:bg-slate-50 dark:hover:bg-zinc-850 rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-colors"
                        >
                          <span className="font-extrabold text-violet-600 font-mono text-[10px]">PhonePe</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setCustomUPI("suveshkumar58@paytm")}
                          className="h-10 border border-slate-200 dark:border-zinc-800 hover:border-sky-305 dark:hover:border-sky-950 hover:bg-slate-50 dark:hover:bg-zinc-850 rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-colors"
                        >
                          <span className="font-extrabold text-sky-500 font-mono text-[10px]">Paytm</span>
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase mb-1 block">Your custom VPA Handle Address</label>
                      <div className="relative">
                        <input
                          type="text"
                          value={customUPI}
                          onChange={(e) => setCustomUPI(e.target.value)}
                          placeholder="e.g. suveshkumar9@okaxis"
                          className="w-full h-11 px-3 pr-10 border border-slate-200 dark:border-zinc-700 rounded-xl bg-slate-50 dark:bg-zinc-800 text-xs text-slate-800 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-600 placeholder-slate-400 transition-shadow select-text"
                        />
                        {customUPI && (
                          <div className="absolute right-3 top-3">
                            {upiValidation ? (
                              <CircleCheck className="w-5 h-5 text-emerald-500 animate-pulse" />
                            ) : (
                              <CircleAlert className="w-5 h-5 text-amber-500 animate-pulse" />
                            )}
                          </div>
                        )}
                      </div>
                      {customUPI && (
                        <p className={`text-[9px] mt-1.5 font-bold font-mono uppercase ${upiValidation ? "text-emerald-600" : "text-amber-500 animate-pulse"}`}>
                          {upiValidation ? "Format Verified and Linkable ✓" : "Format requires standard '@provider' signature"}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {paymentType === "cod" && (
                  <div className="space-y-4 max-w-sm mx-auto p-5 rounded-2xl bg-amber-500/5 dark:bg-amber-900/10 border border-amber-500/20 text-left animate-fadeIn">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-amber-100 dark:bg-amber-950 rounded-lg">
                        <CircleAlert className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                      </div>
                      <span className="font-extrabold text-amber-700 dark:text-amber-400 block text-xs uppercase tracking-tight">Standard Cash On Delivery</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                      We offer Cash/UPI handover at door drop deliveries. Standard HSR Courier logistics ensures contact-free OTP verification sent via sms directly at physical parcel drop triggers.
                    </p>
                    <div className="text-[10px] text-slate-400 font-mono italic">
                      Note: Package is kept sealed until OTP check completion.
                    </div>
                  </div>
                )}

                {/* Steppers navigation */}
                <div className="pt-6 border-t border-slate-100 dark:border-zinc-800 mt-8 flex justify-between items-center">
                  <button
                    onClick={() => setStep(2)}
                    className="text-slate-500 hover:text-indigo-600 font-extrabold bg-slate-100 hover:bg-indigo-50 dark:bg-zinc-800 dark:hover:bg-zinc-750 px-4 py-2.5 rounded-xl transition-colors"
                  >
                    &larr; Back to Packaging
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={
                      paymentType === "card" && !cardValidation.valid && newCardNumber.length > 0
                    }
                    className="bg-emerald-600 hover:bg-emerald-700 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 font-extrabold h-11 px-6 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer shadow-md shadow-emerald-600/10 hover:shadow-lg hover:shadow-emerald-600/20"
                    id="place-order-final-btn"
                  >
                    Secure payment & Place order
                    <ArrowRight className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Checkout billing summaries column right */}
          <div className="space-y-6">
            {/* Address chosen summary card */}
            <div className="bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl p-5 md:p-6 shadow-xs text-left">
              <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 block mb-3">Delivery address Summary</span>
              
              <div className="leading-tight flex items-start gap-2.5">
                <div className="p-2 bg-indigo-50 dark:bg-indigo-950/40 rounded-xl mt-0.5">
                  <MapPin className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <span className="font-extrabold text-slate-800 dark:text-zinc-100 block text-xs">
                    {activeAddress.firstName} {activeAddress.lastName}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-zinc-400 block leading-relaxed mt-1">
                    {activeAddress.addressLine1}
                    {activeAddress.addressLine2 ? `, ${activeAddress.addressLine2}` : ""}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-zinc-400 block leading-tight">
                    {activeAddress.city}, {activeAddress.state}
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-2 font-mono">ZIP/PIN Code: <b className="text-slate-700 dark:text-slate-300">{activeAddress.pinCode}</b></span>
                  <span className="text-[10px] text-slate-400 block font-mono">Mobile Contact: <b className="text-slate-700 dark:text-slate-300">{activeAddress.phone}</b></span>
                </div>
              </div>
            </div>

            {/* Packaging and Messages Summary if applicable */}
            {selectedPacking === "gift" && (
              <div className="bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl p-5 md:p-6 shadow-xs text-left">
                <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 block mb-3">Custom Note Preview</span>
                <div className="flex items-start gap-2.5">
                  <div className="p-2 bg-amber-500/10 rounded-xl mt-0.5">
                    <Gift className="w-4 h-4 text-amber-600" />
                  </div>
                  <div className="space-y-1">
                    <span className="font-bold text-xs text-slate-800 dark:text-zinc-100 block">Personalised Greetings Card</span>
                    <p className="text-slate-500 dark:text-zinc-400 italic text-[11px] leading-relaxed break-words max-w-[200px]">
                      "{giftNoteMessage || "Enjoy your premium audio gear! Cheers."}"
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Cost breakdown totals */}
            <div className="bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl p-6 shadow-md text-left select-none space-y-4 font-sans">
              <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-450 block pb-1 border-b border-slate-100 dark:border-zinc-800">
                Billing Details Breakdown
              </span>

              <div className="space-y-3.5 text-xs font-semibold text-slate-600 dark:text-zinc-400">
                <div className="flex justify-between items-center text-slate-500">
                  <span>Subtotal ({activeItemsCount} items):</span>
                  <span className="text-slate-800 dark:text-zinc-100">{displayPrice(subtotal)}</span>
                </div>

                {bulkDiscountAmount > 0 && (
                  <div className="flex justify-between items-center text-emerald-600 dark:text-emerald-400 font-medium">
                    <span>Bulk quantity promotion:</span>
                    <span>-{displayPrice(bulkDiscountAmount)}</span>
                  </div>
                )}

                {couponDiscountAmount > 0 && (
                  <div className="flex justify-between items-center text-emerald-600 dark:text-emerald-400 font-bold">
                    <span>Applied Coupon discount:</span>
                    <span>-{displayPrice(couponDiscountAmount)}</span>
                  </div>
                )}

                {paymentType === "card" && !cardValidation.valid && (
                  <div className="text-[10px] text-rose-500 py-1.5 bg-rose-500/5 px-2.5 rounded font-sans leading-normal">
                    💳 Luhn validation active. Card fields require valid structures/prefixes (e.g. starting with Visa 4xx).
                  </div>
                )}

                {packingCost > 0 && (
                  <div className="flex justify-between items-center text-indigo-600 dark:text-indigo-400 font-bold">
                    <span>Premium luxury wrap fee:</span>
                    <span>{displayPrice(packingCost)}</span>
                  </div>
                )}

                <div className="flex justify-between items-center text-slate-500">
                  <span>Shipping Cargo Fee:</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-extrabold bg-emerald-50 dark:bg-emerald-950/20 px-2 py-0.5 rounded text-[10px]">
                    FREE Standard Delivery
                  </span>
                </div>

                <div className="flex justify-between items-center text-slate-500">
                  <span>Estimated Taxes (8% GST):</span>
                  <span className="text-slate-800 dark:text-zinc-100">{displayPrice(estimatedTax)}</span>
                </div>

                <div className="h-px bg-slate-100 dark:bg-zinc-850 my-1" />

                <div className="flex justify-between text-slate-900 dark:text-white font-extrabold text-sm pt-1">
                  <span>Grand Total summary:</span>
                  <span className="text-base text-indigo-600 dark:text-indigo-400 font-black">{displayPrice(grandTotal)}</span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 text-center leading-normal pt-3 border-t border-slate-100 dark:border-zinc-800">
                <Lock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-500" />
                <span>Encrypting sessions via 256-bit secure gateway</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
