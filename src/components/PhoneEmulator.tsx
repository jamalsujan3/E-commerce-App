import React, { useState } from "react";
import { 
  Menu, Search, ShoppingBag, Heart, User, ChevronRight, ArrowLeft, Plus, 
  MapPin, CheckCircle, Clock, Trash2, Send, ChevronDown, Check, Phone, 
  HelpCircle, MessageSquare, RefreshCw, Eye, EyeOff, ShieldCheck, Moon, Sun, Bell, AlertTriangle
} from "lucide-react";
import { Product, CartItem, SavedAddress, Order, NotificationItem, SupportTicket, ReturnRequest } from "../types";
import { MOCK_PRODUCTS, MOCK_CATEGORIES, INITIAL_ADDRESSES, INITIAL_NOTIFICATIONS } from "../mockData";

interface PhoneEmulatorProps {
  products: Product[];
  categories: any[];
  cart: CartItem[];
  wishlist: string[]; // product IDs
  addresses: SavedAddress[];
  orders: Order[];
  notifications: NotificationItem[];
  activeScreen: string;
  setActiveScreen: (screen: string) => void;
  onAddToCart: (product: Product, size: string, color: string, qty: number) => void;
  onRemoveFromCart: (cartItemId: string) => void;
  onUpdateCartQty: (cartItemId: string, newQty: number) => void;
  onToggleWishlist: (productId: string) => void;
  onAddAddress: (address: SavedAddress) => void;
  onDeleteAddress: (id: string) => void;
  onPlaceOrder: (order: Order) => void;
  onAddNotification: (notification: NotificationItem) => void;
  selectedProductId: string;
  setSelectedProductId: (id: string) => void;
}

// Reusable Premium Ornaments & Embroidery Patterns representing Bangladeshi "Karukaj" (handcraft stitches)
const ZariDivider: React.FC = () => (
  <div className="flex items-center justify-center gap-2 py-4 text-[#C6A87C] opacity-75 w-full select-none">
    <span className="text-[8px]">✹</span>
    <span className="text-[12px]">❖</span>
    <span className="w-14 h-[1px] bg-gradient-to-r from-transparent via-[#C6A87C] to-transparent"></span>
    <span className="text-[14px]">⚜</span>
    <span className="w-14 h-[1px] bg-gradient-to-r from-transparent via-[#C6A87C] to-transparent"></span>
    <span className="text-[12px]">❖</span>
    <span className="text-[8px]">✹</span>
  </div>
);

const ZariEmbroideryBg: React.FC = () => (
  <div className="opacity-10 pointer-events-none absolute inset-0 mix-blend-color-dodge overflow-hidden">
    <svg className="w-full h-full text-[#C6A87C]" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 100 100">
      <defs>
        <pattern id="zari-stitch" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 12 0 L 24 12 L 12 24 L 0 12 Z" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1.5 1.5" />
          <path d="M 12 4 L 12 20 M 4 12 L 20 12" stroke="currentColor" strokeWidth="0.4" strokeDasharray="0.5 1.5" />
          <circle cx="12" cy="12" r="2" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#zari-stitch)" />
    </svg>
  </div>
);

const LuxuryBadge: React.FC<{ text: string }> = ({ text }) => (
  <span className="bg-[#4a0a0a] text-[#C6A87C] border border-[#C6A87C]/30 text-[8px] font-extrabold tracking-widest uppercase px-2.5 py-0.5 rounded-sm shadow-xs">
    {text}
  </span>
);

