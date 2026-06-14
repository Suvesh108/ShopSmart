import React, { useState } from "react";
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Linkedin,
  QrCode,
  ShieldAlert,
  Send,
  Sparkles,
  HelpCircle,
  Copyright
} from "lucide-react";

interface FooterProps {
  onNavigate: (route: string) => void;
  showToast: (msg: string, type?: "success" | "info" | "warning" | "error") => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, showToast }) => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      showToast("Thank you for subscribing! Check your inbox for exclusive rewards coupons.", "success");
      setEmail("");
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 dark:bg-zinc-950 font-sans border-t border-slate-800/80">
      {/* Top newsletter banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-slate-800/80 items-center">
        <div className="md:col-span-2 text-left">
          <h3 className="text-white text-base font-extrabold tracking-tight flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
            Keep Up with Audio Masterclass Drops
          </h3>
          <p className="text-slate-400 text-xs mt-1 leading-relaxed">
            Subscribe to receive first notifications on premium headphone launches, seasonal coupons, and certified firmware update advisory alerts.
          </p>
        </div>
        <div>
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-grow h-11 px-4 rounded-xl bg-slate-800 border border-slate-700/60 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-xs font-semibold"
            />
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs h-11 px-5 rounded-xl cursor-pointer shadow-lg shadow-indigo-650/15 flex items-center gap-1.5 transition-colors"
            >
              Subscribe
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>

      {/* Structured Site Link Groups */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-2 md:grid-cols-5 gap-8">
        <div>
          <span className="text-white font-bold text-xs uppercase tracking-wider block mb-4">About Us</span>
          <ul className="space-y-2 text-xs">
            <li>
              <button onClick={() => onNavigate("help")} className="hover:text-white hover:underline cursor-pointer">
                Who We Are
              </button>
            </li>
            <li>
              <a href="#" className="hover:text-white hover:underline">
                Careers at ShopSmart
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white hover:underline">
                Acoustic Labs Spotlight
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white hover:underline">
                Press Releases
              </a>
            </li>
          </ul>
        </div>

        <div>
          <span className="text-white font-bold text-xs uppercase tracking-wider block mb-4">Customer Support</span>
          <ul className="space-y-2 text-xs">
            <li>
              <button onClick={() => onNavigate("help")} className="hover:text-white hover:underline cursor-pointer">
                Help Center Faqs
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate("account_orders")} className="hover:text-white hover:underline cursor-pointer">
                Track Shipments
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate("account_orders")} className="hover:text-white hover:underline cursor-pointer">
                Returns and Replacements
              </button>
            </li>
            <li>
              <a href="#" className="hover:text-white hover:underline">
                Corporate Warranties
              </a>
            </li>
          </ul>
        </div>

        <div>
          <span className="text-white font-bold text-xs uppercase tracking-wider block mb-4">Seller Registry</span>
          <ul className="space-y-2 text-xs">
            <li>
              <button onClick={() => onNavigate("sell")} className="hover:text-white hover:underline cursor-pointer">
                Sell on ShopSmart
              </button>
            </li>
            <li>
              <a href="#" className="hover:text-white hover:underline">
                Logistics Fulfilment
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white hover:underline">
                Seller Fee Policies
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white hover:underline">
                Seller Success Cases
              </a>
            </li>
          </ul>
        </div>

        {/* Mobile App Download QR badges */}
        <div className="col-span-2 md:col-span-2">
          <span className="text-white font-bold text-xs uppercase tracking-wider block mb-4">Download Our Mobile App</span>
          <div className="flex flex-wrap gap-4 items-center">
            {/* Mock QR box */}
            <div className="bg-slate-800 p-2.5 rounded-xl border border-slate-700/50 flex items-center gap-3">
              <QrCode className="w-12 h-12 text-zinc-100 flex-shrink-0 bg-slate-900 p-1.5 rounded-lg" />
              <div className="text-left leading-tight">
                <span className="font-bold text-white text-xs block">Scan to Install</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">Compatible with iOS 16+ or Android v12+</span>
              </div>
            </div>

            {/* Quick badges */}
            <div className="space-y-2">
              <a
                href="#"
                className="bg-slate-950 border border-slate-800 hover:bg-slate-850 px-3.5 py-1.5 rounded-lg flex items-center gap-2 text-left w-36 transition-colors"
              >
                <QrCode className="w-4 h-4 text-white" />
                <div className="leading-tight">
                  <span className="text-[9px] text-slate-400 block">GET IT ON</span>
                  <span className="font-bold text-white text-xs block">Google Play</span>
                </div>
              </a>
              <a
                href="#"
                className="bg-slate-950 border border-slate-800 hover:bg-slate-850 px-3.5 py-1.5 rounded-lg flex items-center gap-2 text-left w-36 transition-colors"
              >
                <QrCode className="w-4 h-4 text-white" />
                <div className="leading-tight">
                  <span className="text-[9px] text-slate-400 block">Download on the</span>
                  <span className="font-bold text-white text-xs block">App Store</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Social, payments, legal and copyright wrapper */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Social media connections */}
        <div className="flex items-center gap-4 text-slate-400">
          <a href="#" className="hover:text-white transition-colors" aria-label="Facebook Link">
            <Facebook className="w-4.5 h-4.5" />
          </a>
          <a href="#" className="hover:text-white transition-colors" aria-label="Twitter connection">
            <Twitter className="w-4.5 h-4.5" />
          </a>
          <a href="#" className="hover:text-white transition-colors" aria-label="Instagram gallery">
            <Instagram className="w-4.5 h-4.5" />
          </a>
          <a href="#" className="hover:text-white transition-colors" aria-label="YouTube streams">
            <Youtube className="w-4.5 h-4.5" />
          </a>
          <a href="#" className="hover:text-white transition-colors" aria-label="LinkedIn networks">
            <Linkedin className="w-4.5 h-4.5" />
          </a>
        </div>

        {/* Payment system graphics */}
        <div className="flex gap-2 items-center flex-wrap">
          <span className="text-[10px] text-slate-500 uppercase font-black tracking-wider mr-1.5">Secure Payments:</span>
          {/* Visa tag style */}
          <span className="bg-slate-850 text-indigo-400 border border-slate-700/60 font-black text-[10px] px-2 py-1 rounded">
            VISA
          </span>
          <span className="bg-slate-850 text-amber-500 border border-slate-700/60 font-black text-[10px] px-2 py-1 rounded">
            MC
          </span>
          <span className="bg-slate-850 text-teal-400 border border-slate-700/60 font-black text-[10px] px-2 py-1 rounded">
            AMEX
          </span>
          <span className="bg-slate-850 text-blue-400 border border-slate-700/60 font-black text-[10px] px-2 py-1 rounded">
            UPI
          </span>
          <span className="bg-slate-850 text-slate-400 border border-slate-700/60 font-bold text-[10px] px-2 py-1 rounded">
            COD
          </span>
        </div>

        {/* Legal links country selectors */}
        <div className="text-left text-slate-400 text-xs">
          <span>Country: <b>India / USA</b> • Language: <b>English</b></span>
        </div>
      </div>

      {/* Final legal text block */}
      <div className="bg-slate-950/80 text-[10px] text-slate-500 text-center py-6 border-t border-slate-900 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-350 hover:underline">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-slate-350 hover:underline">Terms of Use</a>
            <span>•</span>
            <a href="#" className="hover:text-slate-350 hover:underline">Cookie Policy & Consent</a>
            <span>•</span>
            <a href="#" className="hover:text-slate-350 hover:underline">Sitemap directory</a>
          </div>
          <div className="flex items-center gap-1 font-semibold text-slate-550">
            <Copyright className="w-3.5 h-3.5" />
            <span>2026 ShopSmart Online Private Ltd. All sovereign rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
