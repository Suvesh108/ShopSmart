import React, { useState, useMemo } from "react";
import {
  User,
  MapPin,
  CreditCard,
  Ticket,
  Coins,
  ShieldCheck,
  Check,
  X,
  Trash2,
  Plus,
  PenTool,
  Clock,
  Sparkles,
  CircleCheck,
  CircleAlert,
  Zap,
  Tag,
  Home,
  Briefcase,
  Lock,
  Shield
} from "lucide-react";
import { Address, SavedCard, SavedUPI, Coupon, Order } from "../types";
import { luhnCheck, getCardBrand } from "./CheckoutFlow";
import { OrderTracker } from "./OrderTracker";

interface UserAccountProps {
  addresses: Address[];
  savedCards: SavedCard[];
  savedUPIs: SavedUPI[];
  coupons: Coupon[];
  displayPrice: (val: number) => string;
  onUpdateAddresses: (addrs: Address[]) => void;
  onUpdateCards: (cards: SavedCard[]) => void;
  onUpdateUPIs: (upis: SavedUPI[]) => void;
  showToast: (msg: string, type?: "success" | "info" | "warning" | "error") => void;
  onClaimCoupon: (code: string) => void;
  orders: Order[];
  onUpdateOrder: (orderId: string, updatedOrder: Order) => void;
  onNavigate: (route: string) => void;
  initialTab?: "profile" | "addresses" | "wallet" | "coupons" | "orders";
}

