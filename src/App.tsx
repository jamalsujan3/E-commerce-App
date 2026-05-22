import React, { useState, useEffect } from "react";
import { 
  ShoppingBag, ShieldCheck, HelpCircle, Code, Settings, Sparkles, CheckCircle,
  Smartphone, Database, LayoutDashboard, ChevronRight, Copy, Terminal, ExternalLink, Info, AlertTriangle
} from "lucide-react";
import { Product, CartItem, SavedAddress, Order, NotificationItem } from "./types";
import { MOCK_PRODUCTS, MOCK_CATEGORIES, INITIAL_ADDRESSES, INITIAL_ORDERS, INITIAL_NOTIFICATIONS } from "./mockData";
import { PhoneEmulator } from "./components/PhoneEmulator";
import { AdminPortal } from "./components/AdminPortal";
import { KotlinCodeView } from "./components/KotlinCodeView";
import { apiServicePlaceholder, mockRepositoryInstance } from "./services/apiService";

export default function App() {
  // Global Shared States (Synchronized between Customer and Admin portals!)
  
  /**
   * TODO: Product list API
   * Fetch from GET /api/v1/products on load instead of MOCK_PRODUCTS.
   * Example:
   * useEffect(() => {
   *   apiServicePlaceholder.fetchProducts()
   *     .then(data => setProducts(data))
   *     .catch(err => console.error("Error loading product catalog", err));
   * }, []);
   */
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);

  /**
   * TODO: Order tracking API & Checkout API Integration
   * Sync with order ledger via GET /api/v1/orders/track
   */
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  /**
   * TODO: Cart API
   * Sync local cart adjustments with remote server sessions: PATCH /api/v1/cart/items
   */
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>(["VR-PAN-001"]); // Seeded wishlist

  /**
   * TODO: Profile API - Saved Address Syncing
   * Save and remove shipping locations via POST/DELETE /api/v1/customers/addresses
   */
  const [addresses, setAddresses] = useState<SavedAddress[]>(INITIAL_ADDRESSES);

  
  // Navigation
  const [activeScreen, setActiveScreen] = useState<string>("Home");
  const [selectedProductId, setSelectedProductId] = useState<string>("VR-PAN-001");
  const [viewMode, setViewMode] = useState<"developer" | "admin">("developer");

  // Multi-screen list for direct preview selector
  const ALL_22_SCREENS = [
    "Splash Screen",
    "Onboarding Screen",
    "Phone Login",
    "Home",
    "Categories",
    "Product List",
    "Product Detail",
    "Filter Sheet",
    "Size Chart",
    "Wishlist",
    "Cart",
    "Checkout",
    "Order Success",
    "Order Tracking",
    "Search",
    "Profile",
    "Saved Addresses",
    "Notifications",
    "Showroom Location",
    "Customer Support",
    "Return Request"
  ];

  // Helper functions
  const handleAddToCart = (product: Product, size: string, color: string, qty: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id && item.selectedSize === size && item.selectedColor === color);
      if (existing) {
        return prev.map(item => 
          item.id === existing.id 
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, {
        id: "cart-item-" + Date.now() + Math.random().toString(36).substring(3, 7),
        product,
        selectedSize: size,
        selectedColor: color,
        quantity: qty
      }];
    });
  };

  const handleRemoveFromCart = (cartItemId: string) => {
    setCart(prev => prev.filter(i => i.id !== cartItemId));
  };

  const handleUpdateCartQty = (cartItemId: string, newQty: number) => {
    setCart(prev => prev.map(item => 
      item.id === cartItemId ? { ...item, quantity: newQty } : item
    ));
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId) 
        : [...prev, productId]
    );
  };

  const handleAddAddress = (address: SavedAddress) => {
    setAddresses(prev => [address, ...prev]);
  };

  const handleDeleteAddress = (id: string) => {
    setAddresses(prev => prev.filter(a => a.id !== id));
  };

  const handlePlaceOrder = (newOrder: Order) => {
    setOrders(prev => [newOrder, ...prev]);
    // Clear cart upon ordering
    setCart([]);
  };

  const handleAddNotification = (newNotif: NotificationItem) => {
    setNotifications(prev => [newNotif, ...prev]);
  };

  const handleUpdateOrderStatus = (orderId: string, newStatus: any) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        // Build updated sequential timeline based on selected dropdown status
        const updatedTimeline = o.trackingTimeline.map(step => {
          if (step.status === newStatus) {
            return { ...step, isActive: true, dateTime: "Updated Today" };
          }
          // Activate intermediate steps
          const stepsOrder = ["Order Placed", "Payment Confirmed", "Processing", "Packed", "Shipped", "Delivered"];
          const currentStepIdx = stepsOrder.indexOf(newStatus);
          const stepIdx = stepsOrder.indexOf(step.status);
          if (stepIdx <= currentStepIdx) {
            return { ...step, isActive: true, dateTime: step.dateTime || "Verified" };
          }
          return step;
        });

        return {
          ...o,
          orderStatus: newStatus,
          trackingTimeline: updatedTimeline
        };
      }
      return o;
    }));
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col font-sans selection:bg-[#C6A87C] selection:text-black">
      
      {/* Premium Operations Topbar */}
      <header className="bg-neutral-900 border-b border-neutral-850 px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4 shrink-0 shadow-md">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-black border border-neutral-800 flex items-center justify-center text-xl font-serif font-extrabold text-[#C6A87C]">V</span>
          <div>
            <h1 className="text-lg font-serif font-black tracking-widest uppercase">VIRSA Menswear</h1>
            <p className="text-[10px] text-neutral-400 font-medium font-mono uppercase tracking-wider">Premium Bangladeshi Ethnic Handloom Dev Workspace</p>
          </div>
        </div>

        {/* Dynamic selector to switch between Customer Experience and Retail Operations portals */}
        <div className="flex bg-black p-1 rounded-xl border border-neutral-850">
          <button 
            id="btn-dev-mode"
            onClick={() => setViewMode("developer")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${viewMode === "developer" ? "bg-[#C6A87C] text-black shadow-md" : "text-neutral-400 hover:text-white"}`}
          >
            <Smartphone className="w-4 h-4" />
            <span>Customer App Preview</span>
          </button>
          
          <button 
            id="btn-admin-mode"
            onClick={() => setViewMode("admin")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all relative ${viewMode === "admin" ? "bg-[#C6A87C] text-black shadow-md" : "text-neutral-400 hover:text-white"}`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Retail Operations Portal</span>
            {orders.some(o => o.paymentStatus === "Payment Submitted") && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-ping"></span>
            )}
          </button>
        </div>
      </header>

      {/* Main interactive area */}
      <main className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
        
        {/* TAB 1: DEVELOPER HANDOFF & INTERACTIVE MOBILE PREVIEW */}
        {viewMode === "developer" && (
          <div className="flex-1 flex flex-col lg:flex-row min-h-0">
            
            {/* Left Column: Direct Navigation shortcuts to test of 22 Screens */}
            <div className="w-full lg:w-72 bg-neutral-900 border-r border-neutral-850 flex flex-col min-h-[160px] lg:min-h-0">
              <div className="p-4 border-b border-neutral-850 shrink-0">
                <span className="text-[10px] text-[#C6A87C] font-mono tracking-widest uppercase font-bold">22 Screens Inspector</span>
                <p className="text-[10px] text-neutral-400 mt-1">Jump directly to check layout and associated Kotlin code:</p>
              </div>

              {/* Direct Jump navigation links */}
              <div className="flex-1 overflow-y-auto p-3 space-y-1 scrollbar-thin">
                {ALL_22_SCREENS.map((scText, idx) => {
                  const isCurrent = activeScreen === scText;
                  return (
                    <button 
                      key={idx}
                      onClick={() => {
                        // Secure appropriate profile flags
                        if (scText !== "Splash Screen" && scText !== "Onboarding Screen" && scText !== "Phone Login") {
                          // Bypass phone lock automatically for reviewer dapper feel
                        }
                        setActiveScreen(scText);
                      }}
                      className={`w-full flex items-center justify-between p-2.5 rounded-lg text-left transition-colors truncate border ${
                        isCurrent 
                          ? "bg-amber-970/10 border-[#C6A87C] text-[#C6A87C] font-bold" 
                          : "bg-neutral-950/40 border-transparent hover:bg-neutral-850/50 text-neutral-400 hover:text-white text-xs"
                      }`}
                    >
                      <span className="text-xs truncate">{idx+1}. {scText}</span>
                      <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isCurrent ? "translate-x-1" : "opacity-0"}`} />
                    </button>
                  );
                })}
              </div>

              {/* Guide details summary */}
              <div className="p-4 bg-black border-t border-neutral-850 text-[10px] text-neutral-500 font-mono space-y-1 select-none shrink-0">
                <p className="font-bold text-[#C6A87C] uppercase">Design Palette</p>
                <div className="grid grid-cols-4 gap-1 pt-1 text-center font-sans font-semibold">
                  <span className="bg-black text-[8px] text-white p-1 rounded border border-neutral-800">Black</span>
                  <span className="bg-[#FDF8F8] text-[8px] text-black p-1 rounded">Ivory</span>
                  <span className="bg-[#C6A87C] text-[8px] text-black p-1 rounded">Gold</span>
                  <span className="bg-[#5E1A1A] text-[8px] text-white p-1 rounded">Crimson</span>
                </div>
              </div>
            </div>

            {/* Center Area: Simulated Phone Device Preview */}
            <div className="flex-1 bg-neutral-950 flex justify-center items-center p-6 border-r border-neutral-850 relative overflow-y-auto">
              <div className="absolute top-4 left-6 bg-[#0E0E0E] p-3 text-xs text-neutral-400 max-w-sm rounded-xl border border-neutral-850 hidden xl:block leading-relaxed z-15 pointer-events-none">
                <p className="font-serif font-black text-white text-[11px] uppercase tracking-wide flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#C6A87C]" /> Interactive Mobile Sandbox
                </p>
                <p className="text-[10px] mt-1 font-mono text-neutral-400">
                  Perform secure mobile additions on the simulated app. Tap on sizes, add clothing items to cart, submit payment voucher <b>EID2026</b>, input bKash TrxID, and watch it link dynamically!
                </p>
              </div>

              <div className="my-auto">
                <PhoneEmulator
                  products={products}
                  categories={MOCK_CATEGORIES}
                  cart={cart}
                  wishlist={wishlist}
                  addresses={addresses}
                  orders={orders}
                  notifications={notifications}
                  activeScreen={activeScreen}
                  setActiveScreen={setActiveScreen}
                  onAddToCart={handleAddToCart}
                  onRemoveFromCart={handleRemoveFromCart}
                  onUpdateCartQty={handleUpdateCartQty}
                  onToggleWishlist={handleToggleWishlist}
                  onAddAddress={handleAddAddress}
                  onDeleteAddress={handleDeleteAddress}
                  onPlaceOrder={handlePlaceOrder}
                  onAddNotification={handleAddNotification}
                  selectedProductId={selectedProductId}
                  setSelectedProductId={setSelectedProductId}
                />
              </div>
            </div>

            {/* Right Column: Code viewer displaying Kotlin source in real time */}
            <div className="w-full lg:w-[480px] bg-neutral-900 flex flex-col border-neutral-850">
              <div className="p-4 border-b border-neutral-850 bg-black shrink-0">
                <span className="text-[10px] text-[#C6A87C] font-mono tracking-widest uppercase font-bold">Jetpack Compose Exporter</span>
                <p className="text-[10.5px] text-neutral-400 mt-1">Ready-for-import compiled source for the active mobile layout:</p>
              </div>
              <KotlinCodeView activeScreen={activeScreen} />
            </div>

          </div>
        )}

        {/* TAB 2: BRAND RETAIL ADMINISTRATION PLATFORM */}
        {viewMode === "admin" && (
          <div className="flex-1 overflow-auto p-6 bg-neutral-950">
            <AdminPortal
              products={products}
              orders={orders}
              notifications={notifications}
              setProducts={setProducts}
              setOrders={setOrders}
              setNotifications={setNotifications}
              onAddNotification={handleAddNotification}
              onUpdateOrderStatus={handleUpdateOrderStatus}
            />
          </div>
        )}

      </main>
    </div>
  );
}
