import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ToastProvider, useToast } from "./components/ToastSystem";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { MiniCartDrawer } from "./components/MiniCartDrawer";
import { SearchOverlay } from "./components/SearchOverlay";
import { ChatSupportWidget } from "./components/ChatSupportWidget";
import { CookieConsent } from "./components/CookieConsent";

// Pages
import { Homepage } from "./pages/Homepage";
import { ProductListingPage } from "./pages/ProductListingPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { CartPage } from "./pages/CartPage";
import { CheckoutFlow } from "./pages/CheckoutFlow";
import { OrderTracker } from "./pages/OrderTracker";
import { UserAccount } from "./pages/UserAccount";
import { HelpCenter } from "./pages/HelpCenter";
import { SellPage } from "./pages/SellPage";
import { ErrorPages } from "./pages/ErrorPages";
import { WishlistPage } from "./pages/WishlistPage";

// Core Mock Data & Types
import { Product, CartItem, Address, SavedCard, SavedUPI, Order, Coupon, UserProfile, WishlistItem } from "./types";
import { MOCK_PRODUCTS, MOCK_COUPONS, MOCK_ADDRESSES, MOCK_CARDS } from "./data";

const INITIAL_UPIS: SavedUPI[] = [
  { id: "upi-1", upiId: "suvesh.kumar@okaxis" }
];

export default function App() {
  return (
    <ToastProvider>
      <AppContent />
    </ToastProvider>
  );
}

