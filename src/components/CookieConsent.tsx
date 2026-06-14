import React, { useState, useEffect } from "react";
import { ShieldCheck, Layers, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const CookieConsent: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [preferences, setPreferences] = useState({
    essential: true,
    analytics: true,
    marketing: false,
  });

  useEffect(() => {
    const consent = localStorage.getItem("shopsmart-cookie-consent");
    if (!consent) {
      const timer = setTimeout(() => {
        setVisible(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem("shopsmart-cookie-consent", JSON.stringify({ essential: true, analytics: true, marketing: true }));
    setVisible(false);
  };

  const handleSavePreferences = () => {
    localStorage.setItem("shopsmart-cookie-consent", JSON.stringify(preferences));
    setVisible(false);
  };

  const handleRejectAll = () => {
    localStorage.setItem("shopsmart-cookie-consent", JSON.stringify({ essential: true, analytics: false, marketing: false }));
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          className="fixed bottom-6 left-6 right-6 md:left-6 md:right-auto md:max-w-md z-40 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl shadow-2xl p-5 font-sans pointer-events-auto"
          id="cookie-consent-banner"
        >
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <span className="font-semibold text-slate-900 dark:text-zinc-100 text-sm">
                Cookie preferences
              </span>
            </div>
            <button
              onClick={handleRejectAll}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-zinc-200 transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {!showPreferences ? (
            <>
              <p className="text-slate-500 dark:text-zinc-400 text-xs leading-relaxed mb-4">
                We use cookies to optimize site performance, personalize content and search suggestions, and conduct reliable marketing campaigns. Under WCAG rules, you can customize or reject cookies anytime.
              </p>
              <div className="flex flex-wrap gap-2 text-xs">
                <button
                  onClick={handleAcceptAll}
                  className="bg-primary hover:bg-slate-800 text-white dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 px-4 py-2 rounded-lg font-medium transition-colors"
                  id="accept-all-cookies"
                >
                  Accept All
                </button>
                <button
                  onClick={() => setShowPreferences(true)}
                  className="border border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 px-4 py-2 rounded-lg font-medium transition-colors"
                  id="manage-cookie-preferences"
                >
                  Manage Preferences
                </button>
                <button
                  onClick={handleRejectAll}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-zinc-200 py-2 px-1 font-medium transition-colors"
                  id="reject-cookies"
                >
                  Reject Optional
                </button>
              </div>
            </>
          ) : (
            <div className="text-xs">
              <p className="text-slate-500 dark:text-zinc-400 leading-relaxed mb-4">
                Customize your cookie preferences below. Essential cookies are strictly required to operate the cart and authentication systems.
              </p>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between items-center bg-slate-50 dark:bg-zinc-800/50 p-2.5 rounded-lg">
                  <div>
                    <span className="font-semibold text-slate-900 dark:text-zinc-200 block text-xs">
                      Essential Cookies
                    </span>
                    <span className="text-[10px] text-slate-400">Required for checkout and auth sessions</span>
                  </div>
                  <input
                    type="checkbox"
                    checked
                    disabled
                    className="w-4 h-4 rounded text-indigo-600 border-slate-200 dark:border-zinc-700 cursor-not-allowed"
                  />
                </div>

                <div className="flex justify-between items-center bg-slate-50 dark:bg-zinc-800/50 p-2.5 rounded-lg">
                  <div>
                    <span className="font-semibold text-slate-900 dark:text-zinc-200 block text-xs">
                      Analytics Cookies
                    </span>
                    <span className="text-[10px] text-slate-400">Helps us track performance and conversion</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={preferences.analytics}
                    onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })}
                    className="w-4 h-4 rounded text-indigo-600 border-slate-200 dark:border-zinc-700 cursor-pointer"
                  />
                </div>

                <div className="flex justify-between items-center bg-slate-50 dark:bg-zinc-800/50 p-2.5 rounded-lg">
                  <div>
                    <span className="font-semibold text-slate-900 dark:text-zinc-200 block text-xs">
                      Marketing Cookies
                    </span>
                    <span className="text-[10px] text-slate-400">Used for personalized deal recommendations</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={preferences.marketing}
                    onChange={(e) => setPreferences({ ...preferences, marketing: e.target.checked })}
                    className="w-4 h-4 rounded text-indigo-600 border-slate-200 dark:border-zinc-700 cursor-pointer"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleSavePreferences}
                  className="bg-primary text-white dark:bg-zinc-100 dark:text-zinc-900 px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  Save preferences
                </button>
                <button
                  onClick={() => setShowPreferences(false)}
                  className="border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  Back
                </button>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
