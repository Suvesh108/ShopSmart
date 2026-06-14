export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  categorySlug: string;
  slug: string;
  rating: number;
  reviewCount: number;
  mrp: number;
  price: number;
  discountPercent: number;
  description: string;
  image: string;
  images: string[];
  specs: Record<string, string>;
  inTheBox: string[];
  warranty: string;
  stock: number;
  colors: { name: string; hex: string; image?: string }[];
  sizes?: string[];
  configs?: string[]; 
  isBestseller?: boolean;
  isSponsored?: boolean;
}

export interface CartItem {
  id: string; // unique cart entry key (e.g. productId_color_size_config)
  product: Product;
  quantity: number;
  selectedColor: string;
  selectedSize: string;
  selectedConfig: string;
  savedForLater?: boolean;
}

export interface WishlistItem {
  product: Product;
  dateSaved: string;
  priceDropAlert: boolean;
}

export interface Wishlist {
  id: string;
  name: string;
  items: WishlistItem[];
}

export interface Address {
  id: string;
  firstName: string;
  lastName: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  pinCode: string;
  country: string;
  phone: string;
  type: "home" | "work" | "other";
  isDefault: boolean;
}

export interface SavedCard {
  id: string;
  cardNumber: string; // masked (e.g., **** **** **** 4829)
  expiry: string;
  cardHolderName: string;
  brand: "visa" | "mastercard" | "amex" | "discover";
}

export interface SavedUPI {
  id: string;
  upiId: string;
}

export interface SupportTicket {
  id: string;
  subject: string;
  category: "Orders" | "Payments" | "Returns" | "Account" | "Technical";
  date: string;
  status: "open" | "resolved" | "pending";
  messages: { sender: "user" | "support"; text: string; timestamp: string }[];
}

export interface Coupon {
  code: string;
  discountPercent: number;
  expires: string;
  description: string;
  minAmount: number;
  claimed: boolean;
}

export interface LoyaltyPointsHistory {
  date: string;
  type: "earn" | "redeem";
  points: number;
  description: string;
}

export interface OrderItem {
  product: Product;
  quantity: number;
  price: number;
  selectedColor: string;
  selectedSize: string;
  selectedConfig: string;
}

export interface OrderTrackingStep {
  status: "Placed" | "Confirmed" | "Shipped" | "Out for Delivery" | "Delivered";
  date: string;
  description: string;
  completed: boolean;
}

export interface Order {
  id: string;
  date: string;
  status: "Placed" | "Confirmed" | "Shipped" | "Out for Delivery" | "Delivered";
  items: OrderItem[];
  shippingAddress: Address;
  deliveryMethod: { id: string; name: string; price: number; eta: string };
  paymentMethod: string;
  paymentDetails: string;
  totalSummary: {
    subtotal: number;
    shipping: number;
    discount: number;
    taxes: number;
    grandTotal: number;
  };
  couponCodeUsed?: string;
  trackingSteps: OrderTrackingStep[];
  returnEligibleCountdownDays: number;
  returnStatus?: "Requested" | "Approved" | "Pickup Scheduled" | "Completed";
  refundAmount?: number;
  ratingSubmitted?: number;
  reviewSubmitted?: { headline: string; body: string; rating: number };
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  profilePhoto: string;
  loyaltyPoints: number;
}

export interface NotificationSettings {
  orderUpdates: { push: boolean; email: boolean; sms: boolean };
  dealAlerts: { push: boolean; email: boolean; sms: boolean };
  priceDrops: { push: boolean; email: boolean; sms: boolean };
  promotional: { push: boolean; email: boolean; sms: boolean };
}

export interface ToastMessage {
  id: string;
  message: string;
  type: "success" | "error" | "info" | "warning";
  duration?: number;
}