export const UserAccount: React.FC<UserAccountProps> = ({
  addresses,
  savedCards,
  savedUPIs,
  coupons,
  displayPrice,
  onUpdateAddresses,
  onUpdateCards,
  onUpdateUPIs,
  showToast,
  onClaimCoupon,
  orders,
  onUpdateOrder,
  onNavigate,
  initialTab = "profile",
}) => {
  const [activeTab, setActiveTab] = useState<"profile" | "addresses" | "wallet" | "coupons" | "orders">(initialTab);

  React.useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  // Manual Coupon Code Claim State
  const [manualCouponCode, setManualCouponCode] = useState("");

  const handleManualClaim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualCouponCode.trim()) return;
    const code = manualCouponCode.trim().toUpperCase();
    const coupon = coupons.find((c) => c.code === code);
    if (!coupon) {
      showToast("Invalid coupon code!", "error");
      return;
    }
    if (coupon.claimed) {
      showToast("Coupon already claimed!", "warning");
      return;
    }
    onClaimCoupon(code);
    showToast(`Voucher ${code} collected! Claim during checkout.`, "success");
    setManualCouponCode("");
  };

  // Profile forms
  const [profileName, setProfileName] = useState("Suvesh Kumar");
  const [profileEmail, setProfileEmail] = useState("suvesh.kumar@gmail.com");
  const [profilePhone, setProfilePhone] = useState("+91 98765 43210");

  // Addresses forms modal
  const [showAddressModal, setShowAddressModal] = useState<boolean>(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [addrForm, setAddrForm] = useState({
    firstName: "",
    lastName: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    pinCode: "",
    country: "India",
    phone: "",
    type: "home" as "home" | "office",
    isDefault: false,
  });

  // Cards form modal
  const [showCardModal, setShowCardModal] = useState<boolean>(false);
  const [newCard, setNewCard] = useState({
    number: "",
    holder: "",
    expiry: "",
    cvv: "",
  });

  // UPI form modal
  const [showUPIModal, setShowUPIModal] = useState<boolean>(false);
  const [newUPI, setNewUPI] = useState({
    alias: "",
    vpa: "",
  });

  // Rewards points token simulation
  const rewardTokensHistory = [
    { source: "Account registration bonuses", coins: 200, date: "June 01, 2026", type: "credit" },
    { source: "Acoustic Noise cancelling item checkout", coins: 250, date: "June 08, 2026", type: "credit" },
    { source: "Verified headset review publication bonus", coins: 50, date: "June 12, 2026", type: "credit" }
  ];
  const rewardTotal = rewardTokensHistory.reduce((s, h) => s + h.coins, 0);

  // Address operations
  const handleOpenAddAddress = () => {
    setEditingAddress(null);
    setAddrForm({
      firstName: "",
      lastName: "",
      addressLine1: "",
      addressLine2: "",
      city: "",
      state: "",
      pinCode: "",
      country: "India",
      phone: "",
      type: "home",
      isDefault: false,
    });
    setShowAddressModal(true);
  };

  const handleOpenEditAddress = (addr: Address) => {
    setEditingAddress(addr);
    setAddrForm({
      firstName: addr.firstName,
      lastName: addr.lastName,
      addressLine1: addr.addressLine1,
      addressLine2: addr.addressLine2 || "",
      city: addr.city,
      state: addr.state,
      pinCode: addr.pinCode,
      country: addr.country,
      phone: addr.phone,
      type: addr.type,
      isDefault: addr.isDefault,
    });
    setShowAddressModal(true);
  };

  const handleSaveAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addrForm.firstName || !addrForm.addressLine1 || !addrForm.city || !addrForm.pinCode) {
      showToast("Please fill all mandatory address locations.", "warning");
      return;
    }

    let updatedList = [...addresses];

    if (addrForm.isDefault) {
      updatedList = updatedList.map((a) => ({ ...a, isDefault: false }));
    }

    if (editingAddress) {
      updatedList = updatedList.map((a) =>
        a.id === editingAddress.id ? { ...a, ...addrForm, id: a.id } : a
      );
      showToast("Address entry updated successfully!", "success");
    } else {
      updatedList.push({
        ...addrForm,
        id: "addr-" + Math.random().toString(36).substring(2, 5),
      });
      showToast("New delivery address saved securely!", "success");
    }

    onUpdateAddresses(updatedList);
    setShowAddressModal(false);
  };

  const handleDeleteAddress = (id: string) => {
    const filt = addresses.filter((a) => a.id !== id);
    onUpdateAddresses(filt);
    showToast("Address profile has been deleted.", "info");
  };

  // Luhn details check on saved cards
  const newCardValidation = useMemo(() => {
    if (!newCard.number) return { valid: false, brand: "generic" as const };
    return {
      valid: luhnCheck(newCard.number),
      brand: getCardBrand(newCard.number),
    };
  }, [newCard.number]);

  const handleCreateCardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCardValidation.valid) {
      showToast("Your provided credit card number does not validate against standard Luhn checks.", "error");
      return;
    }

    const compiled: SavedCard = {
      id: "card-" + Math.random().toString(36).substring(2, 5),
      cardNumber: `**** **** **** ${newCard.number.slice(-4)}`,
      brand: newCardValidation.brand as any,
      expiry: newCard.expiry,
      cardHolderName: newCard.holder,
    };

    onUpdateCards([...savedCards, compiled]);
    setShowCardModal(false);
    setNewCard({ number: "", holder: "", expiry: "", cvv: "" });
    showToast("Premium credit instrument vault entry completed!", "success");
  };

  const handleDeleteCard = (id: string) => {
    onUpdateCards(savedCards.filter((c) => c.id !== id));
    showToast("Credit card safely removed from securely stored vault.", "info");
  };

  // UPI validations
  const newUPIValidation = useMemo(() => {
    if (!newUPI.vpa) return false;
    return /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/.test(newUPI.vpa);
  }, [newUPI.vpa]);

  const handleCreateUPISubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUPIValidation) {
      showToast("Please provide a valid standard UPI identifier name@handle.", "warning");
      return;
    }

    const compiled: SavedUPI = {
      id: "upi-" + Math.random().toString(36).substring(2, 5),
      upiId: newUPI.vpa,
    };

    onUpdateUPIs([...savedUPIs, compiled]);
    setShowUPIModal(false);
    setNewUPI({ alias: "", vpa: "" });
    showToast("Virtual VPA handle registered in payment vaults!", "success");
  };

  const handleDeleteUPI = (id: string) => {
    onUpdateUPIs(savedUPIs.filter((u) => u.id !== id));
    showToast("UPI handle removed.", "info");
  };

  return (
    <div className="font-sans min-h-screen bg-slate-50 dark:bg-zinc-950 pb-20 select-none text-xs text-left">
      <section className="bg-gradient-to-r from-indigo-500/10 via-purple-500/5 to-transparent border-b border-slate-200 dark:border-zinc-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-550 to-purple-650 text-white flex items-center justify-center font-black text-2xl select-none uppercase shadow-xl shadow-indigo-500/10 border border-indigo-400/25">
              {profileName.split(" ").map(n => n[0]).join("")}
            </div>
            <div>
              <span className="inline-flex items-center gap-1 text-[9px] uppercase font-black tracking-widest text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/45 p-1 px-2.5 rounded-md border border-indigo-200/20">
                <ShieldCheck className="w-3.5 h-3.5" />
                Premium Buyer Circle
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-zinc-100 mt-2 leading-none">{profileName}</h1>
              <span className="text-xs text-slate-400 block mt-2 font-medium">
                {profileEmail} <span className="text-slate-300 dark:text-zinc-700 mx-1.5">•</span> Ph: {profilePhone}
              </span>
            </div>
          </div>

          {/* Tokens Ledger display */}
          <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-5 rounded-3xl flex items-center gap-4 flex-shrink-0 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 font-extrabold animate-pulse">
              <Coins className="w-6 h-6 text-amber-500" />
            </div>
            <div className="text-left leading-none">
              <span className="text-[9px] uppercase font-black text-slate-400 block tracking-widest">Rewards Balance</span>
              <span className="text-2xl font-black text-slate-900 dark:text-zinc-100 block mt-1.5">{rewardTotal} Coins</span>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-450 font-semibold block mt-1.5 flex items-center gap-1">
                <CircleCheck className="w-3.5 h-3.5" />
                Redeemable on Acoustics
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main split tab section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Side tab navigation */}
          <aside className="space-y-6">
            <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-3xl p-4.5 space-y-4 shadow-xs">
              <span className="text-[9px] font-black text-slate-400 dark:text-zinc-550 uppercase tracking-widest px-2.5 block text-left">
                Account Settings
              </span>
              <div className="space-y-1">
                <button
                  onClick={() => setActiveTab("profile")}
                  className={`w-full p-3 px-3.5 text-left font-black rounded-xl flex items-center gap-2.5 transition-all text-xs cursor-pointer border ${
                    activeTab === "profile"
                      ? "bg-indigo-50 border-indigo-200 text-indigo-600 dark:bg-indigo-950/45 dark:border-indigo-900/60 dark:text-indigo-400 shadow-sm"
                      : "bg-transparent border-transparent hover:bg-slate-50 dark:hover:bg-zinc-800/60 text-slate-500 dark:text-zinc-400"
                  }`}
                >
                  <User className="w-4 h-4" />
                  General Profile Info
                </button>
                <button
                  onClick={() => setActiveTab("addresses")}
                  className={`w-full p-3 px-3.5 text-left font-black rounded-xl flex items-center gap-2.5 transition-all text-xs cursor-pointer border ${
                    activeTab === "addresses"
                      ? "bg-indigo-50 border-indigo-200 text-indigo-600 dark:bg-indigo-950/45 dark:border-indigo-900/60 dark:text-indigo-400 shadow-sm"
                      : "bg-transparent border-transparent hover:bg-slate-50 dark:hover:bg-zinc-800/60 text-slate-500 dark:text-zinc-400"
                  }`}
                >
                  <MapPin className="w-4 h-4" />
                  Address Management ({addresses.length})
                </button>
                <button
                  onClick={() => setActiveTab("wallet")}
                  className={`w-full p-3 px-3.5 text-left font-black rounded-xl flex items-center gap-2.5 transition-all text-xs cursor-pointer border ${
                    activeTab === "wallet"
                      ? "bg-indigo-50 border-indigo-200 text-indigo-600 dark:bg-indigo-950/45 dark:border-indigo-900/60 dark:text-indigo-400 shadow-sm"
                      : "bg-transparent border-transparent hover:bg-slate-50 dark:hover:bg-zinc-800/60 text-slate-500 dark:text-zinc-400"
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  Card & Wallet Vault
                </button>
                <button
                  onClick={() => setActiveTab("coupons")}
                  className={`w-full p-3 px-3.5 text-left font-black rounded-xl flex items-center gap-2.5 transition-all text-xs cursor-pointer border ${
                    activeTab === "coupons"
                      ? "bg-indigo-50 border-indigo-200 text-indigo-600 dark:bg-indigo-950/45 dark:border-indigo-900/60 dark:text-indigo-400 shadow-sm"
                      : "bg-transparent border-transparent hover:bg-slate-50 dark:hover:bg-zinc-800/60 text-slate-500 dark:text-zinc-400"
                  }`}
                >
                  <Ticket className="w-4 h-4" />
                  Claimed Coupons
                </button>
                <button
                  onClick={() => setActiveTab("orders")}
                  className={`w-full p-3 px-3.5 text-left font-black rounded-xl flex items-center gap-2.5 transition-all text-xs cursor-pointer border ${
                    activeTab === "orders"
                      ? "bg-indigo-50 border-indigo-200 text-indigo-600 dark:bg-indigo-950/45 dark:border-indigo-900/60 dark:text-indigo-400 shadow-sm"
                      : "bg-transparent border-transparent hover:bg-slate-50 dark:hover:bg-zinc-800/60 text-slate-500 dark:text-zinc-400"
                  }`}
                >
                  <Clock className="w-4 h-4" />
                  Orders & Tracking
                </button>
              </div>
            </div>

            {/* Quick Security Status Badge */}
            <div className="bg-emerald-500/5 dark:bg-emerald-950/10 border border-emerald-500/10 dark:border-emerald-900/20 rounded-3xl p-5 text-left space-y-2">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-extrabold text-xs">
                <Shield className="w-4.5 h-4.5 text-emerald-500 fill-emerald-550/10" />
                Security Vault Active
              </div>
              <p className="text-[10px] text-slate-400 dark:text-zinc-500 leading-relaxed font-medium">
                Your payment instruments and delivery addresses are encrypted using bank-grade AES-256 protocols.
              </p>
            </div>
          </aside>

          {/* Right workspace panels */}
          <div className="md:col-span-3">
            {/* PROFILE DETAILS WORKSPACE */}
            {activeTab === "profile" && (
              <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-3xl p-6 md:p-8 shadow-xs space-y-8 text-left">
                {/* Premium Avatar Header */}
                <div className="flex flex-col sm:flex-row items-center gap-5 pb-6 border-b border-slate-100 dark:border-zinc-800">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-650 flex items-center justify-center text-white text-xl font-black shadow-lg shadow-indigo-600/10">
                    {profileName.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div className="text-center sm:text-left leading-tight">
                    <h4 className="font-extrabold text-base text-slate-900 dark:text-zinc-100 flex items-center gap-2 justify-center sm:justify-start">
                      {profileName}
                      <span className="text-[9px] font-black uppercase tracking-wider text-indigo-600 bg-indigo-50 dark:bg-indigo-950/45 dark:text-indigo-400 p-0.5 px-2.5 rounded-full border border-indigo-200/30">
                        Premium Member
                      </span>
                    </h4>
                    <span className="text-[10px] text-slate-400 block mt-1">Member since Jun 2026 • Verified Customer</span>
                  </div>
                </div>

                {/* Form fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] text-slate-450 uppercase font-extrabold block mb-1">Full Legal Name</label>
                    <input
                      type="text"
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      className="w-full h-11 px-3.5 border border-slate-200 dark:border-zinc-800 rounded-xl bg-slate-50/50 dark:bg-zinc-950 focus:outline-hidden focus:border-indigo-500 text-xs text-slate-800 dark:text-zinc-100"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-450 uppercase font-extrabold block mb-1">Contact Email Address</label>
                    <input
                      type="email"
                      value={profileEmail}
                      onChange={(e) => setProfileEmail(e.target.value)}
                      className="w-full h-11 px-3.5 border border-slate-200 dark:border-zinc-800 rounded-xl bg-slate-50/50 dark:bg-zinc-950 focus:outline-hidden focus:border-indigo-500 text-xs text-slate-800 dark:text-zinc-100"
                    />
                  </div>
                </div>

                {/* Tokens historic logs */}
                <div className="space-y-4 pt-2">
                  <h4 className="text-xs font-black text-slate-900 dark:text-zinc-100 uppercase tracking-widest flex items-center gap-1.5">
                    <Coins className="w-4.5 h-4.5 text-amber-500" />
                    Rewards tokens Ledger
                  </h4>

                  <div className="border border-slate-100 dark:border-zinc-800 rounded-2xl overflow-hidden bg-slate-50/30 dark:bg-zinc-950/30">
                    <div className="divide-y divide-slate-100 dark:divide-zinc-800">
                      {rewardTokensHistory.map((h, idx) => (
                        <div key={idx} className="p-4 flex justify-between items-center text-xs hover:bg-slate-50 dark:hover:bg-zinc-900/50 transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 font-bold text-sm">
                              +
                            </div>
                            <div>
                              <span className="font-extrabold block text-slate-800 dark:text-zinc-200">{h.source}</span>
                              <span className="text-[10px] text-slate-400 block mt-0.5">{h.date}</span>
                            </div>
                          </div>
                          <span className="font-black text-emerald-600 dark:text-emerald-450 bg-emerald-500/10 p-1 px-2.5 rounded-lg text-[11px]">
                            +{h.coins} Coins
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ADDRESSES WORKSPACE */}
            {activeTab === "addresses" && (
              <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-3xl p-6 md:p-8 shadow-xs space-y-6 text-left">
                <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-zinc-800">
                  <div>
                    <h3 className="font-extrabold text-sm text-slate-900 dark:text-zinc-100">Logistic Delivery destinations</h3>
                    <span className="text-[10px] text-slate-400 block mt-0.5">Manage Home, Office and cargo dispatch drops here.</span>
                  </div>
                  <button
                    onClick={handleOpenAddAddress}
                    className="h-10 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-all shadow-md shadow-indigo-600/10"
                  >
                    <Plus className="w-4 h-4 text-white" />
                    Add Address
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div key={addr.id} className="p-5 border border-slate-100 dark:border-zinc-800 rounded-2xl relative bg-slate-50/50 dark:bg-zinc-950/20 hover:border-indigo-500/40 hover:shadow-md transition-all group">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-2">
                          {addr.type === "home" ? (
                            <Home className="w-4 h-4 text-slate-400 dark:text-zinc-300" />
                          ) : (
                            <Briefcase className="w-4 h-4 text-slate-400 dark:text-zinc-300" />
                          )}
                          <span className="font-extrabold text-xs text-slate-800 dark:text-zinc-250 block truncate max-w-[150px]">
                            {addr.firstName} {addr.lastName}
                          </span>
                        </div>
                        <div className="flex gap-1.5">
                          {addr.isDefault && (
                            <span className="text-[9px] font-black uppercase text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 p-0.5 px-2 rounded-md border border-indigo-200/20">
                              DEFAULT
                            </span>
                          )}
                          <span className="text-[9px] font-black uppercase text-slate-400 bg-slate-100 dark:bg-zinc-800 p-0.5 px-2 rounded-md">
                            {addr.type}
                          </span>
                        </div>
                      </div>
                      <p className="text-slate-500 dark:text-zinc-450 mt-3.5 leading-relaxed text-[11px]">
                        {addr.addressLine1}, {addr.addressLine2 && `${addr.addressLine2}, `} {addr.city}, {addr.state} - {addr.pinCode}
                      </p>
                      <span className="text-[10px] text-slate-400 dark:text-zinc-500 font-mono block mt-2">Ph: {addr.phone}</span>

                      {/* Operation links */}
                      <div className="flex gap-4 items-center mt-4 pt-3.5 border-t border-slate-100 dark:border-zinc-800/60">
                        <button
                          onClick={() => handleOpenEditAddress(addr)}
                          className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 font-black text-[10px] cursor-pointer flex items-center gap-1 transition-all"
                        >
                          <PenTool className="w-3 h-3" />
                          Modify
                        </button>
                        <button
                          onClick={() => handleDeleteAddress(addr.id)}
                          className="text-red-500 hover:text-red-600 font-extrabold text-[10px] cursor-pointer flex items-center gap-1 transition-all ml-auto"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* WALLET VAULTS WORKSPACE */}
            {activeTab === "wallet" && (
              <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-3xl p-6 md:p-8 shadow-xs space-y-8 text-left">
                {/* Credit Cards list */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-105 dark:border-zinc-800">
                    <div>
                      <h4 className="font-extrabold text-sm text-slate-900 dark:text-zinc-100">Credit & Debit cards</h4>
                      <span className="text-[10px] text-slate-400 block">PCI-DSS vaulted credit instruments.</span>
                    </div>
                    <button
                      onClick={() => setShowCardModal(true)}
                      className="h-10 px-4 bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 font-bold rounded-xl text-xs cursor-pointer transition-all"
                    >
                      Vault Card
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {savedCards.map((c) => (
                      <div key={c.id} className="bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 border border-slate-800 text-white rounded-2xl p-5 relative overflow-hidden shadow-lg h-44 flex flex-col justify-between hover:scale-[1.02] transition-transform select-none group">
                        {/* Chip & Brand */}
                        <div className="flex justify-between items-start">
                          <div className="w-9 h-7 rounded-md bg-gradient-to-br from-amber-400 to-yellow-600 opacity-80 relative overflow-hidden flex items-center justify-center">
                            <div className="absolute inset-0 opacity-20 border" />
                          </div>
                          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                            {c.brand}
                          </span>
                        </div>

                        {/* Card Number */}
                        <div className="font-mono text-base tracking-widest font-black text-slate-100 pt-2 text-center">
                          {c.cardNumber}
                        </div>

                        {/* Cardholder & Expiry */}
                        <div className="flex justify-between items-end">
                          <div className="text-left">
                            <span className="text-[8px] text-slate-500 uppercase block tracking-wider">Card Holder</span>
                            <span className="font-semibold text-xs text-slate-250 block truncate max-w-[130px]">{c.cardHolderName || "Suvesh Kumar"}</span>
                          </div>
                          <div className="text-right">
                            <span className="text-[8px] text-slate-505 uppercase block tracking-wider">Expires</span>
                            <span className="font-mono text-xs text-slate-250 block">{c.expiry}</span>
                          </div>
                        </div>

                        {/* Delete Card Button */}
                        <button
                          onClick={() => handleDeleteCard(c.id)}
                          className="absolute top-3 right-3 p-1.5 text-slate-500 hover:text-red-500 hover:bg-white/10 rounded-full transition-all cursor-pointer opacity-0 group-hover:opacity-100"
                          aria-label="Delete Card"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* UPI list */}
                <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-zinc-800">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-zinc-800">
                    <div>
                      <h4 className="font-extrabold text-sm text-slate-909 dark:text-zinc-100">UPI wallet credentials</h4>
                      <span className="text-[10px] text-slate-400 block">Verified transaction aliases for one-click payments.</span>
                    </div>
                    <button
                      onClick={() => setShowUPIModal(true)}
                      className="h-10 px-4 bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 font-bold rounded-xl text-xs cursor-pointer transition-all"
                    >
                      Add UPI
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {savedUPIs.map((u) => (
                      <div key={u.id} className="p-4 border border-slate-100 dark:border-zinc-800 rounded-2xl flex justify-between items-center bg-slate-50/50 dark:bg-zinc-950/20 hover:border-indigo-500/30 transition-all">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-950/45 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                            <Shield className="w-4 h-4" />
                          </div>
                          <div className="text-left">
                            <span className="font-bold text-xs text-slate-800 dark:text-zinc-200 block">UPI Handle</span>
                            <span className="font-mono text-[10px] text-slate-400 block mt-0.5">{u.upiId}</span>
                          </div>
                        </div>
                        <button
                          onClick={() => handleDeleteUPI(u.id)}
                          className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-full cursor-pointer transition-all"
                          aria-label="Delete UPI"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* CLAIMED COUPONS WORKSPACE */}
            {activeTab === "coupons" && (
              <div className="space-y-6 select-text">
                {/* Manual Add Coupon Input Box */}
                <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-3xl p-5 md:p-6 shadow-xs text-left">
                  <div>
                    <h3 className="font-extrabold text-sm text-slate-900 dark:text-zinc-100">Add Promo Coupon</h3>
                    <span className="text-[10px] text-slate-400 block mt-0.5">Enter a valid promotion code (e.g. SAVE25) to claim it.</span>
                  </div>
                  <form onSubmit={handleManualClaim} className="mt-4 flex gap-3">
                    <input
                      type="text"
                      value={manualCouponCode}
                      onChange={(e) => setManualCouponCode(e.target.value)}
                      placeholder="Enter coupon code..."
                      className="flex-grow h-10 px-4 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 focus:outline-hidden focus:border-indigo-500 text-xs font-mono uppercase"
                    />
                    <button
                      type="submit"
                      className="px-5 h-10 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Coupon
                    </button>
                  </form>
                </div>

                {/* LTD Flash Coupon Drop - Moved from Homepage */}
                <div className="bg-gradient-to-r from-indigo-950 to-slate-900 border border-slate-800 rounded-3xl p-6 text-white relative overflow-hidden select-none shadow-xl text-left">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-3xl rounded-full" />
                  <div className="relative z-10 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6">
                    <div className="max-w-xl">
                      <span className="inline-flex items-center gap-1 text-orange-400 font-extrabold tracking-widest text-[10px] uppercase p-1 px-2 border border-orange-500/20 bg-orange-500/10 rounded-md">
                        <Zap className="w-3.5 h-3.5 text-orange-500 fill-orange-500 animate-pulse" />
                        LTD Flash Coupon Drop
                      </span>
                      <h2 className="font-extrabold text-lg sm:text-xl mt-3 tracking-tight">Claim Customer Loyalty Promo Vouchers</h2>
                      <p className="text-slate-400 text-[11px] mt-1 leading-relaxed">
                        Collect these limited promo coupons immediately to add them to your account wallet.
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 w-full xl:w-auto">
                      {coupons.map((c) => (
                        <div
                          key={c.code}
                          className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex flex-col justify-between items-start text-left min-w-[190px] shadow-sm relative group"
                        >
                          <div className="flex justify-between items-center w-full">
                            <span className="font-black text-indigo-300 text-sm font-mono tracking-wider">{c.code}</span>
                            <span className="text-[10px] font-black text-emerald-400 bg-emerald-950/40 p-0.5 px-1.5 rounded">
                              -{c.discountPercent}% OFF
                            </span>
                          </div>
                          <p className="text-[9px] text-slate-400 leading-tight mt-2">{c.description}</p>
                          <span className="text-[9px] text-slate-505 block mt-1.5">Min total: ${c.minAmount}</span>
                          <button
                            onClick={() => {
                              onClaimCoupon(c.code);
                              showToast(`Voucher ${c.code} collected! Claim during checkout.`, "success");
                            }}
                            disabled={c.claimed}
                            className={`mt-4 w-full h-8 text-[11px] rounded-lg font-bold transition-all cursor-pointer flex items-center justify-center gap-1 ${
                              c.claimed
                                ? "bg-emerald-600 text-white cursor-not-allowed"
                                : "bg-white hover:bg-slate-100 text-slate-900"
                            }`}
                          >
                            <Tag className="w-3 h-3" />
                            {c.claimed ? "Claimed ✓" : "Collect Coupon"}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Claimed Coupons Shelf */}
                <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-3xl p-5 md:p-6 shadow-xs space-y-6 text-left">
                  <div>
                    <h3 className="font-extrabold text-sm text-slate-900 dark:text-zinc-100">Claimed Promo Coupons</h3>
                    <span className="text-[10px] text-slate-400 block mt-0.5">Use code tags during active cart sessions to unlock bargains.</span>
                  </div>

                  {coupons.filter(c => c.claimed).length === 0 ? (
                    <div className="text-center py-6 text-slate-400 dark:text-zinc-500 text-xs">
                      No claimed coupons yet. Claim coupons above or enter a promo code!
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {coupons.filter(c => c.claimed).map((c) => (
                        <div key={c.code} className="p-4.5 border rounded-2xl bg-gradient-to-br from-emerald-500/5 via-transparent to-transparent flex flex-col justify-between relative overflow-hidden text-left" id={`claimed-coupon-${c.code}`}>
                          {/* Left circular indentation mock */}
                          <div className="absolute -left-2.5 top-1/2 -mt-2 w-4 h-4 rounded-full bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800" />
                          {/* Right circular indentation mock */}
                          <div className="absolute -right-2.5 top-1/2 -mt-2 w-4 h-4 rounded-full bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800" />
                          
                          <div className="border-b pb-3 mb-3 border-dashed border-slate-200 dark:border-zinc-800 flex justify-between items-start">
                            <div>
                              <span className="font-black text-xs text-emerald-600 dark:text-emerald-400 tracking-wider font-mono uppercase bg-emerald-500/10 p-1 px-2.5 rounded block max-w-max">
                                {c.code}
                              </span>
                              <span className="text-[11px] font-extrabold text-slate-800 dark:text-zinc-200 mt-2 block">{c.description}</span>
                            </div>
                            <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">
                              ✓
                            </div>
                          </div>

                          <div className="flex justify-between text-[9px] text-slate-400 font-bold uppercase tracking-wider">
                            <span>Min buy: ${c.minAmount}</span>
                            <span>Expires 31 Dec 2026</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === "orders" && (
              <div className="select-text">
                <OrderTracker
                  orders={orders}
                  onNavigate={onNavigate}
                  displayPrice={displayPrice}
                  onUpdateOrder={onUpdateOrder}
                  showToast={showToast}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Address Form modal */}
      {showAddressModal && (
        <div className="fixed inset-0 bg-primary/45 z-[180] flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl p-6 max-w-md w-full shadow-3xl text-slate-805 text-left text-xs space-y-4">
            <form onSubmit={handleSaveAddressSubmit} className="space-y-4">
              <div className="flex justify-between items-start pb-2 border-b">
                <div>
                  <span className="text-[9px] font-black text-indigo-650 block uppercase">Logistics database</span>
                  <h3 className="font-extrabold text-slate-909 dark:text-zinc-100 text-sm mt-0.5">
                    {editingAddress ? "Modify current drop address" : "Save secure drop drop location"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddressModal(false)}
                  className="p-1 hover:bg-slate-50 rounded-full"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              {/* FirstName / LastName */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-slate-400 uppercase font-black block mb-1">First Name</label>
                  <input
                    type="text"
                    required
                    value={addrForm.firstName}
                    onChange={(e) => setAddrForm({ ...addrForm, firstName: e.target.value })}
                    className="w-full h-11 px-3 border border-slate-205 rounded-xl bg-slate-50"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 uppercase font-black block mb-1">Last Name</label>
                  <input
                    type="text"
                    required
                    value={addrForm.lastName}
                    onChange={(e) => setAddrForm({ ...addrForm, lastName: e.target.value })}
                    className="w-full h-11 px-3 border border-slate-205 rounded-xl bg-slate-50"
                  />
                </div>
              </div>

              {/* Line 1 */}
              <div>
                <label className="text-[10px] text-slate-400 uppercase font-black block mb-1">Casing address Line 1</label>
                <input
                  type="text"
                  required
                  value={addrForm.addressLine1}
                  onChange={(e) => setAddrForm({ ...addrForm, addressLine1: e.target.value })}
                  placeholder="Street details etc."
                  className="w-full h-11 px-3 border border-slate-205 rounded-xl bg-slate-50"
                />
              </div>

              {/* Line 2 */}
              <div>
                <label className="text-[10px] text-slate-400 uppercase font-black block mb-1">address Line 2 (Optional)</label>
                <input
                  type="text"
                  value={addrForm.addressLine2}
                  onChange={(e) => setAddrForm({ ...addrForm, addressLine2: e.target.value })}
                  placeholder="Appt/Suite details."
                  className="w-full h-11 px-3 border border-slate-205 rounded-xl bg-slate-50"
                />
              </div>

              {/* City pincode */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-slate-400 uppercase font-black block mb-1">City</label>
                  <input
                    type="text"
                    required
                    value={addrForm.city}
                    onChange={(e) => setAddrForm({ ...addrForm, city: e.target.value })}
                    className="w-full h-11 px-3 border border-slate-205 rounded-xl bg-slate-50"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 uppercase font-black block mb-1">State area</label>
                  <input
                    type="text"
                    required
                    value={addrForm.state}
                    onChange={(e) => setAddrForm({ ...addrForm, state: e.target.value })}
                    className="w-full h-11 px-3 border border-slate-205 rounded-xl bg-slate-50"
                  />
                </div>
              </div>

              {/* pincode phone */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-slate-400 uppercase font-black block mb-1">ZIP PIN code</label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={addrForm.pinCode}
                    onChange={(e) => setAddrForm({ ...addrForm, pinCode: e.replace(/\D/g, "").slice(0, 6) })}
                    className="w-full h-11 px-3 border border-slate-205 rounded-xl bg-slate-50"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 uppercase font-black block mb-1">Mobile Ph</label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={addrForm.phone}
                    onChange={(e) => setAddrForm({ ...addrForm, phone: e.replace(/\D/g, "").slice(0, 10) })}
                    className="w-full h-11 px-3 border border-slate-205 rounded-xl bg-slate-50"
                  />
                </div>
              </div>

              {/* Tag choice */}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setAddrForm({ ...addrForm, type: "home" })}
                  className={`flex-1 h-9 rounded-xl border text-xs font-bold transition-all ${
                    addrForm.type === "home" ? "border-indigo-650 bg-indigo-50/20 text-indigo-705" : "border-slate-205 text-slate-500"
                  }`}
                >
                  🏠 Home Type
                </button>
                <button
                  type="button"
                  onClick={() => setAddrForm({ ...addrForm, type: "office" })}
                  className={`flex-1 h-9 rounded-xl border text-xs font-bold transition-all ${
                    addrForm.type === "office" ? "border-indigo-650 bg-indigo-50/20 text-indigo-705" : "border-slate-205 text-slate-500"
                  }`}
                >
                  🏢 Office Type
                </button>
              </div>

              {/* Default checkbox */}
              <label className="flex items-center gap-2 cursor-pointer font-bold mt-2">
                <input
                  type="checkbox"
                  checked={addrForm.isDefault}
                  onChange={(e) => setAddrForm({ ...addrForm, isDefault: e.target.checked })}
                  className="w-4 h-4 text-indigo-600 border-slate-200"
                />
                <span>Set as default cargo drop point</span>
              </label>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-slate-800 text-white font-extrabold h-11 rounded-xl transition-all"
                id="addr-modal-register-btn"
              >
                Assemble address drops
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Vault Card modal */}
      {showCardModal && (
        <div className="fixed inset-0 bg-primary/45 z-[180] flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-805 rounded-2xl p-6 max-w-md w-full shadow-3xl text-left text-xs space-y-4">
            <form onSubmit={handleCreateCardSubmit} className="space-y-4 text-slate-800 dark:text-zinc-200">
              <div className="flex justify-between items-start pb-2 border-b">
                <div>
                  <span className="text-[10px] text-indigo-650 font-black block uppercase">SECURE ENCRYPTION VAULTS</span>
                  <h3 className="font-extrabold text-sm text-slate-909 dark:text-zinc-100 mt-0.5">Encrypt new credit instrument</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCardModal(false)}
                  className="p-1 hover:bg-slate-100 rounded-full"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              <div>
                <label className="text-[10px] text-slate-400 font-bold block mb-1">Instrument number (Checked against LUHN)</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    maxLength={19}
                    value={newCard.number}
                    onChange={(e) => setNewCard({ ...newCard, number: e.target.value.replace(/\D/g, "").slice(0, 16) })}
                    placeholder="e.g. 4532 7289 1234 5678"
                    className="w-full h-11 px-3 border border-slate-205 rounded-xl bg-slate-50 text-slate-800"
                  />
                  {newCard.number && (
                    <div className="absolute right-3 top-3">
                      {newCardValidation.valid ? (
                        <CircleCheck className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <CircleAlert className="w-5 h-5 text-rose-500 animate-pulse" />
                      )}
                    </div>
                  )}
                </div>
                {newCard.number && (
                  <p className={`text-[9px] font-bold mt-1 ${newCardValidation.valid ? "text-emerald-600" : "text-rose-500"}`}>
                    {newCardValidation.valid ? "Validated Luhn sequence! ✓" : "Invalid Luhn checker failed"}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-slate-400 font-bold block mb-1">EXP date</label>
                  <input
                    type="text"
                    required
                    placeholder="MM/YY"
                    maxLength={5}
                    value={newCard.expiry}
                    onChange={(e) => setNewCard({ ...newCard, expiry: e.target.value })}
                    className="w-full h-11 px-3 border border-slate-205 rounded-xl bg-slate-50"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 font-bold block mb-1">CVV Security</label>
                  <input
                    type="password"
                    required
                    maxLength={3}
                    placeholder="123"
                    value={newCard.cvv}
                    onChange={(e) => setNewCard({ ...newCard, cvv: e.target.value })}
                    className="w-full h-11 px-3 border border-slate-205 rounded-xl bg-slate-50"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-slate-400 font-bold block mb-1">Holder name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vikram Sharma"
                  value={newCard.holder}
                  onChange={(e) => setNewCard({ ...newCard, holder: e.target.value })}
                  className="w-full h-11 px-3 border border-slate-205 rounded-xl bg-slate-50"
                />
              </div>

              <button
                type="submit"
                disabled={!newCardValidation.valid}
                className="w-full bg-indigo-600 hover:bg-slate-800 disabled:opacity-50 text-white font-extrabold h-11 rounded-xl transition-all"
              >
                Safe encrypt instrument
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Add UPI Modal */}
      {showUPIModal && (
        <div className="fixed inset-0 bg-primary/45 z-[180] flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 border rounded-2xl p-6 max-w-md w-full shadow-3xl text-left text-xs space-y-4">
            <form onSubmit={handleCreateUPISubmit} className="space-y-4 text-slate-800">
              <div className="flex justify-between items-start pb-2 border-b">
                <div>
                  <span className="text-[10px] text-indigo-650 font-black block uppercase">VAULT UPI DIRECTS</span>
                  <h3 className="font-extrabold text-sm mt-0.5">Register new UPI VPA</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowUPIModal(false)}
                  className="p-1 hover:bg-slate-100 rounded-full"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              <div>
                <label className="text-[10px] text-slate-400 font-bold block mb-1">UPI Alias descriptor</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Personal GPay account"
                  value={newUPI.alias}
                  onChange={(e) => setNewUPI({ ...newUPI, alias: e.target.value })}
                  className="w-full h-11 px-3 border border-slate-205 rounded-xl bg-slate-50"
                />
              </div>

              <div>
                <label className="text-[10px] text-slate-400 font-bold block mb-1">VPA handle address ending</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="e.g. vikram@okhdfcbank"
                    value={newUPI.vpa}
                    onChange={(e) => setNewUPI({ ...newUPI, vpa: e.target.value })}
                    className="w-full h-11 px-3 border border-slate-205 rounded-xl bg-slate-50"
                  />
                  {newUPI.vpa && (
                    <div className="absolute right-3 top-3">
                      {newUPIValidation ? (
                        <CircleCheck className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <CircleAlert className="w-5 h-5 text-rose-500 animate-pulse" />
                      )}
                    </div>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-slate-800 text-white font-extrabold h-11 rounded-xl transition-all"
              >
                Register payment handle
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
