import React, { useState } from "react";
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  MapPin,
  Globe,
  ChevronDown,
  Sparkles,
  ShoppingBag,
  Bell,
  LogOut,
  Gift,
  HelpCircle,
  Menu,
  Tags,
  X
} from "lucide-react";
import { CartItem, WishlistItem, UserProfile } from "../types";
import shopsmartLogo from "../../assets/shopsmart_logo.png";

interface NavbarProps {
  cart: CartItem[];
  wishlist: WishlistItem[];
  user: UserProfile | null;
  onNavigate: (route: string) => void;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  currentRoute: string;
  currency: "USD" | "INR";
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cart,
  wishlist,
  user,
  onNavigate,
  onOpenCart,
  onOpenSearch,
  currentRoute,
  currency,
  onLogout,
}) => {
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [selectedPostalCode, setSelectedPostalCode] = useState("560102");
  const [customPostal, setCustomPostal] = useState("");
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);

  const cartCount = cart.filter((item) => !item.savedForLater).reduce((sum, i) => sum + i.quantity, 0);

  const handlePostalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customPostal.trim()) {
      setSelectedPostalCode(customPostal);
      setShowLocationModal(false);
    }
  };

  const categories = [
    {
      name: "Over-Ear Headphones",
      id: "audio",
      sub: ["Studio Pro ANC", "Noise Isolation Series", "Gaming Stereo headsets", "Wired Master Class", "Bestsellers", "Deals Spotlights"]
    },
    {
      name: "Wearables",
      id: "wearables",
      sub: ["Smartwatch Series 4", "Tracker Bands", "Hypoallergenic Straps", "Digital Dial Accessories"]
    },
    {
      name: "Accessories",
      id: "accessories",
      sub: ["Walnut Hardwood Stands", "Premium Travel Cushions", "Golden Plated Jacks", "Fast-charging USB Cables"]
    }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-zinc-950 border-b border-slate-200 dark:border-zinc-800 font-sans shadow-xs">
      {/* Top micro ribbon */}
      <div className="bg-primary dark:bg-zinc-900 border-b border-slate-200/5 dark:border-zinc-850 px-4 sm:px-6 py-1.5 text-white text-[11px] font-semibold tracking-wide flex justify-between items-center">
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-3 h-3 text-amber-500 animate-pulse" />
          <span>Claim flat 25% OFF storewide with code <b>SAVE25</b> at summary checkouts!</span>
        </div>
        <div className="flex items-center gap-4 text-slate-300">
          <button
            onClick={() => onNavigate("deals")}
            className="hover:text-amber-400 transition-colors cursor-pointer text-[10px]"
          >
            Lightning Deals
          </button>
          <span className="text-zinc-600">|</span>
          <button
            onClick={() => onNavigate("sell")}
            className="hover:text-white transition-colors cursor-pointer text-[10px]"
          >
            Seller Register Center
          </button>
          <span className="text-zinc-600">|</span>
          <button
            onClick={() => onNavigate("help")}
            className="hover:text-white transition-colors cursor-pointer text-[10px]"
          >
            Help Centers
          </button>
        </div>
      </div>

      {/* Main utilities row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo and site title */}
        <div className="flex items-center gap-5 flex-shrink-0">
          <div
            onClick={() => onNavigate("home")}
            className="flex items-center gap-2 cursor-pointer select-none group"
          >
            <div className="w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center shadow-lg shadow-indigo-600/10 border border-slate-100 dark:border-zinc-800">
              <img src={shopsmartLogo} alt="ShopSmart Logo" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
            </div>
            <div>
              <span className="font-extrabold text-lg text-slate-900 dark:text-zinc-100 block tracking-tight leading-none">
                Shop<span className="text-indigo-600">Smart</span>
              </span>
              <span className="text-[9px] font-bold text-slate-400 block tracking-widest uppercase">Scale B2C</span>
            </div>
          </div>

          {/* Location Delivery selector */}
          <div
            onClick={() => setShowLocationModal(true)}
            className="hidden md:flex items-center gap-1.5 cursor-pointer hover:bg-slate-50 dark:hover:bg-zinc-805 p-1.5 px-2.5 rounded-lg border border-slate-200/40 dark:border-zinc-800 transition-all select-none"
            id="nav-location-selector"
          >
            <MapPin className="w-4 h-4 text-slate-400 dark:text-zinc-300" />
            <div className="text-left leading-tight">
              <span className="text-[10px] text-slate-400 block">Deliver to</span>
              <span className="text-xs font-bold text-slate-700 dark:text-zinc-200 block">Postal {selectedPostalCode}</span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </div>
        </div>

        {/* Search simulation trigger */}
        <div
          onClick={onOpenSearch}
          className="flex-grow max-w-xl hidden lg:flex items-center bg-slate-50 hover:bg-slate-100 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-slate-200/70 dark:border-zinc-800/80 rounded-full px-3.5 py-2 cursor-pointer select-none transition-all focus-ring"
          id="nav-search-trigger"
        >
          <Search className="w-4 h-4 text-slate-400 mr-2.5 flex-shrink-0" />
          <span className="text-xs text-slate-400 flex-grow">Search audio headphones, smart wearables, stands...</span>
          <div className="text-[10px] bg-slate-200 text-slate-600 dark:bg-zinc-800 dark:text-zinc-400 px-2 py-0.5 rounded-md font-bold font-mono">
            Ctrl+K
          </div>
        </div>

        {/* Currency switcher, accounts register, wishlist and cart badging */}
        <div className="flex items-center gap-3 sm:gap-4 flex-shrink-0 text-slate-600 dark:text-zinc-300">
          {/* Quick theme spacer / mobile search indicator */}
          <button
            onClick={onOpenSearch}
            className="lg:hidden p-2 text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Wishlist icon link */}
          <button
            onClick={() => onNavigate("wishlist")}
            className="relative p-2.5 text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-zinc-850 rounded-full transition-all group cursor-pointer"
            id="nav-wishlist-trigger"
            aria-label="Wishlist products"
          >
            <Heart className={`w-5 h-5 ${wishlist.length > 0 ? "fill-rose-500 text-rose-500 animate-pulse" : ""}`} />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white font-extrabold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-white dark:border-zinc-950 shadow-sm">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Mini-Cart icon Drawer trigger */}
          <button
            onClick={onOpenCart}
            className="relative p-2.5 text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-zinc-850 rounded-full transition-all group cursor-pointer"
            id="nav-cart-trigger"
            aria-label="Shopping Cart"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-indigo-600 text-white font-extrabold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-white dark:border-zinc-950 shadow-md">
                {cartCount}
              </span>
            )}
          </button>

          {/* Account Profile menu dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowAccountMenu(!showAccountMenu)}
              className="flex items-center gap-1.5 cursor-pointer p-1 pr-1.5 hover:bg-slate-50 dark:hover:bg-zinc-850 rounded-full sm:rounded-lg border border-slate-200/50 dark:border-zinc-800/80 transition-colors select-none"
              id="nav-profile-trigger"
            >
              {user?.profilePhoto ? (
                <img src={user.profilePhoto} alt={user.name} className="w-7 h-7 rounded-full object-cover" />
              ) : (
                <div className="w-7 h-7 rounded-full bg-slate-100 dark:bg-zinc-800 flex items-center justify-center">
                  <User className="w-4 h-4" />
                </div>
              )}
              <span className="hidden sm:inline font-bold text-xs text-slate-700 dark:text-zinc-200 max-w-[80px] truncate">
                {user ? user.name.split(" ")[0] : "Sign In"}
              </span>
              <ChevronDown className="w-3 h-3 text-slate-400 hidden sm:inline" />
            </button>

            {/* Account Menu Dropdown list */}
            {showAccountMenu && (
              <>
                <div onClick={() => setShowAccountMenu(false)} className="fixed inset-0 z-30 cursor-default" />
                <div className="absolute right-0 mt-2.5 w-56 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800/80 shadow-2xl z-40 p-2 font-sans text-xs">
                  {user ? (
                    <>
                      <div className="p-3 border-b border-slate-100 dark:border-zinc-800 mb-1.5 leading-tight">
                        <span className="font-bold text-slate-900 dark:text-zinc-100 block">{user.name}</span>
                        <span className="text-[10px] text-slate-450 block truncate mt-0.5">{user.email}</span>
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 mt-2 bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 rounded text-[9px] font-extrabold uppercase tracking-wide">
                          ⭐ {user.loyaltyPoints} Rewards Points
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          setShowAccountMenu(false);
                          onNavigate("account");
                        }}
                        className="w-full text-left font-semibold hover:bg-slate-50 dark:hover:bg-zinc-830 py-2.5 px-3 rounded-lg flex items-center gap-2 text-slate-700 dark:text-zinc-250 transition-colors"
                      >
                        <User className="w-4 h-4 text-slate-400" />
                        My Dashboard Profile
                      </button>
                      <button
                        onClick={() => {
                          setShowAccountMenu(false);
                          onNavigate("account_orders");
                        }}
                        className="w-full text-left font-semibold hover:bg-slate-50 dark:hover:bg-zinc-830 py-2.5 px-3 rounded-lg flex items-center gap-2 text-slate-700 dark:text-zinc-250 transition-colors"
                      >
                        <ShoppingBag className="w-4 h-4 text-slate-400" />
                        Order History & Tracking
                      </button>
                      <button
                        onClick={() => {
                          setShowAccountMenu(false);
                          onNavigate("deals");
                        }}
                        className="w-full text-left font-semibold hover:bg-slate-50 dark:hover:bg-zinc-830 py-2.5 px-3 rounded-lg flex items-center gap-2 text-slate-700 dark:text-zinc-250 transition-colors"
                      >
                        <Tags className="w-4 h-4 text-slate-400" />
                        My Claimed Coupons
                      </button>
                      <div className="h-px bg-slate-100 dark:bg-zinc-800 my-1.5" />
                      <button
                        onClick={() => {
                          setShowAccountMenu(false);
                          onLogout();
                        }}
                        className="w-full text-left font-bold text-red-600 dark:text-red-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 py-2.5 px-3 rounded-lg flex items-center gap-2 transition-colors"
                        id="nav-logout-btn"
                      >
                        <LogOut className="w-4 h-4 text-rose-500" />
                        Log Out Account
                      </button>
                    </>
                  ) : (
                    <div className="p-2 space-y-2">
                      <p className="text-[10px] text-slate-400 text-center leading-relaxed py-1.5">
                        Log in to experience our Amazon-scale checkout simulator & order maps live.
                      </p>
                      <button
                        onClick={() => {
                          setShowAccountMenu(false);
                          onNavigate("login");
                        }}
                        className="w-full h-9 bg-primary hover:bg-slate-800 text-white dark:bg-zinc-100 dark:text-zinc-900 rounded-lg font-bold text-xs cursor-pointer transition-colors"
                        id="nav-login-btn"
                      >
                        Sign In Account
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mega Navigation Ribbon with category dropdowns on hover */}
      <nav className="bg-slate-50 dark:bg-zinc-900 border-t border-slate-200 dark:border-zinc-800 relative select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center h-11 text-xs">
          {/* Hover Menu Loop */}
          <div className="flex items-center gap-6 overflow-x-auto hide-scrollbar scroll-smooth w-full h-full">
            <button
              onClick={() => onNavigate("home")}
              className={`font-semibold h-full border-b-2 hover:text-indigo-600 flex items-center transition-all ${
                currentRoute === "home" ? "border-indigo-600 text-indigo-600" : "border-transparent text-slate-600 dark:text-zinc-300"
              }`}
            >
              Explore Home
            </button>
            
            {/* Mega dropdown menu simulate */}
            {categories.map((cat, idx) => {
              const isActive = currentRoute.startsWith(`category/${cat.id}`);
              return (
                <div
                  key={idx}
                  onMouseEnter={() => setActiveMegaMenu(cat.id)}
                  onMouseLeave={() => setActiveMegaMenu(null)}
                  className="relative h-full flex items-center"
                >
                  <button
                    onClick={() => onNavigate(`category/${cat.id}`)}
                    className={`font-semibold h-full border-b-2 hover:text-indigo-600 transition-colors flex items-center gap-1 cursor-pointer ${
                      isActive ? "border-indigo-600 text-indigo-600" : "border-transparent text-slate-600 dark:text-zinc-300"
                    }`}
                  >
                    {cat.name}
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>

                  {/* Dropdown Card */}
                  {activeMegaMenu === cat.id && (
                    <div className="absolute left-0 top-11 w-64 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 shadow-2xl rounded-xl z-50 p-3 grid grid-cols-1 gap-1">
                      <span className="text-[10px] font-bold text-indigo-600 text-left px-2 uppercase tracking-wide mb-1">
                        Quick Filter Subcategories
                      </span>
                      {cat.sub.map((subItem, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            setActiveMegaMenu(null);
                            onNavigate(`category/${cat.id}?sub=${encodeURIComponent(subItem)}`);
                          }}
                          className="text-left font-medium hover:bg-slate-50 dark:hover:bg-zinc-800 py-1.5 px-2 rounded-lg text-slate-700 dark:text-zinc-300 transition-all text-xs"
                        >
                          {subItem}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <button
              onClick={() => onNavigate("deals")}
              className={`font-bold hover:text-orange-500 border-b-2 h-full ml-auto flex items-center gap-1 text-orange-600 transition-all ${
                currentRoute === "deals" ? "border-orange-500" : "border-transparent"
              }`}
            >
              <Gift className="w-3.5 h-3.5" />
              Special Deals
            </button>
          </div>
        </div>
      </nav>

      {/* Postal Delivery Simulation Modal */}
      {showLocationModal && (
        <div className="fixed inset-0 bg-primary/40 dark:bg-zinc-950/60 z-[120] flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl p-6 max-w-sm w-full shadow-3xl text-sm justify-start text-left">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <h3 className="font-bold text-slate-900 dark:text-zinc-100">Select delivery location</h3>
              </div>
              <button
                onClick={() => setShowLocationModal(false)}
                className="text-slate-400 hover:text-slate-600 p-0.5 rounded-full"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mb-4 leading-relaxed">
              We deliver globally. Input a custom ZIP or postal area below to calibrate standard logistic ETA mappings in real time!
            </p>
            <form onSubmit={handlePostalSubmit} className="space-y-4">
              <div>
                <label className="text-[10px] uppercase font-semibold text-slate-400 mb-1.5 block">Enter Postal Code</label>
                <input
                  type="text"
                  maxLength={6}
                  value={customPostal}
                  onChange={(e) => setCustomPostal(e.target.value)}
                  placeholder="e.g. 560102, 100001"
                  className="w-full h-11 px-3 border border-slate-200 dark:border-zinc-700/80 rounded-xl bg-slate-50 dark:bg-zinc-800 text-slate-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-indigo-600 text-xs font-semibold"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="bg-primary text-white dark:bg-zinc-100 dark:text-zinc-900 hover:bg-slate-800 h-10 px-4 rounded-xl font-bold text-xs flex-grow cursor-pointer"
                >
                  Set Delivery Point
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPostalCode("560102");
                    setShowLocationModal(false);
                  }}
                  className="border border-slate-200 hover:bg-slate-50 text-slate-700 dark:border-zinc-700 dark:text-zinc-300 h-10 px-4 rounded-xl font-semibold text-xs cursor-pointer"
                >
                  Reset Default
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
};
