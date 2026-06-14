import React, { useState, useEffect } from "react";
import { Search, X, TrendingUp, History, AudioLines, ShoppingBag } from "lucide-react";
import { Product } from "../types";
import { MOCK_PRODUCTS } from "../data";

interface SearchOverlayProps {
  isOpen?: boolean;
  onClose: () => void;
  query?: string;
  onChangeQuery?: (q: string) => void;
  onSelectProduct?: (productId: string) => void;
  onTriggerSearch?: (queryText: string) => void;
  onSearchSubmit?: (queryText: string) => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  isOpen = true,
  onClose,
  query,
  onChangeQuery,
  onSelectProduct,
  onTriggerSearch,
  onSearchSubmit,
}) => {
  const [localQuery, setLocalQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  
  const trendingSearches = [
    "SonicPro Ultra ANC",
    "Bose QuietComfort",
    "Smartwatch Series 4 Pro",
    "Walnut Headphone Stand Pro",
    "Noise Cancelling",
    "JBL pure bass"
  ];

  // Sync prop query to local state if passed
  useEffect(() => {
    if (query !== undefined) {
      setLocalQuery(query);
    }
  }, [query]);

  // Read recent searches
  useEffect(() => {
    const saved = localStorage.getItem("shopsmart-recent-searches");
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    } else {
      const defaults = ["Bose QuietComfort", "Noise isolation", "smartwatch"];
      localStorage.setItem("shopsmart-recent-searches", JSON.stringify(defaults));
      setRecentSearches(defaults);
    }
  }, [isOpen]);

  // Lock body scroll when overlay is active to prevent scroll overlaps
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  if (!isOpen) return null;

  const currentQueryText = query !== undefined ? query : localQuery;

  const filteredSuggestions = currentQueryText.trim()
    ? MOCK_PRODUCTS.filter((prod) =>
        prod.name.toLowerCase().includes(currentQueryText.toLowerCase()) ||
        prod.brand.toLowerCase().includes(currentQueryText.toLowerCase()) ||
        prod.category.toLowerCase().includes(currentQueryText.toLowerCase())
      )
    : [];

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      executeSearch(currentQueryText);
    }
  };

  const handleQueryChange = (val: string) => {
    setLocalQuery(val);
    if (onChangeQuery) {
      onChangeQuery(val);
    }
  };

  const executeSearch = (searchText: string) => {
    if (!searchText.trim()) return;
    
    // Add to recent
    const updated = [searchText, ...recentSearches.filter((s) => s !== searchText)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem("shopsmart-recent-searches", JSON.stringify(updated));
    
    if (onTriggerSearch) {
      onTriggerSearch(searchText);
    }
    if (onSearchSubmit) {
      onSearchSubmit(searchText);
    }
    onClose();
  };

  const clearRecent = () => {
    setRecentSearches([]);
    localStorage.setItem("shopsmart-recent-searches", JSON.stringify([]));
  };

  return (
    <div className="fixed inset-0 backdrop-blur-md bg-slate-900/60 dark:bg-zinc-950/80 z-[110] flex flex-col justify-start font-sans">
      {/* Top Search bar wrapper */}
      <div className="bg-white dark:bg-zinc-900 border-b border-slate-200 dark:border-zinc-800 p-4 shadow-xl">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <div className="flex-grow flex items-center bg-slate-50 dark:bg-zinc-800/80 rounded-full px-4 border border-slate-200/60 dark:border-zinc-700/60 focus-within:ring-2 focus-within:ring-indigo-500/30">
            <Search className="w-5 h-5 text-slate-400 flex-shrink-0" />
            <input
              type="text"
              autoFocus
              value={currentQueryText}
              onChange={(e) => handleQueryChange(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Search headphones, wearables, brand spotlights..."
              className="w-full h-11 bg-transparent px-3 text-slate-800 dark:text-zinc-100 placeholder:text-slate-400 focus:outline-none text-sm font-medium"
              id="search-overlay-input"
            />
            {currentQueryText && (
              <button
                onClick={() => handleQueryChange("")}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-zinc-200 rounded-full hover:bg-slate-100 dark:hover:bg-zinc-800"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-slate-500 dark:text-zinc-300 hover:text-red-500 hover:bg-slate-100 dark:hover:bg-zinc-800 p-2.5 rounded-lg text-sm font-semibold transition-all h-11 cursor-pointer"
            id="close-search-overlay"
          >
            Cancel
          </button>
        </div>
      </div>

      {/* Suggestion Contents */}
      <div className="flex-grow overflow-y-auto p-6 md:p-8">
        <div className="max-w-2xl mx-auto bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200/80 dark:border-zinc-800/80 shadow-2xl p-6 text-slate-800 dark:text-zinc-200">
          {!currentQueryText.trim() ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Recent Searches */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 animate-pulse">
                    <History className="w-4 h-4 text-indigo-500" />
                    Recent Searches
                  </span>
                  {recentSearches.length > 0 && (
                    <button
                      onClick={clearRecent}
                      className="text-[10px] text-red-500 hover:underline font-semibold cursor-pointer"
                    >
                      Clear History
                    </button>
                  )}
                </div>
                {recentSearches.length === 0 ? (
                  <p className="text-slate-400 dark:text-zinc-500 text-xs py-2 italic">No recent search records</p>
                ) : (
                  <ul className="space-y-2">
                    {recentSearches.map((item, idx) => (
                      <li
                        key={idx}
                        onClick={() => executeSearch(item)}
                        className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-zinc-800/60 cursor-pointer text-xs font-semibold text-slate-700 dark:text-zinc-300 transition-colors"
                      >
                        <Search className="w-3.5 h-3.5 text-slate-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Trending Searches */}
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3 flex items-center gap-1.5 border-b border-transparent">
                  <TrendingUp className="w-4 h-4 text-orange-500" />
                  Trending Searches
                </span>
                <div className="flex flex-wrap gap-2">
                  {trendingSearches.map((term, idx) => (
                    <button
                      key={idx}
                      onClick={() => executeSearch(term)}
                      className="bg-slate-50 hover:bg-slate-100 dark:bg-zinc-800 dark:hover:bg-zinc-700 border border-slate-200/50 dark:border-zinc-700/50 text-slate-700 dark:text-zinc-300 px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3 flex items-center gap-2">
                <AudioLines className="w-4 h-4 text-indigo-500 animate-bounce" />
                Matching Results ({filteredSuggestions.length})
              </span>
              
              {filteredSuggestions.length === 0 ? (
                <div className="text-center py-8 text-slate-400 dark:text-zinc-500">
                  <ShoppingBag className="w-12 h-12 text-slate-300 dark:text-zinc-700 mx-auto mb-3" />
                  <p className="text-sm font-semibold mb-1">No products found matching &quot;{currentQueryText}&quot;</p>
                  <p className="text-xs text-slate-400 leading-snug">Double check spelling, try broad terms like &quot;Sony&quot;, &quot;Headphones&quot; or filter search categories.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredSuggestions.slice(0, 5).map((prod) => (
                    <div
                      key={prod.id}
                      onClick={() => {
                        if (onSelectProduct) {
                          onSelectProduct(prod.id);
                        } else if (onSearchSubmit) {
                          onSearchSubmit(prod.name);
                        }
                        onClose();
                      }}
                      className="flex items-center gap-3 p-2.5 rounded-xl border border-slate-100 hover:border-indigo-200 dark:border-zinc-805 dark:hover:border-zinc-700 hover:bg-slate-50 dark:hover:bg-zinc-800/80 cursor-pointer transition-all"
                    >
                      <div className="w-11 h-11 rounded-lg overflow-hidden bg-slate-50 flex-shrink-0">
                        <img src={prod.image} alt={prod.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="min-w-0 flex-grow">
                        <span className="text-xs font-bold text-slate-900 dark:text-zinc-100 block truncate">
                          {prod.name}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {prod.brand} • {prod.category}
                        </span>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 block">${prod.price.toFixed(2)}</span>
                        {prod.discountPercent > 0 && (
                          <span className="text-[9px] line-through text-slate-400">${prod.mrp.toFixed(2)}</span>
                        )}
                      </div>
                    </div>
                  ))}
                  
                  {filteredSuggestions.length > 5 && (
                    <button
                      onClick={() => executeSearch(currentQueryText)}
                      className="w-full py-2 bg-slate-50 hover:bg-slate-100 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-xs font-bold text-slate-700 dark:text-zinc-300 rounded-xl transition-colors text-center mt-3 cursor-pointer"
                    >
                      View all {filteredSuggestions.length} matching products &rarr;
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