function AppContent() {
  const { showToast } = useToast();

  // Root Catalog Registry (Sellers can append newly published items here!)
  const [catalogProducts, setCatalogProducts] = useState<Product[]>(MOCK_PRODUCTS);

  // Shell State managers
  const [currency, setCurrency] = useState<"USD" | "INR">("USD");

  // Automatically detect currency based on accessing country (locale, timezone)
  useEffect(() => {
    try {
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const languages = navigator.languages || [navigator.language];
      
      const isIndiaTimezone = timezone === "Asia/Kolkata" || timezone === "Asia/Calcutta";
      const hasIndiaLocale = languages.some((lang) => 
        lang.toLowerCase().endsWith("-in") || 
        lang.toLowerCase() === "hi" || 
        lang.toLowerCase() === "en-in"
      );
      
      if (isIndiaTimezone || hasIndiaLocale) {
        setCurrency("INR");
        console.log(`Auto-detected region: India (INR). Timezone: ${timezone}, Locales: ${languages.join(", ")}`);
      } else {
        setCurrency("USD");
        console.log(`Auto-detected region: Global/US (USD). Timezone: ${timezone}, Locales: ${languages.join(", ")}`);
      }
    } catch (e) {
      console.error("Auto-detect currency failed, defaulting to USD:", e);
    }
  }, []);

  const [activeRoute, setActiveRoute] = useState<string>("home");
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);

  // Cart, Wishlist & Vouchers states
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>(MOCK_COUPONS);
  const [activeCouponCode, setActiveCouponCode] = useState<string>("");

  // User details states
  const [user, setUser] = useState<UserProfile | null>({
    name: "Suvesh Kumar",
    email: "suvesh.kumar58@gmail.com",
    phone: "+91 98765 43210",
    dob: "1995-08-15",
    gender: "Male",
    profilePhoto: "https://lh3.googleusercontent.com/aida-public/AB6AXuAwPGfoStv1Npa06vt-aN1nhIQD8fcpCf2IyfS3pCygeq6VYlN-V3lm8w5HEZLAyGaCFkdlneutkOOl0MwwBFjQMFr89G8TyrOVc5aAiRSq0HdTOfkZUN4MBP59AKgoyqmOtssE_8zX3tFiyiLL85MKQfGlExbEsE8W4udQ2Um6CTObGPar9wjlzv1viBKwGxjl9pWA2sMFOMvdhG5HTV5rezK0slZ_ERRjtaDeuXhIabkiIpP7_xBn9dlljWM82-rEG9hpR60-ofJP",
    loyaltyPoints: 500,
  });

  const wishlistItems = useMemo<WishlistItem[]>(() => {
    return wishlistIds.map(id => {
      const prod = catalogProducts.find(p => p.id === id);
      return {
        product: prod!,
        dateSaved: new Date().toISOString(),
        priceDropAlert: false
      };
    }).filter(item => item.product !== undefined);
  }, [wishlistIds, catalogProducts]);

  const [addresses, setAddresses] = useState<Address[]>(MOCK_ADDRESSES);
  const [savedCards, setSavedCards] = useState<SavedCard[]>(MOCK_CARDS);
  const [savedUPIs, setSavedUPIs] = useState<SavedUPI[]>(INITIAL_UPIS);
  const [orders, setOrders] = useState<Order[]>([]);

  // Search parameters state
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Currency multiplier calculator
  const displayPrice = (val: number): string => {
    if (currency === "INR") {
      return `₹${Math.round(val * 83).toLocaleString("en-IN")}`;
    }
    return `$${val.toFixed(2)}`;
  };

  // Navigation controller helper
  const handleNavigate = (route: string) => {
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Add to cart cart item composer
  const handleAddToCart = (product: Product, color: string, qty: number, config: string) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedColor === color &&
          item.selectedConfig === config &&
          !item.savedForLater
      );

      if (existingIdx > -1) {
        const copy = [...prev];
        copy[existingIdx].quantity += qty;
        return copy;
      }

      const newItem: CartItem = {
        id: "cart-" + Math.random().toString(36).substring(2, 5),
        product,
        quantity: qty,
        selectedColor: color,
        selectedSize: "Standard",
        selectedConfig: config,
        savedForLater: false,
      };
      return [...prev, newItem];
    });

    showToast(`Added ${qty}x ${product.brand} - ${product.name} to your shopping drawer!`, "success");
  };

  // Add seller created products to live catalog
  const handleAddMerchantProduct = (newProd: Product) => {
    setCatalogProducts((prev) => [newProd, ...prev]);
  };

  const handleUpdateQty = (cartItemId: string, updatedQty: number) => {
    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity: updatedQty } : item))
    );
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
    showToast("Product deleted from basket.", "info");
  };

  const handleToggleSaveLater = (cartItemId: string) => {
    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, savedForLater: !item.savedForLater } : item))
    );
    showToast("Updated item status on save queues", "info");
  };

  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) => {
      const isAlready = prev.includes(product.id);
      if (isAlready) {
        showToast(`Removed ${product.name} from saved wishlist wishlist.`, "info");
        return prev.filter((id) => id !== product.id);
      } else {
        showToast(`Added ${product.name} to saved wishlist!`, "success");
        return [...prev, product.id];
      }
    });
  };

  // Claim specific voucher coupon code
  const handleApplyCoupon = (code: string) => {
    setActiveCouponCode(code);
    showToast(`Coupon Code ${code} applied successfully to subtotals!`, "success");
  };

  // Place secure order callback
  const handlePlaceOrder = (newOrder: Order) => {
    setOrders((prev) => [...prev, newOrder]);
    // clear active checked items from basket
    setCart((prev) => prev.filter((it) => it.savedForLater));
    setActiveRoute(`tracker`);
    showToast(`Master order placed! Secured ID: #${newOrder.id}. Tracking active.`, "success");
  };

  const handleUpdateOrder = (orderId: string, updated: Order) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
  };

  // Dynamic router dispatcher
  const renderPrimaryContent = () => {
    // 1) Handle Homepage route
    if (activeRoute === "home") {
      return (
        <Homepage
          products={catalogProducts}
          onNavigate={handleNavigate}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          wishlistIds={wishlistIds}
          displayPrice={displayPrice}
        />
      );
    }

    // 2) Product Listing category path selectors
    if (activeRoute.startsWith("category/")) {
      const catSlug = activeRoute.split("/")[1];
      return (
        <ProductListingPage
          products={catalogProducts}
          initialCategory={catSlug}
          initialQuery={searchQuery}
          onNavigate={handleNavigate}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          wishlistIds={wishlistIds}
          displayPrice={displayPrice}
        />
      );
    }

    // 3) Product Details display path PDP
    if (activeRoute.startsWith("product/")) {
      const prodId = activeRoute.split("/")[1];
      const prod = catalogProducts.find((p) => p.id === prodId);
      if (!prod) return <ErrorPages type="404" onNavigate={handleNavigate} />;

      return (
        <ProductDetailPage
          product={prod}
          onNavigate={handleNavigate}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          wishlistIds={wishlistIds}
          displayPrice={displayPrice}
          showToast={showToast}
        />
      );
    }

    // 4) Dynamic Cart list drawer desk
    if (activeRoute === "cart") {
      return (
        <CartPage
          cart={cart}
          coupons={coupons}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemoveCartItem}
          onToggleSaveLater={handleToggleSaveLater}
          onNavigate={handleNavigate}
          activeCouponCode={activeCouponCode}
          onApplyCoupon={handleApplyCoupon}
          displayPrice={displayPrice}
        />
      );
    }

    // 5) Stepper Checkout Flows
    if (activeRoute === "checkout") {
      return (
        <CheckoutFlow
          cart={cart}
          addresses={addresses}
          savedCards={savedCards}
          savedUPIs={savedUPIs}
          activeCouponCode={activeCouponCode}
          coupons={coupons}
          onPlaceOrder={handlePlaceOrder}
          displayPrice={displayPrice}
        />
      );
    }

    // 6) Order shipment trackers activity list
    if (activeRoute === "tracker") {
      return (
        <OrderTracker
          orders={orders}
          onNavigate={handleNavigate}
          displayPrice={displayPrice}
          onUpdateOrder={handleUpdateOrder}
          showToast={showToast}
        />
      );
    }

    // 7) Addresses vault, profiles profile update dashboard
    if (activeRoute === "account" || activeRoute === "account_orders" || activeRoute === "deals") {
      let initialTab: "profile" | "addresses" | "wallet" | "coupons" | "orders" = "profile";
      if (activeRoute === "account_orders") {
        initialTab = "orders";
      } else if (activeRoute === "deals") {
        initialTab = "coupons";
      }

      return (
        <UserAccount
          addresses={addresses}
          savedCards={savedCards}
          savedUPIs={savedUPIs}
          coupons={coupons}
          displayPrice={displayPrice}
          onUpdateAddresses={setAddresses}
          onUpdateCards={setSavedCards}
          onUpdateUPIs={setSavedUPIs}
          showToast={showToast}
          onClaimCoupon={(code) => {
            setCoupons((prev) => prev.map((c) => (c.code === code ? { ...c, claimed: true } : c)));
          }}
          orders={orders}
          onUpdateOrder={handleUpdateOrder}
          onNavigate={handleNavigate}
          initialTab={initialTab}
        />
      );
    }

    // 8) Help desk lookup FAQ searches
    if (activeRoute === "help") {
      return <HelpCenter showToast={showToast} />;
    }

    // 9) Register merchant seller dashboard product listings uploads
    if (activeRoute === "sell") {
      return (
        <SellPage
          onAddMerchantProduct={handleAddMerchantProduct}
          showToast={showToast}
          onNavigate={handleNavigate}
        />
      );
    }

    // 10) Dynamic Interactive Login gate
    if (activeRoute === "login") {
      return (
        <div className="max-w-md mx-auto my-16 p-8 bg-white dark:bg-zinc-900 rounded-3xl border border-slate-200/50 dark:border-zinc-800 shadow-xl text-center space-y-6 mx-4 sm:mx-auto">
          <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-950/40 flex items-center justify-center mx-auto text-indigo-600 dark:text-indigo-400">
            <svg className="w-6 h-6 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-100">Sign In to ShopSmart</h2>
            <p className="text-xs text-slate-500 leading-relaxed">Access customized dashboard reports, secure multi-step logistics, and exclusive coupons automatically linked to your email profile.</p>
          </div>
          <button
            onClick={() => {
              setUser({
                name: "Suvesh Kumar",
                email: "suvesh.kumar58@gmail.com",
                phone: "+91 98765 43210",
                dob: "1995-08-15",
                gender: "Male",
                profilePhoto: "https://lh3.googleusercontent.com/aida-public/AB6AXuAwPGfoStv1Npa06vt-aN1nhIQD8fcpCf2IyfS3pCygeq6VYlN-V3lm8w5HEZLAyGaCFkdlneutkOOl0MwwBFjQMFr89G8TyrOVc5aAiRSq0HdTOfkZUN4MBP59AKgoyqmOtssE_8zX3tFiyiLL85MKQfGlExbEsE8W4udQ2Um6CTObGPar9wjlzv1viBKwGxjl9pWA2sMFOMvdhG5HTV5rezK0slZ_ERRjtaDeuXhIabkiIpP7_xBn9dlljWM82-rEG9hpR60-ofJP",
                loyaltyPoints: 500,
              });
              showToast("Welcome back to ShopSmart, Suvesh!", "success");
              handleNavigate("home");
            }}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold h-11 rounded-xl text-xs cursor-pointer shadow-lg transition-colors flex items-center justify-center"
          >
            Sign In with Demo Account
          </button>
        </div>
      );
    }

    // 11) Wishlist / Favorites curation deck
    if (activeRoute === "wishlist") {
      return (
        <WishlistPage
          wishlist={wishlistItems}
          onRemoveFromWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onNavigate={handleNavigate}
          displayPrice={displayPrice}
          allProducts={catalogProducts}
        />
      );
    }

    // Default Fallback
    return <ErrorPages type="404" onNavigate={handleNavigate} />;
  };

  const activeBasketCount = cart.filter((item) => !item.savedForLater).reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 flex flex-col justify-between font-sans overflow-x-hidden antialiased">
      {/* Dynamic sticky header */}
      <Navbar
        cart={cart}
        wishlist={wishlistItems}
        user={user}
        onNavigate={handleNavigate}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        currentRoute={activeRoute}
        currency={currency}
        onLogout={() => {
          setUser(null);
          showToast("Logged out of session. Proceed to log in anytime.", "info");
          handleNavigate("home");
        }}
      />

      {/* Pages Container */}
      <main className="flex-grow">
        {renderPrimaryContent()}
      </main>

      {/* Dynamic footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Global Mini Shopping Basket Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <MiniCartDrawer
            isOpen={isCartOpen}
            cart={cart}
            onClose={() => setIsCartOpen(false)}
            onNavigate={handleNavigate}
            onUpdateQty={handleUpdateQty}
            onRemove={handleRemoveCartItem}
            displayPrice={displayPrice}
          />
        )}
      </AnimatePresence>

      {/* Master Autocomplete Search overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <SearchOverlay
            onClose={() => setIsSearchOpen(false)}
            onSearchSubmit={(q) => {
              setSearchQuery(q);
              setIsSearchOpen(false);
              handleNavigate("category/all");
            }}
          />
        )}
      </AnimatePresence>

      {/* Gemini AI assistant widget customer support */}
      <ChatSupportWidget showToast={showToast} />

      {/* Standard GDPR biscuit bar */}
      <CookieConsent />
    </div>
  );
}
