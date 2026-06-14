<div align="center">
  <img src="./assets/shopsmart_logo.png" width="120" alt="ShopSmart Logo" />
  <h1>🎧 ShopSmart E-Commerce Platform</h1>
</div>

ShopSmart is a premium, high-end B2C e-commerce application built for shopping high-fidelity headphones, smart wearables, and gear accessories. It features a modern, responsive layout, dark-mode support, simulated logistics order tracking, secure payment vaults, and a local offline AI assistant powered by Gemini.

---

## ✨ Features

### 🛍️ Premium E-Commerce Loop
* **Interactive Catalog & Details Page**: Fully featured product pages showing ratings, multi-image carousels, custom variant selectors (colors, configurations), specifications, and default warranty certificates.
* **Smart Shopping Cart Drawer**: Add, update quantities, remove items, or configure bulk discounts on the fly.
* **Secure Checkout Flow**: Luhn-validated credit card forms, delivery postcode validation, and automated tax/shipping calculations.

### 👤 Customer Profile Dashboard
* **General Profile Info**: View user credentials and an interactive reward tokens ledger showing your coin balances.
* **Address Management**: Save delivery locations categorized into Home or Office drops, featuring distinct status icons and actions.
* **Secure Card & Wallet Vault**: Render vaulted credit cards as metallic gradient-styled digital cards. Save verified UPI handles under bank-grade security badges.
* **Claimed Coupons Shelf**: Collect limited promo codes (like `SAVE25`) or manually add custom vouchers to claim discounts.
* **Orders & Shipment Tracking**: View order histories, print invoice receipts, schedule home returns, and trace delivery trucks live with real-time maps.

### 🤖 Gemini-Powered ShopSmart AI Assistant
* Connects seamlessly with the Gemini API to guide users on custom shipping policies, product recommendations, and active coupons.

---

## 🛠️ Technology Stack

* **Frontend**: React (v19) + TypeScript + Vite
* **Styling**: Tailwind CSS (v4)
* **Backend**: Node.js Express server (`tsx`)
* **AI integration**: `@google/genai` (SDK for Gemini API)
* **Icons**: `lucide-react`
* **Animations**: `motion` (Framer Motion)

---

## 🚀 Getting Started

### Prerequisites
* **Node.js** (v18+ recommended)
* **npm**

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Keys
Create a `.env` or `.env.local` file in the root directory and add your Gemini API Key:
```env
PORT=3001
GEMINI_API_KEY=your_gemini_api_key_here
```

### 3. Start the Development Server
```bash
npm run dev
```

Open your browser and navigate to:
**[http://localhost:3001](http://localhost:3001)**

---

## 📂 Project Structure
```
├── assets/                  # Public assets, brand logo concepts
├── src/
│   ├── components/          # Reusable UI components (Navbar, ChatWidget, etc.)
│   ├── pages/               # Page components (Cart, Checkout, UserAccount, Tracker, etc.)
│   ├── types.ts             # TypeScript type definitions
│   ├── data.ts              # Catalog mock products and address profiles
│   ├── App.tsx              # Application layout router
│   └── main.tsx             # Entry point
├── server.ts                # Express backend & Vite integration server
├── vite.config.ts           # Vite plugin configurations
└── package.json             # Scripts & dependency definitions
```