export const PhoneEmulator: React.FC<PhoneEmulatorProps> = ({
  products,
  categories,
  cart,
  wishlist,
  addresses,
  orders,
  notifications,
  activeScreen,
  setActiveScreen,
  onAddToCart,
  onRemoveFromCart,
  onUpdateCartQty,
  onToggleWishlist,
  onAddAddress,
  onDeleteAddress,
  onPlaceOrder,
  onAddNotification,
  selectedProductId,
  setSelectedProductId
}) => {
  // Mobile app navigation state & sub states
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [authenticated, setAuthenticated] = useState(true);
  const [currentOnboardingPage, setCurrentOnboardingPage] = useState(0);
  
  // Detail page states
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);
  const [descExpanded, setDescExpanded] = useState(true);
  const [careExpanded, setCareExpanded] = useState(false);
  const [deliveryExpanded, setDeliveryExpanded] = useState(false);
  const [returnExpanded, setReturnExpanded] = useState(false);
  
  // Search state
  const [searchQuery, setSearchQuery] = useState("");
  const [filterBadge, setFilterBadge] = useState<string | null>(null);

  // Cart Coupon
  const [couponCode, setCouponCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState("");

  // Checkout State
  const [checkoutStep, setCheckoutStep] = useState<"address" | "delivery" | "payment" | "review">("address");
  const [selectedAddressId, setSelectedAddressId] = useState<string>(addresses[0]?.id || "");
  const [deliveryMethod, setDeliveryMethod] = useState<"Home Delivery" | "Showroom Pickup">("Home Delivery");
  const [paymentMethod, setPaymentMethod] = useState<string>("bKash");
  
  // Manual Mobile Payment Flow States
  const [manualTxId, setManualTxId] = useState("");
  const [manualProofSimulated, setManualProofSimulated] = useState(false);

  // Success State details cached
  const [latestOrderId, setLatestOrderId] = useState("#VIRSA12345");

  // New Address Form State
  const [newFullAddress, setNewFullAddress] = useState("");
  const [newFullName, setNewFullName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newDistrict, setNewDistrict] = useState("Dhaka");
  const [newArea, setNewArea] = useState("");
  const [newNote, setNewNote] = useState("");

  // Support Screen Form State
  const [supportName, setSupportName] = useState("");
  const [supportPhone, setSupportPhone] = useState("");
  const [supportOrderId, setSupportOrderId] = useState("");
  const [supportIssueType, setSupportIssueType] = useState("Bespoke Sizing Help");
  const [supportMsg, setSupportMsg] = useState("");
  const [supportSuccess, setSupportSuccess] = useState(false);

  // Return Screen state
  const [retOrderId, setRetOrderId] = useState("VIRSA12345");
  const [retType, setRetType] = useState<"return" | "exchange">("return");
  const [retExchangeSize, setRetExchangeSize] = useState("M");
  const [retReason, setRetReason] = useState("");
  const [retDetails, setRetDetails] = useState("");
  const [retMockUploaded, setRetMockUploaded] = useState(false);
  const [retSuccess, setRetSuccess] = useState(false);

  // Show alert message (simulated toast)
  const [alertMsg, setAlertMsg] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setAlertMsg(msg);
    setTimeout(() => {
      setAlertMsg(null);
    }, 3000);
  };

  // Nav history stack (simple backtrack support for realistic mobile feel)
  const [historyStack, setHistoryStack] = useState<string[]>([]);
  const navigateTo = (screen: string) => {
    setHistoryStack(prev => [...prev, activeScreen]);
    setActiveScreen(screen);
  };

  const navigateBack = () => {
    if (historyStack.length > 0) {
      const prev = historyStack[historyStack.length - 1];
      setHistoryStack(prev => prev.slice(0, -1));
      setActiveScreen(prev);
    } else {
      setActiveScreen("Home");
    }
  };

  // Handlers for interactive actions
  const selectProduct = (p: Product) => {
    setSelectedProductId(p.id);
    setSelectedSize("");
    setSelectedColor(p.colors[0] || "");
    setQuantity(1);
    navigateTo("Product Detail");
  };

  const handleAddToCartValidation = (product: Product) => {
    if (!selectedSize) {
      triggerToast("Please select a size");
      return;
    }
    const targetSizeStock = product.sizes.find(s => s.size === selectedSize);
    if (!targetSizeStock || targetSizeStock.stock === 0) {
      triggerToast("Error: Selected size is out of stock!");
      return;
    }
    if (quantity > targetSizeStock.stock) {
      triggerToast(`Error: Quantity cannot exceed available stock (${targetSizeStock.stock})!`);
      return;
    }

    onAddToCart(product, selectedSize, selectedColor, quantity);
    triggerToast(`Added ${quantity}x [Size ${selectedSize}] to bag successfully!`);
    navigateTo("Cart");
  };

  const applyVoucher = () => {
    setCouponError("");
    setCouponSuccess("");
    if (couponCode.toUpperCase() === "EID2026") {
      setAppliedDiscount(500);
      setCouponSuccess("Voucher EID2026 applied! Discount of ৳500 added.");
    } else if (couponCode.toUpperCase() === "VIRSA10") {
      setAppliedDiscount(200);
      setCouponSuccess("Voucher VIRSA10 applied! Discount of ৳200 added.");
    } else {
      setCouponError("Invalid voucher code. Try 'EID2026' or 'VIRSA10'.");
    }
  };

  const handleSaveAddr = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFullName || !newFullName.trim()) {
      triggerToast("Error: Full Name is required!");
      return;
    }
    if (!newPhone || !newPhone.trim()) {
      triggerToast("Error: Phone Number is required!");
      return;
    }
    if (!newDistrict || !newDistrict.trim()) {
      triggerToast("Error: District is required!");
      return;
    }
    if (!newArea || !newArea.trim()) {
      triggerToast("Error: Area is required!");
      return;
    }
    if (!newFullAddress || !newFullAddress.trim()) {
      triggerToast("Error: Full Address is required!");
      return;
    }
    const newAddr: SavedAddress = {
      id: "addr-" + Date.now(),
      fullName: newFullName,
      phone: newPhone,
      district: newDistrict,
      area: newArea,
      fullAddress: newFullAddress,
      deliveryNote: newNote,
      isDefault: addresses.length === 0
    };
    onAddAddress(newAddr);
    triggerToast("Address Saved Successfully!");
    
    // reset form
    setNewFullName("");
    setNewPhone("");
    setNewFullAddress("");
    setNewArea("");
    setNewNote("");
    
    navigateBack();
  };

  const handlePlaceOrderSubmit = () => {
    // 1. Check address selection
    const selectedAddr = addresses.find(a => a.id === selectedAddressId) || addresses[0];
    if (!selectedAddr) {
      triggerToast("Error: Please select/add delivery address!");
      return;
    }

    // 2. Validate individual address fields as required by the checkout validation checklist
    if (!selectedAddr.fullName || !selectedAddr.fullName.trim()) {
      triggerToast("Error: Full Name is required!");
      return;
    }
    if (!selectedAddr.phone || !selectedAddr.phone.trim()) {
      triggerToast("Error: Phone Number is required!");
      return;
    }
    if (!selectedAddr.district || !selectedAddr.district.trim()) {
      triggerToast("Error: District is required!");
      return;
    }
    if (!selectedAddr.area || !selectedAddr.area.trim()) {
      triggerToast("Error: Area is required!");
      return;
    }
    if (!selectedAddr.fullAddress || !selectedAddr.fullAddress.trim()) {
      triggerToast("Error: Full Address is required!");
      return;
    }

    // 3. Validate delivery method and payment method are selected
    if (!deliveryMethod) {
      triggerToast("Error: Delivery Method is required!");
      return;
    }
    if (!paymentMethod) {
      triggerToast("Error: Payment Method is required!");
      return;
    }

    // 4. Validate manual transaction ID for bKash, Nagad, Rocket mobile wallet payment methods
    const isManualPay = ["bKash", "Nagad", "Rocket"].includes(paymentMethod);
    if (isManualPay && (!manualTxId || !manualTxId.trim())) {
      triggerToast("Error: Please enter the transaction ID!");
      return;
    }

    const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    const shipping = deliveryMethod === "Home Delivery" ? 80 : 0;
    const totalPayable = subtotal - appliedDiscount + shipping;
    
    // Generate order ID like #VIRSA12345
    const uniqueId = "#VIRSA" + Math.floor(10000 + Math.random() * 90000);
    
    const paymentStatusVal = isManualPay ? "Payment Submitted" : "Paid";

    const newOrder: Order = {
      id: uniqueId,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) + " at " + new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      customerName: selectedAddr.fullName,
      customerPhone: selectedAddr.phone,
      customerEmail: "patron@virsa.com",
      shippingAddress: `${selectedAddr.fullAddress}, ${selectedAddr.area}, ${selectedAddr.district}`,
      items: cart.map(item => ({
        productName: item.product.name,
        productImage: item.product.image,
        size: item.selectedSize,
        color: item.selectedColor,
        quantity: item.quantity,
        price: item.product.price
      })),
      subtotal,
      discount: appliedDiscount,
      deliveryCharge: shipping,
      total: totalPayable,
      deliveryMethod,
      paymentMethod,
      transactionId: isManualPay ? manualTxId : undefined,
      paymentStatus: paymentStatusVal,
      orderStatus: "Order Placed",
      trackingTimeline: [
        { status: "Order Placed", title: "Order successfully submitted", dateTime: "Just Now", isActive: true },
        { status: "Payment Confirmed", title: isManualPay ? "Awaiting admin audit for manual mobile ledger" : "Card verified successfully", isActive: !isManualPay },
        { status: "Processing", title: "Preparing item dimensions & karukaj details", isActive: false },
        { status: "Packed", title: "Boxed meticulously in premium protective packaging", isActive: false },
        { status: "Shipped", title: "Dispatched towards Dhaka delivery hub", isActive: false },
        { status: "Delivered", title: "Completed client handoff", isActive: false }
      ],
      couponUsed: couponCode || undefined
    };

    /**
     * TODO: Checkout API
     * Submit completed purchase payload to POST /api/v1/orders/checkout-validate
     * and POST /api/v1/orders to register with server databases.
     * 
     * Example:
     * apiServicePlaceholder.validateCheckout(newOrder)
     *   .then(res => {
     *     if (res.valid) {
     *       mockRepositoryInstance.placeOrder(new OrderModel(newOrder));
     *     }
     *   });
     */

    /**
     * TODO: Payment submit API
     * For manual Mobile Banking options (bKash/Nagad/Rocket), transmit TxID and base64 slips
     * to POST /api/v1/payments/submit.
     * 
     * Example:
     * if (isManualPay) {
     *   apiServicePlaceholder.submitPaymentProof({
     *     orderId: uniqueId,
     *     paymentMethod,
     *     txId: manualTxId
     *   });
     * }
     */
    onPlaceOrder(newOrder);
    setLatestOrderId(uniqueId);
    
    // Notify
    onAddNotification({
      id: "notif-dynamic-" + Date.now(),
      title: "Order Placed Successfully",
      body: `Your premium order ${uniqueId} is in queue. Payment status is: ${paymentStatusVal}`,
      timeAgo: "JUST NOW",
      isUnread: true,
      type: "order"
    });

    triggerToast("Order Placed Successfully! Custom tracking active.");
    navigateTo("Order Success");
  };

  const handleSupportInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportName || !supportPhone || !supportMsg) {
      triggerToast("Please fill all required form fields *");
      return;
    }
    /**
     * TODO: Support ticket API
     * Submit client CRM issue ticket via POST /api/v1/support/tickets
     * 
     * Example:
     * apiServicePlaceholder.submitSupportAgentTicket({
     *   name: supportName,
     *   phone: supportPhone,
     *   orderId: supportOrderId || undefined,
     *   issueType: supportIssueType,
     *   message: supportMsg
     * }).then(res => {
     *   triggerToast(`Support ticket ${res.ticketId} created!`);
     * });
     */
    setSupportSuccess(true);
    triggerToast("Concierge Support Ticket Submitted Successfully!");
  };

  const handleReturnRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!retReason || !retDetails) {
      triggerToast("Please provide return/exchange reason & description.");
      return;
    }
    setRetSuccess(true);
    triggerToast("Return / Exchange request submitted for review.");
  };

  // Get active product details
  const activeProduct = products.find(p => p.id === selectedProductId) || products[0];

  return (
    <div className="relative mx-auto w-[390px] h-[820px] bg-neutral-900 rounded-[50px] shadow-2xl border-[12px] border-neutral-850 overflow-hidden flex flex-col scale-95 lg:scale-100 transition-all">
      {/* Speaker and Camera simulated hardware notches */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-neutral-900 rounded-b-2xl z-50 flex justify-center items-center">
        <div className="w-12 h-1 bg-neutral-800 rounded-full mb-1"></div>
        <div className="w-2.5 h-2.5 bg-neutral-800 rounded-full ml-3 mb-1"></div>
      </div>

      {/* Interactive alert toast inside phone spacer */}
      {alertMsg && (
        <div className="absolute top-12 left-4 right-4 bg-amber-900/95 border border-amber-600 border-opacity-70 text-amber-100 px-4 py-3 rounded-xl shadow-xl z-50 text-xs font-medium flex items-center gap-1.5 animate-bounce">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{alertMsg}</span>
        </div>
      )}

      {/* Screen container */}
      <div className="flex-1 flex flex-col bg-[#FDF8F8] text-neutral-900 relative pt-7 overflow-y-auto overflow-x-hidden select-none font-sans">
        
        {/* Device Status Bar - Sleek Deep Black with Golden accents */}
        <div className="px-6 py-2.5 flex justify-between items-center text-[10px] font-semibold text-neutral-400 sticky top-0 bg-neutral-950 z-50 border-b border-neutral-900/45 shadow-sm font-mono tracking-wider shrink-0">
          <span className="text-neutral-300">14:03 UTC</span>
          <div className="flex items-center gap-1.5">
            <span className="battery-level text-neutral-350 font-bold">96%</span>
            <div className="w-5 h-2.5 bg-neutral-900 rounded-xs p-[1px] border border-neutral-800 flex items-center shrink-0">
              <div className="w-[85%] h-full bg-[#C6A87C] rounded-2xs"></div>
            </div>
            <span className="text-[#C6A87C] text-[9px] font-bold self-center">VIRSA LTE</span>
          </div>
        </div>

        {/* Dynamic Mobile Views Router */}
        <div className="flex-1 flex flex-col pb-16">
          
          {/* 1. Splash Screen */}
          {activeScreen === "Splash Screen" && (
            <div className="flex-1 bg-neutral-950 flex flex-col justify-center items-center p-6 text-center animate-fadeIn relative overflow-hidden">
              <ZariEmbroideryBg />
              
              <div className="mb-6 z-10">
                <div className="flex items-center justify-center gap-2 mb-3.5 text-[#C6A87C] opacity-80">
                  <span className="text-[10px]">❖</span>
                  <span className="w-8 h-[1px] bg-[#C6A87C]"></span>
                  <span className="text-[12px]">⚜</span>
                  <span className="w-8 h-[1px] bg-[#C6A87C]"></span>
                  <span className="text-[10px]">❖</span>
                </div>
                <h1 className="text-4xl font-serif text-[#FDF8F8] font-bold tracking-[0.25em] leading-none">VIRSA</h1>
                <p className="text-[10.5px] text-[#C6A87C] tracking-[0.3em] uppercase mt-2 font-sans font-semibold">Menswear Heritage</p>
                <div className="flex items-center justify-center gap-2 mt-3.5 text-[#C6A87C] opacity-80">
                  <span className="text-[10px]">❖</span>
                  <span className="w-8 h-[1px] bg-[#C6A87C]"></span>
                  <span className="text-[12px]">⚜</span>
                  <span className="w-8 h-[1px] bg-[#C6A87C]"></span>
                  <span className="text-[10px]">❖</span>
                </div>
              </div>

              <p className="text-neutral-400 text-[11px] font-serif italic max-w-xs mt-4 z-10 leading-relaxed px-5">
                “Tradition is not the worship of ashes, but the preservation of fire.”
              </p>
              
              <ZariDivider />

              <div className="mt-12 flex flex-col gap-3 w-full z-10 px-4">
                <button 
                  onClick={() => {
                    setAuthenticated(true);
                    navigateTo("Home");
                  }}
                  className="w-full bg-[#C6A87C] text-neutral-950 font-bold text-xs tracking-[0.16em] uppercase py-3.5 rounded-lg hover:bg-[#FAF5F2] hover:text-[#C6A87C] hover:border-[#C6A87C] border border-[#BFA780] transition-all duration-300 shadow-md"
                >
                  Enter App
                </button>
              </div>
            </div>
          )}

          {/* 2. Onboarding Screen - Luxury Fashion Showcase */}
          {activeScreen === "Onboarding Screen" && (
            <div className="flex-1 bg-[#FAF5F2] flex flex-col justify-between p-6 animate-fadeIn relative overflow-hidden">
              <div className="absolute inset-0 opacity-5 pointer-events-none">
                <ZariEmbroideryBg />
              </div>
              
              <div className="flex justify-between items-center text-xs z-10">
                <span className="font-serif tracking-[0.25em] text-[#C6A87C] font-extrabold uppercase">⚜ 0{currentOnboardingPage+1} / 03</span>
                <button 
                  onClick={() => {
                    setAuthenticated(true);
                    navigateTo("Home");
                  }} 
                  className="text-neutral-500 font-extrabold tracking-widest uppercase hover:text-[#4A0E0D] transition-colors"
                >
                  Skip
                </button>
              </div>

              <div className="my-auto flex flex-col items-center z-10 w-full">
                {/* Deluxe Maroon and Gold framing of lookbook images */}
                <div className="w-full aspect-[3/4] bg-neutral-900 rounded-xl overflow-hidden mb-6 shadow-xl border-2 border-[#4A0E0D] p-1 bg-gradient-to-b from-[#4A0E0D] to-[#250303] relative">
                  <div className="w-full h-full rounded-lg overflow-hidden relative">
                    <img 
                      src={
                        currentOnboardingPage === 0 
                          ? "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=350&auto=format&fit=crop"
                          : currentOnboardingPage === 1 
                          ? "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?q=80&w=350&auto=format&fit=crop"
                          : "https://lh3.googleusercontent.com/aida-public/AB6AXuAsC5w6KgsQxde2F_Kvh11rs9pgAHZAcbcP2Iy8ljJ_pG-Qub-NAEhXF4EFOgouhtnmCElryBjYKTqxH67miC2TYkJAoY0mXDcNsNOqii8BIsb_O2m4h8i8z3dRef39QIbM-zEDiLsq72_g7ucxDUQmlqeQNTRBDUkvn3sKR6nIw8zTqxa_vnXS8j9nyvKmhBhsIUDIyeMLZl507vp-ZN2G1pnt77jqLqDzoNHhLlGkHZmQo4j66Yldxw7PYg1A3AQNvcVnyc1nBY0"
                      }
                      alt="VIRSA Heritage Look"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-103"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-transparent to-transparent"></div>
                    
                    {/* Embedded Golden Embroidery Inner Line */}
                    <div className="absolute inset-2 border border-[#C6A87C]/20 pointer-events-none rounded"></div>

                    <div className="absolute bottom-5 left-4 right-4 text-left">
                      <span className="text-[9px] text-[#C6A87C] font-extrabold tracking-[0.25em] uppercase block">VIRSA Atelier</span>
                      <p className="text-[#FAF5F2] text-base font-serif font-black uppercase mt-0.5 leading-tight tracking-wide">
                        {currentOnboardingPage === 0 ? "Premium Eid Collection" : currentOnboardingPage === 1 ? "Handloom Koti & Shadi Couture" : "Flagship Showroom Fitting"}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-center text-xs text-neutral-600 max-w-xs leading-relaxed font-sans font-medium px-2">
                  {currentOnboardingPage === 0 
                    ? "Indulge in royal silk-embroidered Panjabis intricately finished with antique gold zari karukaj. Traditional Bangladeshi luxury reimagined."
                    : currentOnboardingPage === 1 
                    ? "Explore custom, high-density brocade waistcoats and bespoke groom sherwanis tailored meticulously in modern heritage designs."
                    : "Experience premium tactile craftsmanship. Coordinate size chart measuring with our stylists, or navigate directly to our Mirpur-10 flagship boutique."
                  }
                </p>
              </div>

              <div className="flex flex-col gap-4 z-10">
                {/* Horizontal Pager Dots indicator */}
                <div className="flex justify-center gap-2">
                  {[0, 1, 2].map((i) => (
                    <button 
                      key={i} 
                      onClick={() => setCurrentOnboardingPage(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${currentOnboardingPage === i ? "w-6 bg-[#4A0E0D]" : "w-1.5 bg-neutral-300"}`}
                    ></button>
                  ))}
                </div>

                <button 
                  onClick={() => {
                    if (currentOnboardingPage < 2) {
                      setCurrentOnboardingPage(currentOnboardingPage + 1);
                    } else {
                      setAuthenticated(true);
                      navigateTo("Home");
                    }
                  }}
                  className="w-full bg-[#C6A87C] text-neutral-950 text-xs tracking-[0.16em] uppercase font-bold py-3.5 rounded-lg border border-[#BFA780] shadow-md hover:bg-neutral-950 hover:text-[#C6A87C] hover:border-neutral-950 transition-all duration-300"
                >
                  {currentOnboardingPage === 2 ? "GET STARTED" : "CONTINUE"}
                </button>
              </div>
           {/* 3. Phone Login / OTP Screen */}
            </div>
          )}

          {/* 3. Phone Login / OTP Screen */}
          {activeScreen === "Phone Login" && (
            <div className="flex-1 bg-[#FAF5F2] flex flex-col justify-between animate-fadeIn relative">
              <div className="px-5 py-3.5 flex justify-between items-center bg-neutral-950 border-b border-[#C6A87C]/20 shadow-md shrink-0">
                <button onClick={navigateBack} className="text-[#C6A87C] hover:text-white p-1 -ml-1 transition-colors">
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <h2 className="text-xs font-serif text-white font-extrabold uppercase tracking-widest leading-none">SECURE PASSWAY</h2>
                <div className="w-5"></div>
              </div>

              <div className="my-auto px-6 py-8">
                <div className="flex justify-center mb-1 text-[#C6A87C] opacity-75">
                  <span className="text-sm font-serif">❖ ⚜ ❖</span>
                </div>
                
                <h2 className="text-xl font-serif text-neutral-950 font-black uppercase text-center tracking-wider mb-2">
                  {!otpSent ? "REGISTER PHONE" : "ENTER OTP CODE"}
                </h2>
                <p className="text-xs text-neutral-500 text-center leading-relaxed mb-8">
                  {!otpSent 
                    ? "Provide your Bangladeshi mobile number below to access your premium membership and saved bridal/Eid appointments."
                    : `We transmitted a secure 6-digit one-time passcode to +880 ${phoneNumber}.`
                  }
                </p>

                {!otpSent ? (
                  <div className="space-y-3 bg-white p-4 rounded-xl border border-[#C6A87C]/15 shadow-sm">
                    <label className="block text-[9px] font-bold tracking-widest text-[#C6A87C] uppercase font-sans">Mobile Identity *</label>
                    <div className="flex border-b border-neutral-300 focus-within:border-[#C6A87C] pb-2 transition-colors">
                      <span className="text-neutral-800 font-extrabold mr-2 text-sm font-mono">+880</span>
                      <input 
                        type="tel" 
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").substring(0, 10))}
                        className="bg-transparent text-sm w-full outline-none font-bold tracking-wider placeholder:text-neutral-300 font-mono text-neutral-900"
                        placeholder="1XXXXXXXXX (e.g. 1712345678)"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3 bg-white p-4 rounded-xl border border-[#C6A87C]/15 shadow-sm">
                    <label className="block text-[9px] font-bold tracking-widest text-[#C6A87C] uppercase font-sans font-extrabold">6-Digit Access Code *</label>
                    <div className="flex justify-between items-center gap-2 border-b border-neutral-300 focus-within:border-[#C6A87C] pb-2">
                      <input 
                        type="text" 
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, "").substring(0, 6))}
                        className="bg-transparent text-base text-center w-full outline-none font-black tracking-[1em] placeholder:text-neutral-300 font-mono text-neutral-900"
                        placeholder="••••••"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="p-6">
                <button 
                  onClick={() => {
                    if (!otpSent) {
                      if (phoneNumber.length < 10) {
                        triggerToast("Error: Please provide a valid 10-digit mobile number!");
                        return;
                      }
                      /**
                       * TODO: Login OTP API - Request OTP transmission
                       * POST /api/v1/auth/send-otp
                       * 
                       * mockRepositoryInstance.sendLoginOtp("+880" + phoneNumber)
                       *   .then(res => {
                       *     if(res.success) { setOtpSent(true); }
                       *   });
                       */
                      setOtpSent(true);
                      triggerToast("Secure verification SMS sent to your screen: '123456'");
                    } else {
                      /**
                       * TODO: Login OTP API - Confirm and verify the OTP input
                       * POST /api/v1/auth/verify-otp
                       * 
                       * mockRepositoryInstance.verifyLoginOtp("+880" + phoneNumber, otpCode)
                       *   .then(res => {
                       *     if(res.success) {
                       *       setAuthenticated(true);
                       *       navigateTo("Home");
                       *     }
                       *   });
                       */
                      if (otpCode !== "123456" && otpCode.length > 0) {
                        triggerToast("Error: Incorrect OTP! Hint: Use 123456");
                        return;
                      }
                      setAuthenticated(true);
                      triggerToast("Welcome to VIRSA Club! Premium credentials validated.");
                      navigateTo("Home");
                    }
                  }}
                  className="w-full bg-[#C6A87C] text-neutral-950 text-xs tracking-[0.16em] uppercase font-bold py-3.5 rounded-lg border border-[#BFA780] shadow-md hover:bg-neutral-950 hover:text-[#C6A87C] hover:border-neutral-950 transition-all duration-300"
                >
                  {!otpSent ? "SEND ACCESS VOW" : "CONFIRM & EXPLORE"}
                </button>
              </div>
            </div>
          )}

          {/* 4. Home Screen - Restructured Luxury Fashion Experience */}
          {activeScreen === "Home" && (
            <div className="animate-fadeIn font-sans bg-[#FAF5F2]">
              
              {/* Home Header - Premium Deeper Black */}
              <div className="px-5 py-3.5 flex justify-between items-center border-b border-[#C6A87C]/20 bg-neutral-950 shadow-md">
                <button onClick={() => navigateTo("Profile")} className="text-[#C6A87C] hover:text-[#FAF5F2] transition-colors p-1 -ml-1">
                  <Menu className="w-5 h-5" />
                </button>
                <div className="text-center">
                  <h1 className="text-xl font-serif text-white font-extrabold tracking-[0.25em] leading-none uppercase">VIRSA</h1>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => navigateTo("Notifications")} className="relative p-1 text-[#C6A87C] hover:text-white transition-colors">
                    <Bell className="w-5 h-5" />
                    {notifications.some(n => n.isUnread) && (
                      <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-600 rounded-full border border-neutral-950"></span>
                    )}
                  </button>
                  <button onClick={() => navigateTo("Cart")} className="relative p-1 text-[#C6A87C] hover:text-white transition-colors">
                    <ShoppingBag className="w-5 h-5" />
                    {cart.length > 0 && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 text-white text-[8px] font-bold rounded-full flex items-center justify-center border border-neutral-950">
                        {cart.reduce((s, i) => s + i.quantity, 0)}
                      </span>
                    )}
                  </button>
                </div>
              </div>

              {/* Home Search - Premium Ivory */}
              <div className="p-4 bg-[#FAF5F2] border-b border-neutral-150/65">
                <div 
                  onClick={() => navigateTo("Search")}
                  className="w-full bg-white border border-neutral-200/80 rounded-xl px-4 py-2.5 flex items-center gap-2.5 text-neutral-400 text-xs cursor-pointer hover:border-[#C6A87C] shadow-sm transition-colors"
                >
                  <Search className="w-4 h-4 text-[#C6A87C]" />
                  <span className="font-sans font-medium">Search Jamdani Panjabi, Brocade Koti, Sherwani...</span>
                </div>
              </div>

              {/* Main Banner Hero - Fashion Focused Luxury with Dark Maroon and Zari Embroidery */}
              <div className="mx-4 my-3.5 relative rounded-xl overflow-hidden aspect-[16/9] shadow-lg border border-[#C6A87C]/30 group">
                <img 
                  src="https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?q=80&w=455&auto=format&fit=crop" 
                  alt="Eid Collection" 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
                />
                {/* Rich dark maroon overlay blending into black */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#3D0303]/95 via-[#4A0E0D]/75 to-[#000000]/60"></div>
                
                {/* Custom embroidery ornament corners */}
                <div className="absolute top-2 left-2 right-2 bottom-2 border border-[#C6A87C]/20 pointer-events-none rounded-lg"></div>
                <div className="absolute top-3 left-3 right-3 bottom-3 border border-dashed border-[#C6A87C]/10 pointer-events-none rounded bg-transparent"></div>

                <div className="absolute inset-0 p-5 flex flex-col justify-center items-start z-10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C6A87C]"></span>
                    <span className="text-[9px] text-[#C6A87C] font-extrabold tracking-[0.2em] uppercase font-sans">Eid Couture 2026</span>
                  </div>
                  <h3 className="text-[#FAF5F2] text-xl font-serif font-bold tracking-tight uppercase leading-tight mt-1 mb-3">
                    Preservation <span className="font-serif italic text-[#C6A87C] lowercase">of</span> <br/>
                    Heritage Artistry
                  </h3>
                  <button 
                    onClick={() => {
                      setFilterBadge("Eid Collection");
                      navigateTo("Product List");
                    }}
                    className="bg-[#C6A87C] text-neutral-950 font-bold text-[9px] tracking-[0.2em] uppercase px-5 py-2.5 rounded-sm hover:bg-white hover:text-black hover:border-white transition-all duration-300 shadow-md border border-[#BFA780]"
                  >
                    Select Couture
                  </button>
                </div>
              </div>

              {/* Categories Shortcuts - Highly Refined Channels */}
              <div className="px-5 mt-6.5">
                <h4 className="text-[9px] text-[#C6A87C] font-extrabold tracking-[0.2em] uppercase mb-3.5 flex items-center gap-1.5 font-sans">
                  <span className="w-1.5 h-1.5 bg-[#4A0E0D]"></span> Signature Channels
                </h4>
                <div className="grid grid-cols-3 gap-2.5">
                  {categories.map((cat) => (
                    <div 
                      key={cat.id} 
                      onClick={() => {
                        setFilterBadge(cat.name === "New Arrival" ? "New" : cat.name === "Eid Special" ? "Eid Collection" : cat.name);
                        navigateTo("Product List");
                      }}
                      className="border border-[#C6A87C]/15 hover:border-[#C6A87C] bg-white rounded-xl p-2.5 text-center cursor-pointer transition-all duration-300 shadow-sm hover:shadow-md hover:scale-102"
                    >
                      <div className="w-full aspect-square bg-[#FAF5F2] rounded-lg overflow-hidden mb-2 border border-neutral-100">
                        <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                      </div>
                      <span className="text-[9.5px] font-bold text-neutral-850 block truncate font-sans">{cat.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Showroom Preview card - Masterfully styled with rich deep maroon background and embroidery borders */}
              <div className="mx-4 mt-7 p-4 rounded-xl bg-gradient-to-br from-neutral-950 to-[#2A0505] text-white relative overflow-hidden border border-[#C6A87C]/25 shadow-lg group">
                <div className="absolute right-[-10px] top-[-10px] w-36 h-36 bg-[#4A0E0D]/40 rounded-full blur-2xl pointer-events-none"></div>
                
                {/* Zari-inspired framing */}
                <div className="absolute top-1.5 left-1.5 right-1.5 bottom-1.5 border border-[#C6A87C]/10 rounded-lg pointer-events-none"></div>

                <div className="relative z-10">
                  <span className="text-[9px] text-[#C6A87C] font-extrabold tracking-[0.15em] uppercase mb-1 block font-sans">❖ Our Flagship Atelier ❖</span>
                  <h3 className="text-sm font-serif font-bold text-[#FAF5F2] leading-tight">FS Square, Level 5, Mirpur 10, Dhaka</h3>
                  <p className="text-[10.5px] text-neutral-300 mt-1.5 leading-relaxed font-sans font-light">Experience elite custom fittings & browse raw handwoven silk threads with our specialist designers.</p>
                  
                  <div className="flex gap-2 mt-4 font-sans">
                    <button 
                      onClick={() => navigateTo("Showroom Location")}
                      className="bg-[#C6A87C] text-neutral-950 font-bold text-[9px] tracking-wider uppercase px-4 py-2.5 rounded-sm hover:bg-white hover:text-black transition-all shadow-sm"
                    >
                      Locate Boutique
                    </button>
                    <button 
                      onClick={() => navigateTo("Customer Support")}
                      className="border border-[#C6A87C]/40 hover:border-[#C6A87C] text-white font-bold text-[9px] tracking-wider uppercase px-4.5 py-2.5 rounded-sm hover:bg-[#FAF5F2]/10 transition-all"
                    >
                      Inquire Custom Sizing
                    </button>
                  </div>
                </div>
              </div>

              {/* Product Collections row - Extremely Premium Product Grid */}
              <div className="mt-8 px-5 pb-8">
                <div className="flex justify-between items-baseline mb-4">
                  <h4 className="text-[9px] text-[#C6A87C] font-extrabold tracking-[0.2em] uppercase flex items-center gap-1.5 font-sans">
                    <span className="w-1.5 h-1.5 bg-[#4A0E0D]"></span> Heritage Masterpieces
                  </h4>
                  <button 
                    onClick={() => {
                      setFilterBadge(null);
                      navigateTo("Product List");
                    }} 
                    className="text-[10px] text-[#C6A87C] font-semibold hover:text-white hover:bg-neutral-900 border border-[#C6A87C]/30 px-2 py-0.5 rounded transition-all uppercase tracking-wider text-[9px]"
                  >
                    View Atelier All
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  {products.slice(0, 4).map((p) => {
                    const isWishlisted = wishlist.includes(p.id);
                    return (
                      <div 
                        key={p.id} 
                        className="group bg-white border border-[#C6A87C]/15 hover:border-[#C6A87C] rounded-xl overflow-hidden p-2 shadow-sm hover:shadow-md transition-all duration-300 relative cursor-pointer flex flex-col justify-between"
                        onClick={() => selectProduct(p)}
                      >
                        <div>
                          {/* Wishlist Indicator icon */}
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleWishlist(p.id);
                              triggerToast(wishlist.includes(p.id) ? "Removed from Wishlist!" : "Added to Wishlist!");
                            }}
                            className="absolute top-3 right-3 z-10 w-7 h-7 bg-white/95 backdrop-blur-md rounded-full flex items-center justify-center text-red-500 shadow-sm hover:scale-105 transition-all"
                          >
                            <Heart className={`w-3.5 h-3.5 ${isWishlisted ? "fill-red-500 text-red-500" : "text-neutral-400"}`} />
                          </button>

                          {p.badge && (
                            <div className="absolute top-3 left-3 z-10">
                              <LuxuryBadge text={p.badge} />
                            </div>
                          )}

                          <div className="w-full aspect-[3/4] bg-[#FAF5F2] rounded-lg overflow-hidden mb-2 border border-neutral-100">
                            <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500" />
                          </div>
                          
                          <span className="text-[8.5px] text-neutral-450 uppercase tracking-widest block mb-0.5 font-mono">{p.sku}</span>
                          <h4 className="text-xs font-serif font-bold text-neutral-850 block truncate leading-tight group-hover:text-[#C6A87C] transition-colors">{p.name}</h4>
                          
                          {/* Available Sizes short preview */}
                          <div className="flex gap-1 mt-2 mb-1.5">
                            {p.sizes.map(s => (
                              <span 
                                key={s.size} 
                                className={`text-[8px] font-bold px-1.5 py-0.5 rounded-sm font-mono ${s.stock === 0 ? "text-neutral-350 line-through bg-neutral-50" : "text-neutral-600 bg-[#FAF5F2] border border-neutral-100"}`}
                              >
                                {s.size}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex justify-between items-center mt-2.5 pt-2 border-t border-[#C6A87C]/10">
                          <span className="text-xs font-semibold text-[#4A0E0D] font-mono">৳{p.price.toLocaleString()}</span>
                          <span className="w-6 h-6 bg-[#C6A87C] text-neutral-950 rounded-full flex items-center justify-center text-xs font-extrabold hover:bg-neutral-950 hover:text-[#C6A87C] transition-all duration-300 shadow-sm">+</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* 5. Categories Screen - Premium Channels */}
          {activeScreen === "Categories" && (
            <div className="animate-fadeIn bg-[#FAF5F2] flex-1 flex flex-col">
              {/* Header - Deeper Black with gold */}
              <div className="px-5 py-3.5 flex items-center gap-3 bg-neutral-950 border-b border-[#C6A87C]/20 shadow-md shrink-0">
                <button onClick={navigateBack} className="text-[#C6A87C] hover:text-[#FAF5F2] p-1 -ml-1 transition-colors">
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <h2 className="text-sm font-serif text-white font-extrabold uppercase tracking-widest leading-none">SIGNATURE CHANNELS</h2>
              </div>
              
              <div className="px-5 py-5 flex flex-col gap-3.5 flex-1 overflow-y-auto">
                {categories.map((cat) => (
                  <div 
                    key={cat.id}
                    onClick={() => {
                      setFilterBadge(cat.name === "New Arrival" ? "New" : cat.name === "Eid Special" ? "Eid Collection" : cat.name);
                      navigateTo("Product List");
                    }}
                    className="flex justify-between items-center bg-white border border-[#C6A87C]/15 rounded-xl p-3.5 shadow-xs hover:border-[#C6A87C] hover:shadow-md transition-all duration-300 cursor-pointer group"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-16 h-16 bg-[#FAF5F2] rounded-lg overflow-hidden shrink-0 border border-neutral-100">
                        <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103" />
                      </div>
                      <div>
                        <h3 className="text-sm font-serif font-black text-neutral-850 group-hover:text-[#C6A87C] transition-colors uppercase tracking-wider">{cat.name}</h3>
                        <p className="text-[10px] text-neutral-400 font-mono tracking-wider mt-0.5">{cat.count} Masterpiece SKU Drops</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#C6A87C] group-hover:translate-x-1 transition-all" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. Product Listing Screen */}
          {activeScreen === "Product List" && (
            <div className="animate-fadeIn bg-[#FAF5F2] flex-1 flex flex-col">
              {/**
                * TODO: Product list API
                * Fetch dynamic, filtered collections from GET /api/v1/products?category=...
                * 
                * Example:
                * useEffect(() => {
                *   apiServicePlaceholder.fetchProducts({ category })
                *     .then(items => setProducts(items.map(i => new ProductModel(i))));
                * }, [category]);
                */}
              {/* Header - Deeper Black with gold */}
              <div className="px-5 py-3.5 flex justify-between items-center bg-neutral-950 border-b border-[#C6A87C]/20 shadow-md shrink-0">
                <div className="flex items-center gap-3">
                  <button onClick={() => navigateTo("Home")} className="text-[#C6A87C] hover:text-[#FAF5F2] p-1 -ml-1 transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <h2 className="text-sm font-serif text-white font-extrabold uppercase tracking-wider leading-none">
                    {filterBadge ? `${filterBadge} Collection` : "Signature Catalog"}
                  </h2>
                </div>
                <button 
                  onClick={() => navigateTo("Filter Sheet")} 
                  className="bg-[#C6A87C] hover:bg-white text-neutral-950 hover:text-black font-extrabold text-[9px] tracking-widest uppercase px-3.5 py-2 rounded-sm border border-[#BFA780] shadow-sm transition-all"
                >
                  Filter Channels
                </button>
              </div>

              <div className="p-4 flex-1 overflow-y-auto">
                {filterBadge && (
                  <div className="flex items-center gap-2 mb-4 bg-[#4A0E0D] border border-[#C6A87C]/35 px-4 py-2.5 rounded-lg text-[#FAF5F2] text-xs font-semibold shadow-xs">
                    <span className="text-[11px] font-medium font-sans">Filtered Catalog: <b className="text-[#C6A87C] font-extrabold tracking-wide">{filterBadge}</b></span>
                    <button onClick={() => setFilterBadge(null)} className="ml-auto text-sm text-[#C6A87C] hover:text-white transition-colors">✕</button>
                  </div>
                )}

                {/* Grid of Products listed */}
                <div className="grid grid-cols-2 gap-3.5 pb-8">
                  {products
                    .filter(p => !filterBadge || p.badge === filterBadge || p.collection.includes(filterBadge) || p.name.includes(filterBadge))
                    .map((p) => {
                      const isWishlisted = wishlist.includes(p.id);
                      return (
                        <div 
                          key={p.id} 
                          className="group bg-white border border-[#C6A87C]/15 hover:border-[#C6A87C] rounded-xl overflow-hidden p-2 shadow-sm hover:shadow-md transition-all duration-300 relative cursor-pointer flex flex-col justify-between"
                          onClick={() => selectProduct(p)}
                        >
                          <div>
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                onToggleWishlist(p.id);
                                triggerToast(wishlist.includes(p.id) ? "Removed from Wishlist!" : "Added to Wishlist!");
                              }}
                              className="absolute top-3 right-3 z-10 w-7 h-7 bg-white/95 backdrop-blur-md rounded-full flex items-center justify-center text-red-500 shadow-sm hover:scale-105 transition-all"
                            >
                              <Heart className={`w-3.5 h-3.5 ${isWishlisted ? "fill-red-500 text-red-500" : "text-neutral-400"}`} />
                            </button>

                            {p.badge && (
                              <div className="absolute top-3 left-3 z-10">
                                <LuxuryBadge text={p.badge} />
                              </div>
                            )}

                            <div className="w-full aspect-[3/4] bg-[#FAF5F2] rounded-lg overflow-hidden mb-2 border border-neutral-100">
                              <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500" />
                            </div>
                            
                            <span className="text-[8.5px] text-neutral-450 uppercase tracking-widest block mb-0.5 font-mono">{p.sku}</span>
                            <h4 className="text-xs font-serif font-bold text-neutral-850 block truncate leading-tight group-hover:text-[#C6A87C] transition-colors">{p.name}</h4>
                            
                            <div className="flex gap-1 mt-2 mb-1.5">
                              {p.sizes.map(s => (
                                <span 
                                  key={s.size} 
                                  className={`text-[8px] font-bold px-1.5 py-0.5 rounded-sm font-mono ${s.stock === 0 ? "text-neutral-350 line-through bg-neutral-50" : "text-neutral-600 bg-[#FAF5F2] border border-neutral-100"}`}
                                >
                                  {s.size}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="flex justify-between items-center mt-2.5 pt-2 border-t border-[#C6A87C]/10">
                            <span className="text-xs font-semibold text-[#4A0E0D] font-mono">৳{p.price.toLocaleString()}</span>
                            <span className="text-[9.5px] text-[#C6A87C] font-extrabold tracking-wider uppercase hover:text-neutral-900 transition-colors font-sans">SELECT</span>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          )}

          {/* 7. Product Detail Screen */}
          {activeScreen === "Product Detail" && (
            <div className="animate-fadeIn font-sans pb-20 bg-[#FAF5F2]">
              {/**
                * TODO: Product detail API
                * Fetch specific SKU specs from GET /api/v1/products/:id
                * 
                * Example:
                * useEffect(() => {
                *   apiServicePlaceholder.fetchProductDetail(selectedProductId)
                *     .then(detail => setActiveProduct(new ProductModel(detail)));
                * }, [selectedProductId]);
                */}
              {/* Image with back button */}
              <div className="relative aspect-[3/4] bg-neutral-900 border-b border-[#C6A87C]/25 shadow-sm">
                <button 
                  onClick={navigateBack} 
                  className="absolute top-4 left-4 z-10 w-9 h-9 bg-neutral-950/80 backdrop-blur-md rounded-full flex items-center justify-center text-[#C6A87C] border border-[#C6A87C]/30 hover:bg-neutral-950 transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <img src={activeProduct.image} alt={activeProduct.name} className="w-full h-full object-cover" />
                
                {activeProduct.badge && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-neutral-950 to-[#4A0E0D] border border-[#C6A87C] text-[#FAF5F2] font-extrabold text-[9px] tracking-widest uppercase px-3.5 py-1 rounded-sm shadow-md">
                    {activeProduct.badge}
                  </div>
                )}
              </div>

              {/* Meta details */}
              <div className="p-5 bg-white rounded-t-3xl border-t border-[#C6A87C]/20 -mt-6 relative z-10 shadow-lg">
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4A0E0D]"></span>
                  <span className="text-[9px] text-[#C6A87C] font-extrabold tracking-[0.2em] uppercase font-mono">{activeProduct.sku}</span>
                </div>
                <h1 className="text-xl font-serif text-neutral-900 font-extrabold leading-tight">{activeProduct.name}</h1>
                
                <div className="flex justify-between items-baseline mt-2 mb-4 pb-3 border-b border-neutral-100">
                  <span className="text-xl font-serif font-black text-[#4A0E0D]">৳{activeProduct.price.toLocaleString()}</span>
                  <span className="text-[10px] text-neutral-400 font-mono tracking-wider font-semibold uppercase">Channel: {activeProduct.collection}</span>
                </div>

                {/* Handloom details table */}
                <div className="p-3.5 bg-[#FAF5F2] border border-[#C6A87C]/15 rounded-xl text-xs text-neutral-700 space-y-1.5 mb-6 font-sans">
                  <p className="flex justify-between border-b border-dashed border-neutral-200/60 pb-1"><span className="text-neutral-400 font-medium">Fabrication:</span> <b className="font-semibold text-neutral-850">{activeProduct.fabric}</b></p>
                  <p className="flex justify-between border-b border-dashed border-neutral-200/60 pb-1"><span className="text-neutral-400 font-medium">Embroidery Craft:</span> <b className="font-semibold text-[#4A0E0D]">{activeProduct.work}</b></p>
                  <p className="flex justify-between pb-0.5"><span className="text-neutral-400 font-medium">Occasion:</span> <b className="font-semibold text-neutral-850">{activeProduct.occasion}</b></p>
                </div>

                {/* Colors and size selectors */}
                <div className="space-y-5 mb-6">
                  {/* Colors selectors */}
                  <div>
                    <span className="text-[9px] font-extrabold text-[#C6A87C] tracking-widest uppercase block mb-2.5">❖ Heritage Shade</span>
                    <div className="flex gap-2.5">
                      {activeProduct.colors.map(col => (
                        <button 
                          key={col}
                          onClick={() => setSelectedColor(col)}
                          className={`px-3.5 py-1.5 border text-xs font-semibold rounded-lg transition-all ${selectedColor === col ? "border-neutral-950 bg-neutral-950 text-[#C6A87C] font-bold shadow-sm" : "border-neutral-250 text-neutral-600 hover:border-[#C6A87C]"}`}
                        >
                          {col}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Size selectors */}
                  <div>
                    <div className="flex justify-between items-center mb-2.5">
                      <span className="text-[9px] font-extrabold text-[#C6A87C] tracking-widest uppercase block">❖ Sizes / Custom Fit</span>
                      <button onClick={() => navigateTo("Size Chart")} className="text-[9.5px] text-[#4A0E0D] font-bold underline uppercase tracking-wider">Bespoke Size Chart</button>
                    </div>
                    <div className="flex gap-2">
                      {activeProduct.sizes.map(sizeStock => {
                        const isOutOfStock = sizeStock.stock === 0;
                        return (
                          <button 
                            key={sizeStock.size}
                            disabled={isOutOfStock}
                            onClick={() => setSelectedSize(sizeStock.size)}
                            className={`w-12 h-12 border rounded-xl flex flex-col justify-center items-center text-xs font-bold transition-all ${
                              isOutOfStock 
                                ? "border-neutral-100 bg-neutral-50 text-neutral-300 line-through cursor-not-allowed" 
                                : selectedSize === sizeStock.size
                                ? "border-[#C6A87C] bg-neutral-950 text-[#C6A87C] shadow-md scale-102"
                                : "border-neutral-200 text-neutral-700 hover:border-neutral-950 bg-white"
                            }`}
                          >
                            <span className="text-xs font-serif font-black">{sizeStock.size}</span>
                            <span className="text-[7.5px] font-normal font-mono opacity-80 mt-0.5">{isOutOfStock ? "Sold" : `${sizeStock.stock} left`}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Quantity picker */}
                  <div>
                    <span className="text-[9px] font-extrabold text-[#C6A87C] tracking-widest uppercase block mb-2">❖ Set Volume</span>
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-10 h-10 border border-neutral-200 text-neutral-750 bg-white hover:border-[#C6A87C] rounded-lg flex items-center justify-center font-bold text-lg transition-colors"
                      >
                        -
                      </button>
                      <span className="w-10 text-center font-serif font-extrabold text-sm text-neutral-900">{quantity}</span>
                      <button 
                        onClick={() => {
                          const stockCount = activeProduct.sizes.find(s => s.size === selectedSize)?.stock || 10;
                          setQuantity(Math.min(stockCount, quantity + 1));
                        }}
                        className="w-10 h-10 border border-neutral-200 text-neutral-750 bg-white hover:border-[#C6A87C] rounded-lg flex items-center justify-center font-bold text-lg transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Expandable description panels */}
                <div className="border-t border-[#C6A87C]/15">
                  {/* Descr */}
                  <div className="border-b border-neutral-100">
                    <button onClick={() => setDescExpanded(!descExpanded)} className="w-full py-4 text-xs font-semibold tracking-wider uppercase text-neutral-800 flex justify-between items-center text-left">
                      <span className="font-serif font-extrabold">Heritage & Preservation Notes</span>
                      <ChevronDown className={`w-4 h-4 text-[#C6A87C] transition-transform ${descExpanded ? "rotate-180" : ""}`} />
                    </button>
                    {descExpanded && (
                      <p className="pb-4 text-[11.5px] text-neutral-600 leading-relaxed font-sans">{activeProduct.description}</p>
                    )}
                  </div>

                  {/* Care */}
                  <div className="border-b border-neutral-100">
                    <button onClick={() => setCareExpanded(!careExpanded)} className="w-full py-4 text-xs font-semibold tracking-wider uppercase text-neutral-800 flex justify-between items-center text-left">
                      <span className="font-serif font-extrabold">Fabric Care & Royal Dry Cleaning</span>
                      <ChevronDown className={`w-4 h-4 text-[#C6A87C] transition-transform ${careExpanded ? "rotate-180" : ""}`} />
                    </button>
                    {careExpanded && (
                      <p className="pb-4 text-[11px] text-[#4A0E0D] leading-relaxed font-mono bg-[#FAF5F2] p-3 rounded-lg border border-[#C6A87C]/10">{activeProduct.fabricCare}</p>
                    )}
                  </div>

                  {/* Delivery */}
                  <div className="border-b border-neutral-100">
                    <button onClick={() => setDeliveryExpanded(!deliveryExpanded)} className="w-full py-4 text-xs font-semibold tracking-wider uppercase text-neutral-800 flex justify-between items-center text-left">
                      <span className="font-serif font-extrabold">Atelier Shipping & Delivery</span>
                      <ChevronDown className={`w-4 h-4 text-[#C6A87C] transition-transform ${deliveryExpanded ? "rotate-180" : ""}`} />
                    </button>
                    {deliveryExpanded && (
                      <p className="pb-4 text-[11.5px] text-neutral-600 leading-relaxed">{activeProduct.deliveryInfo}</p>
                    )}
                  </div>

                  {/* Returns */}
                  <div className="border-b border-neutral-100">
                    <button onClick={() => setReturnExpanded(!returnExpanded)} className="w-full py-4 text-xs font-semibold tracking-wider uppercase text-neutral-800 flex justify-between items-center text-left">
                      <span className="font-serif font-extrabold">Custom Vestment Return & Fit Guarantee</span>
                      <ChevronDown className={`w-4 h-4 text-[#C6A87C] transition-transform ${returnExpanded ? "rotate-180" : ""}`} />
                    </button>
                    {returnExpanded && (
                      <p className="pb-4 text-[11.5px] text-neutral-600 leading-relaxed">{activeProduct.returnPolicy}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Styled floating button bar - cleanly restricted sticky container inside Emulator frame */}
              <div className="sticky bottom-0 bg-white border-t border-[#C6A87C]/20 p-4 shrink-0 flex gap-2.5 z-40 shadow-xl">
                <button 
                  onClick={() => handleAddToCartValidation(activeProduct)}
                  className="flex-1 border-2 border-neutral-950 bg-white text-neutral-900 text-xs font-extrabold tracking-widest uppercase py-3.5 rounded-lg hover:bg-neutral-50 shadow-xs transition-all active:scale-98"
                >
                  ADD TO JARI BAG
                </button>
                <button 
                  onClick={() => {
                    if (!selectedSize) {
                      triggerToast("Error: Please select size first before ordering!");
                      return;
                    }
                    handleAddToCartValidation(activeProduct);
                    navigateTo("Checkout");
                  }}
                  className="bg-[#C6A87C] hover:bg-neutral-950 hover:text-[#C6A87C] text-neutral-950 text-xs font-black tracking-widest uppercase px-6 py-3.5 rounded-lg border border-[#BFA780] shadow-md transition-all duration-300 active:scale-98"
                >
                  SECURE SECURE NOW
                </button>
              </div>
            </div>
          )}

          {/* 8. Filter Bottom Sheet */}
          {activeScreen === "Filter Sheet" && (
            <div className="px-5 pt-4 animate-fadeIn">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-serif text-black font-extrabold uppercase">Refine Collections</h3>
                <button onClick={navigateBack} className="text-neutral-400 font-bold">Close</button>
              </div>

              <div className="space-y-6">
                {/* Fabric Selector */}
                <div>
                  <span className="text-[10px] font-bold text-neutral-400 tracking-wider uppercase block mb-2">Bespoke Fabrics</span>
                  <div className="flex flex-wrap gap-2">
                    {["Premium Cotton / Katan", "Mulberry Silk", "Irish Pure Linen", "Micro-Velvet"].map(fab => (
                      <button key={fab} className="px-3 py-1.5 border border-neutral-200 rounded-lg text-xs font-medium hover:border-black">
                        {fab}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Status selector */}
                <div>
                  <span className="text-[10px] font-bold text-neutral-400 tracking-wider uppercase block mb-2">Occasions</span>
                  <div className="flex flex-wrap gap-2">
                    {["Eid Festive", "Bridal Reception", "Wedding Shadi", "Sufi Minimalist", "Weekly Jummah"].map(occ => (
                      <button key={occ} className="px-3 py-1.5 border border-neutral-200 rounded-lg text-xs font-medium hover:border-[#C6A87C]">
                        {occ}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Base price boundaries */}
                <div>
                  <span className="text-[10px] font-bold text-[#444748] tracking-wider uppercase block mb-2">Price Limit</span>
                  <div className="space-y-2">
                    <input type="range" min="2000" max="25000" className="w-full accent-black" />
                    <div className="flex justify-between text-xs font-bold font-mono">
                      <span>৳2,000</span>
                      <span>৳25,000</span>
                    </div>
                  </div>
                </div>
              </div>

              <button 
                onClick={navigateBack}
                className="w-full bg-black text-white text-xs font-bold tracking-widest uppercase py-3.5 rounded-lg mt-8 shadow-md"
              >
                Apply Constraints
              </button>
            </div>
          )}

          {/* 9. Size Chart Screen */}
          {activeScreen === "Size Chart" && (
            <div className="px-5 pt-4 animate-fadeIn">
              <div className="flex items-center gap-3 mb-6">
                <button onClick={navigateBack}><ArrowLeft className="w-5 h-5 text-neutral-800" /></button>
                <h2 className="text-lg font-serif text-black font-extrabold uppercase tracking-wide">Premium Sizing (Inches)</h2>
              </div>
              
              <div className="p-4 bg-white border border-neutral-100 rounded-2xl shadow-sm mb-6 overflow-hidden">
                <table className="w-full text-xs text-left text-neutral-600 border-collapse">
                  <thead>
                    <tr className="border-b border-neutral-200 text-black font-bold">
                      <th className="py-2.5">Size Tag</th>
                      <th className="py-2.5">Chest</th>
                      <th className="py-2.5">Neck</th>
                      <th className="py-2.5">Longueur</th>
                      <th className="py-2.5">Sleeves</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100 font-mono">
                    <tr>
                      <td className="py-2.5 font-bold text-black font-sans">M (40)</td>
                      <td className="py-2.5">40.5"</td>
                      <td className="py-2.5">15.5"</td>
                      <td className="py-3.5">40"</td>
                      <td className="py-2.5">25.0"</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-bold text-black font-sans">L (42)</td>
                      <td className="py-2.5">42.5"</td>
                      <td className="py-2.5">16.0"</td>
                      <td className="py-2.5">42"</td>
                      <td className="py-2.5">25.5"</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-bold text-black font-sans">XL (44)</td>
                      <td className="py-2.5">44.5"</td>
                      <td className="py-2.5">16.5"</td>
                      <td className="py-2.5">44"</td>
                      <td className="py-2.5">26.0"</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-bold text-black font-sans">XXL (46)</td>
                      <td className="py-2.5">46.5"</td>
                      <td className="py-2.5">17.0"</td>
                      <td className="py-2.5">45"</td>
                      <td className="py-2.5">26.5"</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="p-4 bg-[#F7F3F2] rounded-xl border border-neutral-200/50 text-xs text-neutral-500 leading-relaxed">
                <p className="font-bold text-black mb-1">Tailor Note:</p>
                Our signature Panjabis are sculpted in high precision classic heritage fittings. For slightly looser fitting drops, select one size above your usual standard target.
              </div>
            </div>
          )}

          {/* 10. Wishlist Screen */}
          {activeScreen === "Wishlist" && (
            <div className="px-5 pt-4 animate-fadeIn">
              <div className="flex items-center gap-3 mb-6">
                <button onClick={navigateBack}><ArrowLeft className="w-5 h-5 text-neutral-800" /></button>
                <h2 className="text-lg font-serif text-black font-extrabold uppercase tracking-wide">SAVED LUXE WISHLIST</h2>
              </div>

              {wishlist.length === 0 ? (
                <div className="text-center py-24 flex flex-col items-center justify-center">
                  <Heart className="w-12 h-12 text-neutral-200 mb-3" />
                  <p className="text-sm font-semibold text-neutral-600">Wishlist Empty</p>
                  <p className="text-[11px] text-neutral-400 mt-1 max-w-xs">No items saved. Tap the Heart emblem on beautiful menswear Panjabis to cache them!</p>
                  <button onClick={() => navigateTo("Product List")} className="mt-6 border border-black text-black font-bold text-[10px] tracking-widest uppercase px-6 py-2.5 rounded-lg">
                    Discover Catalog
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3.5">
                  {products
                    .filter(p => wishlist.includes(p.id))
                    .map(p => (
                      <div 
                        key={p.id} 
                        className="bg-white border border-neutral-100 rounded-2xl overflow-hidden p-2 relative shadow-sm cursor-pointer"
                        onClick={() => selectProduct(p)}
                      >
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleWishlist(p.id);
                            triggerToast("Removed from Wishlist");
                          }}
                          className="absolute top-4 right-4 z-10 w-7 h-7 bg-white text-red-500 rounded-full flex items-center justify-center shadow-xs"
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </button>

                        <div className="w-full aspect-[3/4] bg-neutral-100 rounded-xl overflow-hidden mb-2">
                          <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                        </div>
                        <h4 className="text-xs font-serif font-bold truncate">{p.name}</h4>
                        <p className="text-xs font-bold font-serif text-[#C6A87C] mt-1">৳{p.price.toLocaleString()}</p>
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}

          {/* 11. Cart Screen */}
          {activeScreen === "Cart" && (
            <div className="bg-[#FAF5F2] flex-1 flex flex-col">
              {/**
                * TODO: Cart API
                * Sync local cart selections with GET /api/v1/cart and PATCH /api/v1/cart/items/:id
                * 
                * Example:
                * useEffect(() => {
                *   apiServicePlaceholder.fetchCart()
                *     .then(items => setCart(items.map(i => new CartItemModel(i))));
                * }, []);
                */}
              {/* Header - Deeper Black with gold */}
              <div className="px-5 py-3.5 flex items-center gap-3 bg-neutral-950 border-b border-[#C6A87C]/20 shadow-md shrink-0">
                <button onClick={navigateBack} className="text-[#C6A87C] hover:text-[#FAF5F2] p-1 -ml-1 transition-colors">
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <h2 className="text-sm font-serif text-white font-extrabold uppercase tracking-widest leading-none">YOUR JARI BAG</h2>
              </div>

              <div className="p-4 flex-1 overflow-y-auto">
                {cart.length === 0 ? (
                  <div className="text-center py-20 flex flex-col items-center justify-center">
                    <ShoppingBag className="w-12 h-12 text-[#C6A87C]/40 mb-3 shrink-0" />
                    <p className="text-sm font-serif font-extrabold text-neutral-850 uppercase tracking-widest">Your bag is empty</p>
                    <p className="text-xs text-neutral-500 mt-1 max-w-xs px-4">Return to our showroom catalog to select handwoven silk Panjabis and custom waistcoats.</p>
                    <button 
                      onClick={() => navigateTo("Product List")} 
                      className="mt-6 bg-[#C6A87C] text-neutral-950 font-bold text-[10px] tracking-widest uppercase px-6 py-3 rounded-md hover:bg-neutral-950 hover:text-[#C6A87C] border border-[#BFA780] shadow-sm transition-all"
                    >
                      Browse Atelier
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Cart List cards */}
                    <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                      {cart.map((item) => (
                        <div 
                          key={item.id} 
                          className="flex gap-3 bg-white p-3 border border-[#C6A87C]/15 rounded-xl relative shadow-sm shrink-0"
                        >
                          <button 
                            onClick={() => {
                              onRemoveFromCart(item.id);
                              triggerToast("Item removed from cart session");
                            }}
                            className="absolute top-3 right-3 text-neutral-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>

                          <div className="w-16 h-20 bg-[#FAF5F2] border border-neutral-150 rounded-lg overflow-hidden shrink-0">
                            <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                          </div>

                          <div className="flex-1 pr-6 flex flex-col justify-between">
                            <div>
                              <h4 className="text-xs font-serif font-extrabold text-neutral-900 leading-tight truncate max-w-[140px] uppercase tracking-wider">{item.product.name}</h4>
                              <p className="text-[10px] text-neutral-400 font-semibold font-mono mt-0.5">Size {item.selectedSize} | {item.selectedColor}</p>
                            </div>
                            
                            <div className="flex justify-between items-center">
                              {/* Qty selectors */}
                              <div className="flex items-center gap-2">
                                <button 
                                  onClick={() => onUpdateCartQty(item.id, Math.max(1, item.quantity - 1))}
                                  className="w-5 h-5 bg-[#FAF5F2] rounded border border-neutral-200 flex items-center justify-center text-xs font-bold text-neutral-700 active:bg-neutral-100"
                                >
                                  -
                                </button>
                                <span className="text-xs font-semibold font-mono text-neutral-850 px-1">{item.quantity}</span>
                                <button 
                                  onClick={() => onUpdateCartQty(item.id, item.quantity + 1)}
                                  className="w-5 h-5 bg-[#FAF5F2] rounded border border-neutral-200 flex items-center justify-center text-xs font-bold text-neutral-700 active:bg-neutral-100"
                                >
                                  +
                                </button>
                              </div>
                              <span className="text-xs font-mono font-bold text-[#4A0E0D]">৳{(item.product.price * item.quantity).toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Coupon layout */}
                    <div className="bg-white border border-[#C6A87C]/15 rounded-xl p-4 shadow-sm mb-3">
                      <span className="text-[9px] font-extrabold text-[#C6A87C] tracking-widest uppercase block mb-2 font-sans">Campaign Vouchers</span>
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          className="bg-[#FAF5F2] px-3 py-2 text-xs font-semibold rounded-lg w-full outline-none uppercase tracking-widest border border-[#C6A87C]/15 focus:border-[#C6A87C] font-mono text-neutral-800"
                          placeholder="e.g. EID2026 (৳500 OFF)"
                        />
                        <button 
                          onClick={applyVoucher}
                          className="bg-neutral-950 hover:bg-[#C6A87C] text-[#C6A87C] hover:text-neutral-950 border border-[#C6A87C]/30 text-[9px] font-extrabold px-4.5 rounded-lg uppercase tracking-widest transition-all"
                        >
                          Apply
                        </button>
                      </div>
                      {couponError && <p className="text-red-600 text-[10px] font-bold mt-1.5 font-mono">✕ {couponError}</p>}
                      {couponSuccess && <p className="text-green-700 text-[10px] font-bold mt-1.5 font-mono">✓ {couponSuccess}</p>}
                    </div>

                    {/* Pricing summary ledger cards */}
                    <div className="bg-white rounded-xl p-4 border border-[#C6A87C]/15 space-y-2.5 text-xs text-neutral-750">
                      <div className="flex justify-between font-medium">
                        <span className="text-[#9B9B9B]">Vogue Subtotal</span>
                        <span className="font-mono text-neutral-900">৳{cart.reduce((s, i) => s + i.product.price * i.quantity, 0).toLocaleString()}</span>
                      </div>
                      {appliedDiscount > 0 && (
                        <div className="flex justify-between text-green-700 font-bold">
                          <span>Campaign Deduction</span>
                          <span className="font-mono">- ৳{appliedDiscount.toLocaleString()}</span>
                        </div>
                      )}
                      <div className="flex justify-between font-medium">
                        <span className="text-[#9B9B9B]">Secured Courier Service</span>
                        <span className="font-mono text-neutral-900">৳80</span>
                      </div>
                      <div className="h-px bg-neutral-100 my-2"></div>
                      <div className="flex justify-between text-neutral-900 font-serif font-black text-sm">
                        <span className="text-neutral-950 tracking-wide uppercase text-xs font-bold">Total Invoice</span>
                        <span className="text-[#4A0E0D] font-mono">৳{(cart.reduce((s, i) => s + i.product.price * i.quantity, 0) - appliedDiscount + 80).toLocaleString()}</span>
                      </div>
                    </div>

                    {/* Proceed CTA sticky button */}
                    <div className="bg-white p-2 border-t border-neutral-100 pt-3.5 shrink-0">
                      <button 
                        onClick={() => navigateTo("Checkout")}
                        className="w-full bg-[#C6A87C] hover:bg-neutral-950 text-neutral-950 hover:text-[#C6A87C] font-black text-xs tracking-[0.2em] py-3.5 rounded-lg uppercase transition-all duration-300 border border-[#BFA780] shadow-md"
                      >
                        PROCEED TO COUTURIER CHECKOUT
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 12. Checkout Screen (Address, Delivery, Payment steps merged elegantly) */}
          {activeScreen === "Checkout" && (
            <div className="bg-[#FAF5F2] flex-1 flex flex-col font-sans mb-12">
              {/* Header - Deeper Black with gold */}
              <div className="px-5 py-3.5 flex items-center gap-3 bg-neutral-950 border-b border-[#C6A87C]/20 shadow-md shrink-0">
                <button onClick={navigateBack} className="text-[#C6A87C] hover:text-[#FAF5F2] p-1 -ml-1 transition-colors">
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <h2 className="text-sm font-serif text-white font-extrabold uppercase tracking-widest leading-none">SECURE CHECKOUT</h2>
              </div>

              {/* Progress Steps Header */}
              <div className="mx-4 mt-4 px-3 py-2 flex justify-around items-center border border-[#C6A87C]/15 rounded-xl bg-white shadow-xs text-[9px] font-extrabold uppercase tracking-widest">
                <button onClick={() => setCheckoutStep("address")} className={checkoutStep === "address" ? "text-[#4A0E0D] font-black border-b-2 border-[#4A0E0D] pb-0.5" : "text-neutral-400"}>Address</button>
                <ChevronRight className="w-3.5 h-3.5 text-[#C6A87C]/60" />
                <button onClick={() => setCheckoutStep("delivery")} className={checkoutStep === "delivery" ? "text-[#4A0E0D] font-black border-b-2 border-[#4A0E0D] pb-0.5" : "text-neutral-400"}>Delivery</button>
                <ChevronRight className="w-3.5 h-3.5 text-[#C6A87C]/60" />
                <button onClick={() => setCheckoutStep("payment")} className={checkoutStep === "payment" ? "text-[#4A0E0D] font-black border-b-2 border-[#4A0E0D] pb-0.5" : "text-neutral-400"}>Payment</button>
                <ChevronRight className="w-3.5 h-3.5 text-[#C6A87C]/60" />
                <button onClick={() => setCheckoutStep("review")} className={checkoutStep === "review" ? "text-[#4A0E0D] font-black border-b-2 border-[#4A0E0D] pb-0.5" : "text-neutral-400"}>Review</button>
              </div>

              <div className="p-4 flex-1 overflow-y-auto">
                {/* STEP 1: ADDRESS */}
                {checkoutStep === "address" && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-extrabold text-[#C6A87C] tracking-widest uppercase">Select Shipping Destination</span>
                      <button onClick={() => navigateTo("Saved Addresses")} className="text-[10px] text-[#4A0E0D] font-extrabold underline flex items-center gap-0.5">
                        <Plus className="w-3 h-3" /> Add New
                      </button>
                    </div>

                    <div className="space-y-3 max-h-[250px] overflow-y-auto pr-1">
                      {addresses.map(addr => (
                        <div 
                          key={addr.id}
                          onClick={() => setSelectedAddressId(addr.id)}
                          className={`p-4 border rounded-xl cursor-pointer transition-all ${selectedAddressId === addr.id ? "bg-[#4A0E0D]/5 border-[#C6A87C] shadow-md scale-101" : "bg-white border-neutral-150"}`}
                        >
                          <div className="flex justify-between items-start mb-1">
                            <span className="text-xs font-serif font-extrabold text-neutral-900 tracking-wider uppercase">{addr.fullName}</span>
                            {addr.isDefault && (
                              <span className="bg-[#FAF5F2] border border-[#C6A87C]/20 text-[7.5px] font-extrabold px-2 py-0.5 rounded text-[#C6A87C] uppercase tracking-widest">Default</span>
                            )}
                          </div>
                          <p className="text-[11.5px] text-neutral-600 leading-relaxed font-sans mt-0.5">{addr.fullAddress}, {addr.area}, {addr.district}</p>
                          <p className="text-[10px] text-neutral-450 font-mono font-bold mt-1.5 flex items-center gap-1">
                            <span className="text-[#C6A87C]">❖</span> {addr.phone}
                          </p>
                        </div>
                      ))}
                    </div>

                    <button 
                      onClick={() => {
                        const selectedAddr = addresses.find(a => a.id === selectedAddressId) || addresses[0];
                        if (!selectedAddr) {
                          triggerToast("Error: Please select/add delivery address!");
                          return;
                        }
                        if (!selectedAddr.fullName || !selectedAddr.fullName.trim()) {
                          triggerToast("Error: Full Name is required!");
                          return;
                        }
                        if (!selectedAddr.phone || !selectedAddr.phone.trim()) {
                          triggerToast("Error: Phone Number is required!");
                          return;
                        }
                        if (!selectedAddr.district || !selectedAddr.district.trim()) {
                          triggerToast("Error: District is required!");
                          return;
                        }
                        if (!selectedAddr.area || !selectedAddr.area.trim()) {
                          triggerToast("Error: Area is required!");
                          return;
                        }
                        if (!selectedAddr.fullAddress || !selectedAddr.fullAddress.trim()) {
                          triggerToast("Error: Full Address is required!");
                          return;
                        }
                        setCheckoutStep("delivery");
                      }}
                      className="w-full bg-[#C6A87C] hover:bg-neutral-950 text-neutral-950 hover:text-[#C6A87C] font-black text-xs tracking-widest py-3.5 rounded-lg uppercase transition-all duration-300 shadow-md border border-[#BFA780]"
                    >
                      Set Delivery Method
                    </button>
                  </div>
                )}

                {/* STEP 2: DELIVERY METHOD */}
                {checkoutStep === "delivery" && (
                  <div className="space-y-4">
                    <span className="text-[9px] font-extrabold text-[#C6A87C] tracking-widest uppercase block">Choose Courier Method</span>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <button 
                        onClick={() => setDeliveryMethod("Home Delivery")}
                        className={`p-4 border rounded-xl text-left transition-all flex flex-col justify-between h-36 ${deliveryMethod === "Home Delivery" ? "bg-[#4A0E0D]/5 border-[#C6A87C] shadow-md scale-102" : "bg-white border-neutral-150"}`}
                      >
                        <div>
                          <h4 className="text-xs font-serif font-black text-neutral-900 uppercase">🏡 Home Delivery</h4>
                          <p className="text-[10px] text-neutral-550 leading-relaxed mt-1">Fast door premium courier packing. Delivered in custom wardrobe box.</p>
                        </div>
                        <span className="text-[10.5px] font-mono font-bold text-[#4A0E0D] mt-2 block">৳80 Fee</span>
                      </button>

                      <button 
                        onClick={() => setDeliveryMethod("Showroom Pickup")}
                        className={`p-4 border rounded-xl text-left transition-all flex flex-col justify-between h-36 ${deliveryMethod === "Showroom Pickup" ? "bg-[#4A0E0D]/5 border-[#C6A87C] shadow-md scale-102" : "bg-white border-neutral-150"}`}
                      >
                        <div>
                          <h4 className="text-xs font-serif font-black text-neutral-900 uppercase">🛍️ Showroom Pickup</h4>
                          <p className="text-[10px] text-neutral-550 leading-relaxed mt-1">Collect directly at our showroom outlet. Free on-site tailoring fitting.</p>
                        </div>
                        <span className="text-[10.5px] font-mono font-bold text-[#C6A87C] mt-2 block">FREE Pickup</span>
                      </button>
                    </div>

                    <div className="p-4 bg-white rounded-xl border border-[#C6A87C]/15 space-y-2.5">
                      <label className="block text-[9px] font-extrabold text-[#C6A87C] tracking-widest uppercase font-sans">Garment Master Delivery Notes</label>
                      <input 
                        type="text"
                        className="bg-[#FAF5F2] rounded-lg p-3 text-xs text-neutral-750 outline-none w-full border border-neutral-200 focus:border-[#C6A87C]"
                        placeholder="e.g. Leave with security guard inside receptionist booth"
                      />
                    </div>

                    <button 
                      onClick={() => setCheckoutStep("payment")}
                      className="w-full bg-[#C6A87C] hover:bg-neutral-950 text-neutral-950 hover:text-[#C6A87C] font-black text-xs tracking-widest py-3.5 rounded-lg uppercase transition-all duration-300 shadow-md border border-[#BFA780]"
                    >
                      Select Payment Method
                    </button>
                  </div>
                )}

                {/* STEP 3: PAYMENT METHOD */}
                {checkoutStep === "payment" && (
                  <div className="space-y-4">
                    <span className="text-[9px] font-extrabold text-[#C6A87C] tracking-widest uppercase block">Choose Payment Gateway</span>
                    
                    {/* Select grid */}
                    <div className="grid grid-cols-2 gap-2.5">
                      {["Cash on Delivery", "bKash", "Nagad", "Rocket", "Visa / MasterCard", "Showroom Payment"].map(pay => (
                        <button 
                          key={pay}
                          onClick={() => setPaymentMethod(pay)}
                          className={`p-3.5 border rounded-xl text-xs font-extrabold text-left transition-all ${paymentMethod === pay ? "bg-neutral-950 border-[#C6A87C] text-[#C6A87C] shadow-md" : "bg-white border-neutral-150 text-neutral-750 hover:border-[#C6A87C]"}`}
                        >
                          <span className="mr-1.5">{pay === "bKash" || pay === "Nagad" || pay === "Rocket" ? "📱" : pay === "Visa / MasterCard" ? "💳" : pay === "Cash on Delivery" ? "💵" : "🏪"}</span>
                          {pay}
                        </button>
                      ))}
                    </div>

                    {/* Conditional MANUAL payment workflow as explicitly requested! */}
                    {["bKash", "Nagad", "Rocket"].includes(paymentMethod) && (
                      <div className="bg-[#4A0E0D]/5 border border-[#4A0E0D]/20 p-4 rounded-xl space-y-3.5 animate-fadeIn">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-serif font-black text-[#4A0E0D]">Atelier Wallet Transfer</span>
                          <span className="bg-[#C6A87C] text-neutral-950 font-black text-[7.5px] tracking-widest uppercase px-2.5 py-1 rounded">Instructions</span>
                        </div>
                        
                        <div className="text-neutral-750 text-[11px] leading-relaxed space-y-1.5 font-sans">
                          <p>1. Open your native <b>{paymentMethod}</b> merchant APP.</p>
                          <p>2. Choose "Send Money / Merchant Pay" to number: <b className="font-mono text-neutral-900 bg-white px-2 py-0.5 rounded border border-[#C6A87C]/25">01711223344</b></p>
                          <p>3. Input the grand design invoice summary amount.</p>
                          <p>4. Input transaction reference hash below to check in dispatch queue.</p>
                        </div>

                        <div className="space-y-1.5 pb-1">
                          <label className="text-[9px] font-extrabold text-[#C6A87C] tracking-widest uppercase font-sans">Transaction Reference Hash *</label>
                          <input 
                            type="text"
                            value={manualTxId}
                            onChange={(e) => setManualTxId(e.target.value.toUpperCase())}
                            className="bg-white uppercase tracking-widest rounded-lg p-2.5 text-xs font-mono outline-none w-full border border-neutral-200 focus:border-[#C6A87C]"
                            placeholder="e.g. BKJH890123XL"
                          />
                        </div>

                        <div className="flex items-center gap-2 pt-1 border-t border-[#C6A87C]/15">
                          <input 
                            type="checkbox" 
                            id="manualProof" 
                            checked={manualProofSimulated}
                            onChange={(e) => setManualProofSimulated(e.target.checked)}
                            className="w-4 h-4 rounded text-black accent-[#C6A87C]"
                          />
                          <label htmlFor="manualProof" className="text-[10px] text-neutral-550 cursor-pointer">Simulate Payment Screenshot attachment</label>
                        </div>
                      </div>
                    )}

                    <button 
                      onClick={() => {
                        if (["bKash", "Nagad", "Rocket"].includes(paymentMethod) && !manualTxId) {
                          triggerToast("Error: Please submit the transaction ID!");
                          return;
                        }
                        setCheckoutStep("review");
                      }}
                      className="w-full bg-[#C6A87C] hover:bg-neutral-950 text-neutral-950 hover:text-[#C6A87C] font-black text-xs tracking-widest py-3.5 rounded-lg uppercase transition-all duration-300 shadow-md border border-[#BFA780]"
                    >
                      Preview Regal Order
                    </button>
                  </div>
                )}

                {/* STEP 4: REVIEW */}
                {checkoutStep === "review" && (
                  <div className="space-y-4 font-sans">
                    <span className="text-[9px] font-extrabold text-[#C6A87C] tracking-widest uppercase block">Review Your Order Specifications</span>
                    
                    <div className="p-4 bg-white border border-[#C6A87C]/15 rounded-xl shadow-xs space-y-2.5 text-xs">
                      <p className="flex justify-between border-b border-dashed border-neutral-100 pb-1.5"><span className="text-neutral-400">Merchant Recipient:</span> <b className="font-semibold text-neutral-850">{addresses.find(a => a.id === selectedAddressId)?.fullName || "Ariful Islam"}</b></p>
                      <p className="flex justify-between border-b border-dashed border-neutral-100 pb-1.5"><span className="text-neutral-400">Secure Delivery:</span> <b className="font-semibold text-neutral-850">{deliveryMethod}</b></p>
                      <p className="flex justify-between border-b border-dashed border-neutral-100 pb-1.5"><span className="text-neutral-400">Payment Channel:</span> <b className="font-semibold text-neutral-850">{paymentMethod} {manualTxId ? `(Tx: ${manualTxId})` : ""}</b></p>
                      <p className="flex justify-between border-b border-dashed border-neutral-100 pb-1.5"><span className="text-neutral-400">Embroidery Drafts:</span> <b className="font-semibold text-neutral-850">{cart.reduce((s, i) => s + i.quantity, 0)} Masterpiece SKU(s)</b></p>
                      <div className="pt-2 flex justify-between items-center">
                        <span className="text-xs font-bold text-neutral-950 tracking-wider">PAYABLE INVOICE</span>
                        <b className="text-sm font-serif font-black text-[#4A0E0D]">৳{(cart.reduce((s, i) => s + i.product.price * i.quantity, 0) - appliedDiscount + (deliveryMethod === "Home Delivery" ? 80 : 0)).toLocaleString()}</b>
                      </div>
                    </div>

                    <div className="p-3.5 bg-[#FAF5F2] border border-[#C6A87C]/15 rounded-xl text-[10px] text-neutral-550 leading-relaxed font-semibold">
                      ❖ By submitting, you recognize that all VIRSA garments are custom catalog drops, handmade with original zari thread integrations by master tradesmen in Bangladesh. Delivery is fully secured with priority insurance coverage.
                    </div>

                    <button 
                      onClick={handlePlaceOrderSubmit}
                      className="w-full bg-[#C6A87C] hover:bg-neutral-950 text-neutral-950 hover:text-[#C6A87C] font-black text-xs tracking-[0.2em] py-3.5 rounded-lg uppercase transition-all duration-300 border border-[#BFA780] shadow-md"
                    >
                      PLACE ORDER NOW
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 13. Order Success Screen */}
          {activeScreen === "Order Success" && (
            <div className="flex-1 bg-[#FDF8F8] p-6 flex flex-col justify-center items-center text-center animate-fadeIn">
              <div className="w-16 h-16 bg-amber-900/[0.03] border border-[#C6A87C] text-[#C6A87C] rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="w-9 h-9" />
              </div>
              
              <h2 className="text-xl font-serif text-black font-extrabold uppercase tracking-wide">ORDER PLACED DILIGENTLY</h2>
              <p className="text-neutral-500 text-xs mt-2 max-w-xs">
                Your premium wardrobe assembly has registered successfully inside our heritage ledgers.
              </p>

              <div className="w-full bg-white border border-neutral-100 p-4 rounded-2xl my-6 text-xs text-left space-y-1.5 shadow-sm font-sans">
                <p className="text-neutral-450 uppercase text-[9px] font-bold tracking-widest mb-1 font-mono">Receipt Specs</p>
                <p><b>Order Reference ID:</b> <span className="font-mono font-bold text-black">{latestOrderId}</span></p>
                <p><b>Payment Status:</b> <span className="bg-[#F7F3F2] px-2 py-0.5 rounded font-bold font-mono">{orders.find(o => o.id === latestOrderId)?.paymentStatus || "Payment Submitted"}</span></p>
                <p><b>Assembly Method:</b> {orders.find(o => o.id === latestOrderId)?.deliveryMethod || "Home Delivery"}</p>
                <p><b>Est delivery date:</b> Eid Campaign Next-Day Priority</p>
              </div>

              <div className="flex flex-col gap-3.5 w-full">
                <button 
                  onClick={() => navigateTo("Order Tracking")}
                  className="w-full bg-black text-white text-xs font-bold py-3.5 rounded-lg uppercase tracking-wider hover:bg-neutral-900 shadow-sm"
                >
                  Track Order Timeline
                </button>
                <button 
                  onClick={() => {
                    setCheckoutStep("address");
                    navigateTo("Home");
                  }}
                  className="w-full border border-black text-black text-xs font-bold py-3.5 rounded-lg uppercase tracking-wider hover:bg-neutral-50 shadow-xs"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          )}

          {/* 14. Order Tracking Screen */}
          {activeScreen === "Order Tracking" && (() => {
            const trackedOrder = orders.find(o => o.id === latestOrderId) || orders[0];
            return (
              <div className="bg-[#FAF5F2] flex-1 flex flex-col font-sans mb-12 animate-fadeIn">
                {/**
                  * TODO: Order tracking API
                  * Poll and monitor real-time tracking streams from GET /api/v1/orders/:id/track
                  * 
                  * Example:
                  * useEffect(() => {
                  *   apiServicePlaceholder.trackOrderDetails(latestOrderId)
                  *     .then(trackInfo => setTrackedOrder(new OrderModel(trackInfo)));
                  * }, [latestOrderId]);
                  */}
                {/* Header - Deeper Black with gold */}
                <div className="px-5 py-3.5 flex items-center gap-3 bg-neutral-950 border-b border-[#C6A87C]/20 shadow-md shrink-0">
                  <button onClick={navigateBack} className="text-[#C6A87C] hover:text-[#FAF5F2] p-1 -ml-1 transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <h2 className="text-sm font-serif text-white font-extrabold uppercase tracking-widest leading-none">ORDER TRACKING</h2>
                </div>

                <div className="p-4 flex-1 overflow-y-auto space-y-4">
                  {/* Order summary info card */}
                  <div className="p-4 bg-white border border-[#C6A87C]/15 rounded-xl shadow-xs space-y-2.5 text-xs text-left">
                    <div className="flex justify-between items-center border-b border-neutral-100 pb-2">
                      <span className="text-[10px] text-[#C6A87C] font-extrabold uppercase tracking-widest font-mono">Invoice Summary</span>
                      <span className="bg-[#4A0E0D]/10 text-[#4A0E0D] px-2 py-0.5 rounded font-extrabold font-mono text-[9px] uppercase tracking-wide">
                        {trackedOrder?.orderStatus || "Pending"}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-y-2 text-neutral-800">
                      <div>
                        <p className="text-[10px] text-neutral-450 uppercase tracking-wider font-semibold">Order ID</p>
                        <p className="font-mono font-extrabold text-neutral-950 mt-0.5">{trackedOrder?.id || "#VIRSA12345"}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-neutral-450 uppercase tracking-wider font-semibold">Order Date</p>
                        <p className="font-sans font-semibold mt-0.5 text-neutral-900">{trackedOrder?.date || "Today"}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-neutral-450 uppercase tracking-wider font-semibold">Total Amount</p>
                        <p className="font-serif font-black text-[#4A0E0D] mt-0.5">৳{(trackedOrder?.total || 0).toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-neutral-450 uppercase tracking-wider font-semibold">Payment Status</p>
                        <p className="font-mono font-bold text-neutral-900 mt-0.5">
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1 animate-pulse"></span>
                          {trackedOrder?.paymentStatus || "Submitted"}
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-neutral-100 grid grid-cols-1 gap-1 leading-relaxed text-neutral-600">
                      <p className="flex justify-between text-[11px]"><span className="text-neutral-400 font-semibold">Delivery Type:</span> <span className="font-bold text-neutral-800">{trackedOrder?.deliveryMethod || "Home Delivery"}</span></p>
                      <p className="text-[11px] mt-1"><span className="text-neutral-400 font-semibold block mb-0.5">Shipping Address:</span> <span className="text-neutral-750 font-medium block leading-normal bg-[#FAF5F2] p-2 rounded border border-neutral-150">{trackedOrder?.shippingAddress || "Mirpur, Dhaka"}</span></p>
                    </div>
                  </div>

                  {/* Garment product list card */}
                  {trackedOrder?.items && trackedOrder.items.length > 0 && (
                    <div className="p-4 bg-white border border-[#C6A87C]/15 rounded-xl space-y-3 shadow-xs">
                      <h4 className="text-[9px] font-extrabold text-[#C6A87C] tracking-widest uppercase text-left font-mono">Custom Spec Garments</h4>
                      <div className="space-y-2.5">
                        {trackedOrder.items.map((item, idx) => (
                          <div key={idx} className="flex gap-3 bg-[#FAF5F2]/50 p-2 border border-neutral-100 rounded-lg items-center">
                            <img src={item.productImage} alt={item.productName} className="w-10 h-13 object-cover rounded shadow-xs" referrerPolicy="no-referrer" />
                            <div className="flex-1 min-w-0 text-left">
                              <h5 className="text-[11.5px] font-serif font-extrabold text-neutral-900 truncate leading-tight uppercase">{item.productName}</h5>
                              <p className="text-[10px] text-[#C6A87C] font-medium mt-0.5">
                                Size: <span className="text-neutral-800 font-bold">{item.size}</span> | Color: <span className="text-neutral-800 font-bold">{item.color}</span> | Qty: <span className="text-neutral-800 font-bold">{item.quantity}</span>
                              </p>
                              <p className="text-xs font-mono font-bold text-[#4A0E0D] mt-0.5">৳{(item.price * item.quantity).toLocaleString()}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Order Status Timeline matching rules */}
                  <div className="p-4 bg-white border border-[#C6A87C]/15 rounded-xl text-left shadow-xs space-y-4">
                    <h4 className="text-[9px] font-extrabold text-[#C6A87C] tracking-widest uppercase font-mono">Process Tracker Timeline</h4>
                    <div className="relative pl-6 space-y-5 border-l border-neutral-200">
                      {trackedOrder?.trackingTimeline.map((item, idx) => {
                        const isTimelineActive = item.isActive;
                        return (
                          <div key={idx} className="relative">
                            {/* Circle timeline dot */}
                            <span 
                              className={`absolute -left-[30px] top-1 w-[18px] h-[18px] rounded-full border flex items-center justify-center shadow-xs transition-all duration-300 ${
                                isTimelineActive 
                                  ? "bg-[#C6A87C] border-[#C6A87C] text-neutral-950 scale-110" 
                                  : "bg-neutral-100 border-neutral-300 text-neutral-400"
                              }`}
                            >
                              {isTimelineActive ? (
                                <Check className="w-2.5 h-2.5 text-neutral-950 stroke-[3px]" />
                              ) : (
                                <Clock className="w-2.5 h-2.5 text-neutral-400" />
                              )}
                            </span>
                            
                            <div>
                              <h5 className={`text-[11px] font-extrabold uppercase tracking-wide transition-colors ${
                                isTimelineActive ? "text-[#C6A87C]" : "text-neutral-400"
                              }`}>
                                {item.status} {isTimelineActive ? "• Active" : ""}
                              </h5>
                              <p className="text-[10px] text-neutral-550 leading-normal mt-0.5 font-medium">{item.title}</p>
                              {item.dateTime && (
                                <span className="text-[8.5px] font-mono font-semibold text-neutral-400 block mt-0.5">{item.dateTime}</span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Elegant Need Help? button at bottom */}
                  <div className="pt-2 px-1 pb-4">
                    <button
                      onClick={() => navigateTo("Customer Support")}
                      className="w-full bg-neutral-950 hover:bg-[#C6A87C] hover:text-[#4A0E0D] text-white py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 border border-[#C6A87C]/20 flex items-center justify-center gap-2"
                    >
                      <HelpCircle className="w-4 h-4 text-[#C6A87C]" />
                      Need Help with this Order?
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* 15. Search Screen */}
          {activeScreen === "Search" && (
            <div className="px-5 pt-4 animate-fadeIn font-sans">
              <div className="flex items-center gap-3 mb-6">
                <button onClick={navigateBack}><ArrowLeft className="w-5 h-5 text-neutral-800" /></button>
                <h2 className="text-lg font-serif text-black font-extrabold uppercase tracking-wide">Trending searches</h2>
              </div>

              <div className="relative flex items-center border border-neutral-200 bg-neutral-50 rounded-xl px-3 py-2 text-xs mb-6 focus-within:border-black transition-colors">
                <Search className="w-4 h-4 text-neutral-400 mr-2 shrink-0" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent outline-none w-full text-neutral-800"
                  placeholder="Search Panjabi, Koti, Sherwani"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery("")} className="text-xs font-bold">Clear</button>
                )}
              </div>

              {searchQuery ? (
                <div className="space-y-4">
                  <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block font-mono">Found Constraints</span>
                  <div className="space-y-2">
                    {products
                      .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.fabric.toLowerCase().includes(searchQuery.toLowerCase()) || p.sku.toLowerCase().includes(searchQuery.toLowerCase()))
                      .map(p => (
                        <div 
                          key={p.id}
                          onClick={() => selectProduct(p)}
                          className="flex gap-3 bg-white p-2.5 border border-neutral-100 rounded-xl shadow-xs cursor-pointer hover:border-[#C6A87C] transition-colors"
                        >
                          <img src={p.image} alt={p.name} className="w-12 h-16 object-cover rounded-md" />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-serif font-extrabold truncate">{p.name}</h4>
                            <p className="text-[10px] text-[#C6A87C] font-bold font-mono mt-0.5">৳{p.price.toLocaleString()} • {p.sku}</p>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block font-mono">Frequent Inquiries</span>
                  <div className="flex flex-wrap gap-2">
                    {["Premium Panjabi", "Sherwani Silk", "Irish Linen Tunic", "Koti Special", "Gold Zari Embroidered", "Wedding Collection"].map((tag) => (
                      <button 
                        key={tag}
                        onClick={() => setSearchQuery(tag)}
                        className="bg-white border border-neutral-150 px-3 py-1.5 text-xs text-neutral-700 hover:border-black rounded-lg transition-colors font-medium"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 16. Profile Screen */}
          {activeScreen === "Profile" && (
            <div className="animate-fadeIn font-sans pb-12">
              {/**
                * TODO: Profile API
                * Fetch active user credentials from GET /api/v1/customers/me
                * 
                * Example:
                * useEffect(() => {
                *   apiServicePlaceholder.fetchCurrentCustomer()
                *     .then(cust => {
                *       setProfile(new CustomerModel(cust));
                *     });
                * }, []);
                */}
              {/* Profile premium head wrapper */}
              <div className="relative bg-black text-white px-6 py-8 rounded-b-3xl shrink-0 text-center border-b border-neutral-850 shadow-md">
                <div className="absolute top-4 right-4 text-[#C6A87C] cursor-pointer">
                  <HelpCircle onClick={() => navigateTo("Customer Support")} className="w-5 h-5" />
                </div>

                <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-3 border-2 border-[#C6A87C] p-0.5 shadow-lg">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsC5w6KgsQxde2F_Kvh11rs9pgAHZAcbcP2Iy8ljJ_pG-Qub-NAEhXF4EFOgouhtnmCElryBjYKTqxH67miC2TYkJAoY0mXDcNsNOqii8BIsb_O2m4h8i8z3dRef39QIbM-zEDiLsq72_g7ucxDUQmlqeQNTRBDUkvn3sKR6nIw8zTqxa_vnXS8j9nyvKmhBhsIUDIyeMLZl507vp-ZN2G1pnt77jqLqDzoNHhLlGkHZmQo4j66Yldxw7PYg1A3AQNvcVnyc1nBY0" alt="Zubair Ahmed" className="w-full h-full object-cover rounded-full" />
                </div>

                <h3 className="text-xl font-serif font-black">Zubair Ahmed</h3>
                <p className="text-[10px] text-neutral-400 font-mono font-medium mt-0.5">+880 1819-123456</p>

                {/* Loyalty specifications card */}
                <div className="mt-4 bg-[#F7F3F2]/5 border border-neutral-800/80 p-3 rounded-xl flex justify-between items-center text-left">
                  <div>
                    <span className="text-[9px] text-[#C6A87C] font-extrabold uppercase tracking-widest">VIRSA GOLD PATRON</span>
                    <p className="text-[10px] text-neutral-400 font-medium">Exclusive shadi adjustments enabled</p>
                  </div>
                  <span className="text-xs font-bold bg-[#C6A87C] text-black px-2 py-0.5 rounded font-mono uppercase">Gold Club</span>
                </div>
              </div>

              {/* Links List */}
              <div className="px-5 mt-6 space-y-1">
                {[
                  { title: "My Target Orders", icon: <ShoppingBag className="w-4 h-4 text-[#5E5E5B]" />, screen: "Order Tracking" },
                  { title: "Saved Luxe Wishlist", icon: <Heart className="w-4 h-4 text-[#5E5E5B]" />, screen: "Wishlist" },
                  { title: "Delivery Addresses", icon: <MapPin className="w-4 h-4 text-[#5E5E5B]" />, screen: "Saved Addresses" },
                  { title: "Notifications Control", icon: <Bell className="w-4 h-4 text-[#5E5E5B]" />, screen: "Notifications" },
                  { title: "Concierge & support", icon: <HelpCircle className="w-4 h-4 text-[#5E5E5B]" />, screen: "Customer Support" },
                  { title: "Showroom Locations Guide", icon: <Plus className="w-4 h-4 text-[#5E5E5B]" />, screen: "Showroom Location" },
                  { title: "Exchange & Returns Policy", icon: <RefreshCw className="w-4 h-4 text-[#5E5E5B]" />, screen: "Return Request" },
                ].map((link, idx) => (
                  <div 
                    key={idx}
                    onClick={() => navigateTo(link.screen)}
                    className="flex justify-between items-center py-3 border-b border-neutral-100 hover:bg-neutral-50/50 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      {link.icon}
                      <span className="text-xs font-semibold text-neutral-800">{link.title}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-neutral-300 group-hover:text-black transition-colors" />
                  </div>
                ))}

                <button 
                  onClick={() => {
                    setAuthenticated(false);
                    setOtpSent(false);
                    setPhoneNumber("");
                    setOtpCode("");
                    triggerToast("Logged out of VIRSA secure account.");
                    navigateTo("Phone Login");
                  }}
                  className="w-full text-center text-red-500 font-bold text-xs uppercase tracking-widest py-4 mt-6 hover:bg-red-50 rounded-xl"
                >
                  Logout Secure Profile
                </button>
              </div>
            </div>
          )}

          {/* 17. Saved Addresses Screen */}
          {activeScreen === "Saved Addresses" && (
            <div className="px-5 pt-4 animate-fadeIn font-sans pb-12">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <button onClick={navigateBack}><ArrowLeft className="w-5 h-5 text-neutral-800" /></button>
                  <h2 className="text-lg font-serif text-black font-extrabold uppercase tracking-wide">Addresses Ledger</h2>
                </div>
              </div>

              {/* Toggle to Add New form */}
              <div className="p-4 bg-white border border-[#C6A87C]/20 rounded-2xl shadow-sm space-y-4 mb-6">
                <h3 className="text-sm font-serif font-extrabold">Save Delivery Address</h3>
                
                <form onSubmit={handleSaveAddr} className="space-y-4 text-xs font-sans">
                  <div>
                    <label className="block text-[9px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Recipients Name *</label>
                    <input 
                      type="text" 
                      required
                      value={newFullName}
                      onChange={(e) => setNewFullName(e.target.value)}
                      placeholder="e.g. John Doe" 
                      className="bg-neutral-50 rounded-lg p-2.5 w-full border border-neutral-200 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Mobile Phone *</label>
                    <input 
                      type="tel" 
                      required
                      value={newPhone}
                      onChange={(e) => setNewPhone(e.target.value)}
                      placeholder="e.g. +880 17XXXXXXXX"
                      className="bg-neutral-50 rounded-lg p-2.5 w-full border border-neutral-200 outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[9px] font-bold text-neutral-400 uppercase tracking-widest mb-1">District *</label>
                      <select 
                        value={newDistrict}
                        onChange={(e) => setNewDistrict(e.target.value)}
                        className="bg-neutral-50 rounded-lg p-2.5 w-full border border-neutral-200 outline-none"
                      >
                        <option value="Dhaka">Dhaka</option>
                        <option value="Chittagong">Chittagong</option>
                        <option value="Sylhet">Sylhet</option>
                        <option value="Rajshahi">Rajshahi</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Area / Thana *</label>
                      <input 
                        type="text" 
                        required
                        value={newArea}
                        onChange={(e) => setNewArea(e.target.value)}
                        placeholder="e.g. Uttara / Banani"
                        className="bg-neutral-50 rounded-lg p-2.5 w-full border border-neutral-200 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[9px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Full Delivery Address *</label>
                    <textarea 
                      required
                      value={newFullAddress}
                      onChange={(e) => setNewFullAddress(e.target.value)}
                      placeholder="House/Plot No, Road Number details" 
                      className="bg-neutral-50 rounded-lg p-2.5 w-full border border-neutral-200 outline-none h-16 resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-black text-white py-3 rounded-lg text-xs tracking-widest font-bold uppercase transition-all shadow-sm"
                  >
                    Save Address
                  </button>
                </form>
              </div>

              {/* Addresses List display */}
              <div className="space-y-3 max-h-[190px] overflow-y-auto pr-1">
                {addresses.map(addr => (
                  <div key={addr.id} className="p-3 bg-neutral-50 rounded-2xl border border-neutral-100 relative">
                    <button 
                      onClick={() => {
                        onDeleteAddress(addr.id);
                        triggerToast("Deleted address from target ledger.");
                      }}
                      className="absolute top-3 right-3 text-red-500 hover:bg-neutral-100 p-1 rounded-full"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <h4 className="text-xs font-serif font-black">{addr.fullName}</h4>
                    <p className="text-[10px] text-neutral-500 mt-1 leading-relaxed">{addr.fullAddress}, {addr.area}, {addr.district}</p>
                    <p className="text-[9px] text-[#C6A87C] font-mono mt-0.5">📞 {addr.phone}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 18. Notification Screen */}
          {activeScreen === "Notifications" && (
            <div className="px-5 pt-4 animate-fadeIn font-sans pb-12">
              <div className="flex items-center gap-3 mb-6">
                <button onClick={navigateBack} className="text-neutral-800"><ArrowLeft className="w-5 h-5" /></button>
                <h2 className="text-lg font-serif text-black font-extrabold uppercase tracking-wide">Feeds & updates</h2>
              </div>

              <div className="space-y-3.5">
                {notifications.map(item => (
                  <div 
                    key={item.id} 
                    className={`p-4 rounded-2xl border border-neutral-100 flex gap-3 relative shadow-xs ${item.isUnread ? "bg-amber-900/[0.02]" : "bg-white opacity-80"}`}
                  >
                    {item.isUnread && (
                      <span className="absolute top-4 right-4 w-2.5 h-2.5 bg-[#C6A87C] rounded-full"></span>
                    )}
                    
                    <div className="w-9 h-9 bg-neutral-100 rounded-full shrink-0 flex items-center justify-center text-[#C6A87C]">
                      {item.type === "order" ? <ShoppingBag className="w-4 h-4" /> : item.type === "stock" ? <ChevronRight className="w-4 h-4 rotate-180" /> : <Clock className="w-4 h-4" />}
                    </div>

                    <div>
                      <h4 className="text-xs font-serif font-extrabold text-neutral-900 leading-tight">{item.title}</h4>
                      <p className="text-[10px] text-neutral-600 mt-1 leading-relaxed">{item.body}</p>
                      <span className="text-[9px] text-[#C6A87C] font-mono font-medium block mt-1.5">{item.timeAgo}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 19. Showroom Location Screen */}
          {activeScreen === "Showroom Location" && (
            <div className="px-5 pt-4 animate-fadeIn font-sans pb-12">
              <div className="flex items-center gap-3 mb-6">
                <button onClick={navigateBack} className="text-neutral-800"><ArrowLeft className="w-5 h-5" /></button>
                <h2 className="text-lg font-serif text-black font-extrabold uppercase tracking-wide">Visit Flagship Showroom</h2>
              </div>

              {/* Styled Mock MAP element as explicitly shown in mockup */}
              <div className="w-full aspect-[4/3] rounded-2.5xl overflow-hidden shadow-inner border border-neutral-200 relative mb-5 bg-neutral-100">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFhnzXDE8UH8dP1mXJttfJLBd-NhOPPD4CK6HsPherVuBcOl7WydC6HdcFVM26sy0rR6-QERwbUWj7UjZ8_gkoXNwGFfimOaE2VQmNa80q3mpBp_QM1Ur7wiJt4SkCNMNi11PhYPrsJVSUdsI_643dQar7XcIy-VgDRwOKFeYun_G_dI6nRju_mJ9gOjE3ZgD6GGwEPuixFnaIbwLp90ftc0OJZmUwD2e1v5RL6Wb_DiiQ-7Jq4kuwxEtPybPSkCWlQjEaq5NUVxg"
                  alt="Flagship Showroom Map Preview"
                  className="w-full h-full object-cover grayscale opacity-90"
                />
                {/* Red pin simulation logo mockup */}
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/10 border border-[#C6A87C] flex justify-center items-center backdrop-blur-md">
                  <MapPin className="w-4 h-4 text-[#C6A87C] fill-[#C6A87C]" />
                </span>
              </div>

              {/* Address descriptions */}
              <div className="bg-white border border-neutral-100 rounded-2xl p-4 shadow-sm space-y-3.5 text-xs font-sans">
                <div>
                  <h3 className="font-serif font-black text-sm">VIRSA Flagship Boutique</h3>
                  <p className="text-neutral-500 mt-1 leading-relaxed">FS Square, Level-5, Shop No-521,<br/>Mirpur 10 Circle Crossing, Dhaka-1216</p>
                </div>

                <div className="h-px bg-neutral-100"></div>

                <div className="space-y-1 text-neutral-550 leading-relaxed">
                  <p>⏰ <b>Opening Hours:</b> 10:00 AM – 9:00 PM</p>
                  <p className="text-red-600 font-semibold font-serif">🚫 Custom Tailoring Closed: Sunday Close Day</p>
                </div>

                {/* Actions grid */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-neutral-100 text-center">
                  <a href="tel:+8801711223344" className="bg-black text-white font-bold p-2.5 rounded-lg tracking-wider text-[10px] uppercase">Call Support</a>
                  <button onClick={() => triggerToast("Get Direction matches: Dhaka Mirpur 10")} className="border border-black font-bold p-2.5 rounded-lg tracking-wider text-[10px] uppercase">Get Directions</button>
                  <button onClick={() => triggerToast("WhatsApp direct link active: 01711223344")} className="bg-neutral-100 font-bold p-2.5 rounded-lg tracking-wider text-[10px] uppercase text-neutral-700">WhatsApp</button>
                  <button onClick={() => triggerToast("Messenger routing started instantly")} className="bg-neutral-100 font-bold p-2.5 rounded-lg tracking-wider text-[10px] uppercase text-neutral-700">Messenger</button>
                </div>
              </div>
            </div>
          )}

          {/* 20. Customer Support Screen */}
          {activeScreen === "Customer Support" && (
            <div className="px-5 pt-4 animate-fadeIn font-sans pb-12">
              <div className="flex items-center gap-3 mb-4">
                <button onClick={navigateBack} className="text-neutral-800"><ArrowLeft className="w-5 h-5" /></button>
                <h2 className="text-lg font-serif text-black font-extrabold uppercase">Concierge Helpline</h2>
              </div>

              {supportSuccess ? (
                <div className="text-center py-16 bg-white border border-neutral-100 p-6 rounded-2xl shadow-sm text-xs font-sans">
                  <CheckCircle className="w-12 h-12 text-[#C6A87C] mx-auto mb-4" />
                  <h3 className="font-serif font-black text-sm uppercase">Inquiry Received Successfully</h3>
                  <p className="text-neutral-500 leading-relaxed mt-2">
                    Our digital menswear concierges are reviewing your ticket. A specialist stylist will reach out to +880 {supportPhone} within 4 hours.
                  </p>
                  <button 
                    onClick={() => {
                      setSupportSuccess(false);
                      setSupportName("");
                      setSupportPhone("");
                      setSupportMsg("");
                      navigateTo("Home");
                    }}
                    className="mt-6 bg-black text-white font-bold tracking-widest text-[9px] uppercase px-5 py-2.5 rounded-lg"
                  >
                    Go Back Home
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-xs text-neutral-550 leading-relaxed">
                    Experiencing sizing dilemmas, bespoke wedding coordinator queries or pending bKash audit issues? Submit your query to get immediate concierge helpline.
                  </p>

                  <form onSubmit={handleSupportInquiry} className="space-y-4 text-xs font-sans bg-white border border-neutral-100 p-4 rounded-2.5xl shadow-sm">
                    <div>
                      <label className="block text-[9px] font-bold text-neutral-400 uppercase tracking-widest mb-1 font-mono">Full Name *</label>
                      <input 
                        type="text" 
                        required
                        value={supportName}
                        onChange={(e) => setSupportName(e.target.value)}
                        className="bg-neutral-50 rounded-lg p-2.5 w-full outline-none border border-neutral-150 focus:border-black"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label className="block text-[9px] font-bold text-neutral-400 uppercase tracking-widest mb-1 font-mono">Phone Helpline *</label>
                      <input 
                        type="tel" 
                        required
                        value={supportPhone}
                        onChange={(e) => setSupportPhone(e.target.value)}
                        className="bg-neutral-50 rounded-lg p-2.5 w-full outline-none border border-neutral-150 focus:border-black"
                        placeholder="01712345678"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[9px] font-bold text-neutral-400 uppercase tracking-widest mb-1 font-mono">Bespoke Order ID</label>
                        <input 
                          type="text" 
                          value={supportOrderId}
                          onChange={(e) => setSupportOrderId(e.target.value.toUpperCase())}
                          className="bg-neutral-50 rounded-lg p-2.5 w-full outline-none border border-neutral-150"
                          placeholder="VIRSA12345"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-neutral-400 uppercase tracking-widest mb-1 font-mono">Issue Category</label>
                        <select 
                          value={supportIssueType}
                          onChange={(e) => setSupportIssueType(e.target.value)}
                          className="bg-neutral-50 rounded-lg p-2.5 w-full outline-none border border-neutral-150 font-semibold"
                        >
                          <option value="Bespoke Sizing Help">Sizing Help</option>
                          <option value="bKash Audit Pending">Payment Issue</option>
                          <option value="Dispatch Query">Delivery Help</option>
                          <option value="Custom Alterations">Return / Exchange</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[9px] font-bold text-neutral-400 uppercase tracking-widest mb-1 font-mono">Detailed Inquiry *</label>
                      <textarea 
                        required
                        value={supportMsg}
                        onChange={(e) => setSupportMsg(e.target.value)}
                        className="bg-neutral-50 rounded-lg p-2.5 w-full outline-none border border-neutral-150 focus:border-black h-20 resize-none leading-relaxed"
                        placeholder="Mention fabrication requirements, care support, etc."
                      />
                    </div>

                    <button 
                      type="submit"
                      className="w-full bg-[#C6A87C] text-black font-extrabold text-[10px] tracking-widest uppercase py-3.5 rounded-lg hover:bg-black hover:text-white transition-all shadow-sm"
                    >
                      SUBMIT CONCIERGE REQUEST
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}

          {/* 21. Return / Exchange Request Screen */}
          {activeScreen === "Return Request" && (
            <div className="px-5 pt-4 animate-fadeIn font-sans pb-12">
              <div className="flex items-center gap-3 mb-4">
                <button onClick={navigateBack} className="text-neutral-800"><ArrowLeft className="w-5 h-5" /></button>
                <h2 className="text-lg font-serif text-black font-extrabold uppercase">Return / Exchange Request</h2>
              </div>

              {retSuccess ? (
                <div className="text-center py-16 bg-white border border-neutral-100 p-6.5 rounded-2xl shadow-sm text-xs font-sans">
                  <Check className="w-12 h-12 text-[#C6A87C] mx-auto mb-4 border border-[#C6A87C] rounded-full p-2" />
                  <h3 className="font-serif font-black text-sm uppercase">Request Sent</h3>
                  <p className="text-neutral-500 leading-relaxed mt-2">
                    Your exchange/return constraint register successfully for order ID: <b>{retOrderId}</b>. We will audit fabric conditions and coordinate pick-up courier metrics.
                  </p>
                  <button 
                    onClick={() => {
                      setRetSuccess(false);
                      setRetReason("");
                      setRetDetails("");
                      navigateTo("Home");
                    }}
                    className="mt-6 bg-black text-white font-bold tracking-widest text-[9px] uppercase px-5 py-2.5 rounded-lg"
                  >
                    Return Home
                  </button>
                </div>
              ) : (
                <form onSubmit={handleReturnRequestSubmit} className="space-y-4 text-xs font-sans">
                  {/* Selected Item info */}
                  <div className="bg-white border border-neutral-100 rounded-2xl p-3.5 flex gap-3 shadow-xs">
                    <div className="w-16 h-20 bg-neutral-100 rounded-xl overflow-hidden shrink-0">
                      <img src="https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=250&auto=format&fit=crop" alt="Return Panjabi" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <span className="text-[9px] text-[#C6A87C] font-mono block">Active Order: #VIRSA12345</span>
                      <h4 className="text-xs font-serif font-black text-neutral-800 mt-0.5">Premium Embroidered Panjabi</h4>
                      <p className="text-[10px] text-neutral-550 mt-1">Size: M | Color: Classic Ivory</p>
                    </div>
                  </div>

                  {/* Toggle return / exchange */}
                  <div>
                    <label className="block text-[9px] font-bold text-neutral-400 uppercase tracking-widest mb-1.5 font-mono">Preferred Outcome</label>
                    <div className="grid grid-cols-2 gap-2 bg-neutral-100 rounded-lg p-1 border border-neutral-200">
                      <button 
                        type="button"
                        onClick={() => setRetType("return")}
                        className={`py-2 text-center text-[10px] font-bold uppercase rounded-md tracking-wider transition-all ${retType === "return" ? "bg-black text-white shadow-xs" : "text-neutral-550"}`}
                      >
                        Refund / Return
                      </button>
                      <button 
                        type="button"
                        onClick={() => setRetType("exchange")}
                        className={`py-2 text-center text-[10px] font-bold uppercase rounded-md tracking-wider transition-all ${retType === "exchange" ? "bg-black text-white shadow-xs" : "text-neutral-550"}`}
                      >
                        Size Exchange
                      </button>
                    </div>
                  </div>

                  {retType === "exchange" && (
                    <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-150 space-y-2">
                      <label className="block text-[9.5px] font-bold text-neutral-600 uppercase tracking-widest mb-1">Select Replacement Size *</label>
                      <div className="flex gap-2">
                        {["M", "L", "XL"].map(sz => (
                          <button 
                            key={sz}
                            type="button"
                            onClick={() => setRetExchangeSize(sz)}
                            className={`w-10 h-10 border rounded-lg text-xs font-bold ${retExchangeSize === sz ? "border-black bg-black text-white" : "border-neutral-200 text-neutral-700 bg-white"}`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Dropdown select reasons */}
                  <div>
                    <label className="block text-[9px] font-bold text-neutral-400 uppercase tracking-widest mb-1 font-mono">Reason for Request *</label>
                    <select 
                      required
                      value={retReason}
                      onChange={(e) => setRetReason(e.target.value)}
                      className="bg-neutral-50 rounded-lg p-2.5 w-full border border-neutral-150 outline-none font-semibold text-neutral-800"
                    >
                      <option value="">Select reason...</option>
                      <option value="Incorrect Sizing">Chest / Neck fits too tight</option>
                      <option value="Fabric expectations">Fabric color texture feel</option>
                      <option value="Transit damaged">Frayed thread during untangling</option>
                      <option value="Other">Other custom constraints</option>
                    </select>
                  </div>

                  {/* Message Detail */}
                  <div>
                    <label className="block text-[9px] font-bold text-neutral-400 uppercase tracking-widest mb-1 font-mono font-bold">Write Specification details *</label>
                    <textarea 
                      required
                      value={retDetails}
                      onChange={(e) => setRetDetails(e.target.value)}
                      placeholder="e.g. Need one size up chest, shoulder fits fine."
                      className="bg-neutral-50 rounded-lg p-2.5 w-full border border-neutral-150 outline-none h-16 resize-none leading-relaxed"
                    />
                  </div>

                  {/* Mock Upload attachment */}
                  <div>
                    <label className="block text-[9px] font-bold text-neutral-400 tracking-wider uppercase mb-1.5 font-mono">Attach Photos (Optional)</label>
                    <button 
                      type="button"
                      onClick={() => {
                        setRetMockUploaded(true);
                        triggerToast("MOCK PHOTO successfully submitted for inspection!");
                      }}
                      className="w-full bg-white border border-dashed border-neutral-200 hover:border-black rounded-lg p-4 font-mono text-[10px] text-neutral-400 text-center uppercase"
                    >
                      {retMockUploaded ? "✓ Photo added: Panjabi_collar_frayed.jpg" : "Attach high-res photo of tags & packaging"}
                    </button>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-black text-white text-xs font-bold tracking-widest py-3.5 rounded-lg uppercase shadow-sm"
                  >
                    Submit Request
                  </button>
                </form>
              )}
            </div>
          )}

        </div>

        {/* Persistent Bottom Tab Navigation Frame inside phone size */}
        {authenticated && activeScreen !== "Splash Screen" && activeScreen !== "Onboarding Screen" && (
          <div className="absolute bottom-0 left-0 w-full h-[58px] bg-[#FDF8F8]/95 backdrop-blur-md border-t border-neutral-200 flex justify-around items-center px-4 z-40">
            {[
              { id: "Home", label: "Home", icon: <Menu className="w-5 h-5 shrink-0" /> },
              { id: "Categories", label: "Categories", icon: <Menu className="w-5 h-5 shrink-0 rotate-90" /> },
              { id: "Search", label: "Search", icon: <Search className="w-5 h-5 shrink-0" /> },
              { id: "Cart", label: "Cart", icon: <ShoppingBag className="w-5 h-5 shrink-0" /> },
              { id: "Profile", label: "Account", icon: <User className="w-5 h-5 shrink-0" /> },
            ].map((tab) => {
              const isActive = activeScreen === tab.id || (tab.id === "Home" && ["Product Detail", "Product List", "Saved Addresses", "Order Tracking", "Order Success", "Showroom Location", "Customer Support", "Return Request"].includes(activeScreen));
              return (
                <button 
                  key={tab.id}
                  onClick={() => {
                    setSelectedSize("");
                    if (tab.id === "Cart") {
                      navigateTo("Cart");
                    } else if (tab.id === "Profile") {
                      navigateTo("Profile");
                    } else if (tab.id === "Search") {
                      navigateTo("Search");
                    } else if (tab.id === "Categories") {
                      navigateTo("Categories");
                    } else {
                      navigateTo("Home");
                    }
                  }}
                  className={`flex flex-col items-center justify-center text-center py-1 transition-all flex-1 ${isActive ? "text-[#C6A87C] font-black scale-102" : "text-neutral-400 opacity-80"}`}
                >
                  {tab.icon}
                  <span className="text-[8px] font-bold uppercase tracking-widest mt-0.5">{tab.label}</span>
                </button>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};
