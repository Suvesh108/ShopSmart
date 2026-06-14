import React, { useState } from "react";
import {
  Sparkles,
  ShoppingBag,
  Check,
  Plus,
  Coins,
  ShieldCheck,
  Tag,
  Boxes,
  Grid,
  Info
} from "lucide-react";
import { Product } from "../types";

interface SellPageProps {
  onAddMerchantProduct: (prod: Product) => void;
  showToast: (msg: string, type?: "success" | "info" | "warning" | "error") => void;
  onNavigate: (route: string) => void;
}

export const SellPage: React.FC<SellPageProps> = ({
  onAddMerchantProduct,
  showToast,
  onNavigate,
}) => {
  const [brand, setBrand] = useState("");
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("Audio Headsets");
  const [price, setPrice] = useState("120");
  const [mrp, setMrp] = useState("199");
  const [stock, setStock] = useState("20");
  const [desc, setDesc] = useState("");

  // Color options
  const [colorName, setColorName] = useState("Classic Charcoal");
  const [colorHex, setColorHex] = useState("#2D3748");

  // Choose a pre-defined premium mock image to keep it highly aesthetic
  const [chosenImgUrl, setChosenImgUrl] = useState("https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600");

  const imagesChoices = [
    { name: "Premium Golden Acoustic", url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600" },
    { name: "Sleek Carbon Wireless", url: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=600" },
    { name: "Pure Snow Headset", url: "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&q=80&w=600" },
    { name: "Walnut Audio stand", url: "https://images.unsplash.com/photo-1616440347437-b1c73416efc2?auto=format&fit=crop&q=80&w=600" }
  ];

  const handleSubmitCatalog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brand.trim() || !productName.trim() || !desc.trim()) {
      showToast("Please complete the required merchant details form.", "warning");
      return;
    }

    const priceNum = parseFloat(price) || 99;
    const mrpNum = parseFloat(mrp) || 149;
    const stockNum = parseInt(stock, 10) || 10;
    const discPercent = Math.max(0, Math.round(((mrpNum - priceNum) / mrpNum) * 100));

    const newlyCreated: Product = {
      id: "merchant-" + Math.random().toString(36).substring(2, 6),
      brand,
      name: productName,
      slug: productName.toLowerCase().replace(/\s+/g, "-"),
      image: chosenImgUrl,
      images: [chosenImgUrl],
      category,
      categorySlug: category.toLowerCase().includes("headset") ? "earphones" : "speakers",
      price: priceNum,
      mrp: mrpNum,
      discountPercent: discPercent,
      rating: 4.8,
      reviewCount: 1,
      colors: [{ name: colorName, hex: colorHex }],
      configs: ["Standard Merchant Spec", "Deluxe Gold Package"],
      stock: stockNum,
      specs: { "Driver Diameter": "45mm Titanium", "Battery Life": "Up to 40 Hours" },
      inTheBox: ["Authorized Acoustical Unit", "Gold Accessory Bundle packaging", "Certified brand user manual card"],
      warranty: "1 Year Merchant verified warranty",
      description: desc,
    };

    onAddMerchantProduct(newlyCreated);
    showToast(`Success! '${brand} ${productName}' has been added to our live catalog query system.`, "success");
    onNavigate("category/all"); // go immediately to listing so they see it!
  };

  return (
    <div className="font-sans min-h-screen bg-slate-50 dark:bg-zinc-950 pb-20 select-none text-left text-xs">
      {/* Top Seller header */}
      <section className="bg-gradient-to-r from-emerald-700/10 via-emerald-500/5 to-transparent border-b border-slate-200 dark:border-zinc-800 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <span className="text-[10px] uppercase font-black text-emerald-600 block tracking-widest">ShopSmart Merchant Node</span>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-zinc-150 mt-1">Merchant dashboard & Catalog uploads</h1>
          <p className="text-slate-400 text-xs mt-1 leading-normal max-w-xl">
            Upload custom headsets details, define competitive deal prices, assign stock levels, select matching thumbnail images, and submit your acoustic catalog instantly.
          </p>
        </div>
      </section>

      {/* Forms and helper details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left guidelines cards */}
        <div className="space-y-4">
          <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest block">Merchant Guidelines</span>
          
          <div className="bg-white border rounded-2xl p-5 shadow-xs space-y-4">
            <span className="font-extrabold text-xs block text-slate-805">Acoustic catalog Criteria</span>
            <ul className="space-y-3 leading-relaxed text-[11px] text-slate-500">
              <li className="flex gap-2 items-start">
                <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>Upload unique high resolution images only. Avoid watermarks.</span>
              </li>
              <li className="flex gap-2 items-start">
                <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>Competitively set prices below standard MRP values to claim the <b>BESTSELLER</b> label.</span>
              </li>
              <li className="flex gap-2 items-start">
                <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>Ensure your warehouse stock corresponds to at least 5 units to guarantee immediate fulfillment.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right main upload forms details */}
        <div className="md:col-span-2 bg-white dark:bg-zinc-900 border border-slate-205 rounded-3xl p-5 md:p-6 shadow-xs">
          <h2 className="font-extrabold text-sm text-slate-909 dark:text-zinc-100 flex items-center gap-1.5 border-b pb-4 mb-4">
            <Boxes className="w-5 h-5 text-indigo-600 animate-pulse" />
            Upload product specification details
          </h2>

          <form onSubmit={handleSubmitCatalog} className="space-y-4 text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-405 block mb-1">Brand Name</label>
                <input
                  type="text"
                  required
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  placeholder="e.g. SONY, Bose, AudioTechnica"
                  className="w-full h-11 px-3 border border-slate-200 dark:border-zinc-700/80 rounded-xl bg-slate-50 text-slate-805 text-xs font-semibold focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-405 block mb-1">Product Model Name</label>
                <input
                  type="text"
                  required
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="e.g. MDR-7506 Master Monitors"
                  className="w-full h-11 px-3 border border-slate-200 dark:border-zinc-700/80 rounded-xl bg-slate-50 text-slate-805 text-xs font-semibold focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div className="sm:col-span-2">
                <label className="text-[10px] uppercase font-bold text-slate-405 block mb-1">Acoustic category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full h-11 px-3 border border-slate-200 dark:border-zinc-700/80 rounded-xl bg-slate-50 text-slate-805 text-xs focus:outline-none focus:ring-1"
                >
                  <option value="Audio Headsets">Premium Audio Headsets (Earphones)</option>
                  <option value="Wireless Speakers">Portable Wireless Speakers</option>
                  <option value="Audio Accessories">Bridges, Stands & Accessories</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-405 block mb-1">MRP tag cost</label>
                <input
                  type="number"
                  required
                  value={mrp}
                  onChange={(e) => setMrp(e.target.value)}
                  className="w-full h-11 px-3 border border-slate-200 rounded-xl bg-slate-50 text-xs text-slate-800"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-405 block mb-1">Special Deal Price</label>
                <input
                  type="number"
                  required
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full h-11 px-3 border border-slate-200 rounded-xl bg-slate-50 text-xs text-slate-800"
                />
              </div>
            </div>

            {/* Choose simulated layout image thumbnails */}
            <div className="space-y-2 pt-2 border-t">
              <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Choose matching image mockup</span>
              <p className="text-[10px] text-slate-400">Select any layout template matching your acoustics product aesthetic.</p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {imagesChoices.map((choice, idx) => {
                  const isCh = chosenImgUrl === choice.url;
                  return (
                    <div
                      key={idx}
                      onClick={() => setChosenImgUrl(choice.url)}
                      className={`relative rounded-xl border p-1 overflow-hidden cursor-pointer transition-all ${
                        isCh ? "border-indigo-600 scale-[1.02] ring-1 ring-primary bg-slate-50" : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <img src={choice.url} alt="mockup specs selector" className="w-full aspect-square object-cover rounded-lg" />
                      <span className="text-[9px] font-bold text-center block mt-1 truncate text-slate-700">{choice.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Colors and stock variables */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t">
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Primary color Name</label>
                <input
                  type="text"
                  required
                  value={colorName}
                  onChange={(e) => setColorName(e.target.value)}
                  className="w-full h-11 px-3 border border-slate-200 rounded-xl bg-slate-50 text-xs text-slate-800"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Color HEX tag</label>
                <input
                  type="text"
                  required
                  value={colorHex}
                  onChange={(e) => setColorHex(e.target.value)}
                  className="w-full h-11 px-3 border border-slate-200 rounded-xl bg-slate-50 text-xs font-mono"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Fulfillment stock count</label>
                <input
                  type="number"
                  required
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  className="w-full h-11 px-3 border border-slate-200 rounded-xl bg-slate-50 text-xs text-slate-800"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Elaborated Product Description</label>
              <textarea
                required
                rows={4}
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="Highlight magnetic driver components, studio monitor frequency curve characteristics..."
                className="w-full p-3 border border-slate-200 rounded-xl bg-slate-50 text-xs text-slate-800"
              />
            </div>

            {/* submit */}
            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold h-11 rounded-1.5xl transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer mt-4"
              id="sell-submit-btn"
            >
              <Sparkles className="w-4 h-4" />
              Publish catalog to query engine
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};
