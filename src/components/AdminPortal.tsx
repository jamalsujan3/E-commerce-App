import React, { useState } from "react";
import { 
  LayoutDashboard, Package, Grid, Layers, ShoppingBag, CreditCard, Users, 
  Percent, Image as ImageIcon, Bell, BarChart2, Settings2, ShieldCheck, 
  CheckCircle, AlertCircle, Phone, ArrowUpRight, TrendingUp, Info, LogOut
} from "lucide-react";
import { Product, Order, NotificationItem, Category } from "../types";

// Modular Imports
import { AdminDashboardTab } from "./AdminDashboardTab";
import { AdminProductsTab } from "./AdminProductsTab";
import { AdminOrdersTab } from "./AdminOrdersTab";
import { AdminMarketingTab } from "./AdminMarketingTab";

interface AdminPortalProps {
  products: Product[];
  orders: Order[];
  notifications: NotificationItem[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  setNotifications: React.Dispatch<React.SetStateAction<NotificationItem[]>>;
  onAddNotification: (notification: NotificationItem) => void;
  onUpdateOrderStatus: (orderId: string, newStatus: string) => void;
}

type SidebarSelection = 
  | "Dashboard"
  | "Products"
  | "Categories"
  | "Collections"
  | "Orders"
  | "Payments"
  | "Customers"
  | "Coupons"
  | "Banners"
  | "Notifications"
  | "Reports"
  | "Settings";

export const AdminPortal: React.FC<AdminPortalProps> = ({
  products,
  orders,
  notifications,
  setProducts,
  setOrders,
  setNotifications,
  onAddNotification,
  onUpdateOrderStatus
}) => {
  // 12 Sidebar Selection options requested by user
  const [activeItem, setActiveItem] = useState<SidebarSelection>("Dashboard");
  
  // Internal tab state routing
  const [activeTab, setActiveTab] = useState<"dashboard" | "products" | "orders" | "marketing">("dashboard");
  const [productsSubtab, setProductsSubtab] = useState<"products" | "categories" | "collections">("products");
  const [ordersSubtab, setOrdersSubtab] = useState<"orders" | "payments" | "returns">("orders");
  const [marketingSubtab, setMarketingSubtab] = useState<"coupons" | "banners" | "notifications" | "customers" | "users" | "config">("coupons");

  // Operational states managed inside AdminPortal
  const [categories, setCategories] = useState<Category[]>([
    { id: "cat-panjabi", name: "Premium Panjabi", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=150&auto=format&fit=crop", count: products.filter(p => p.sku?.includes("PAN") || p.name?.toLowerCase().includes("panjabi")).length || 10 },
    { id: "cat-koti", name: "Luxury Koti", image: "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?q=80&w=110&auto=format&fit=crop", count: 4 },
    { id: "cat-sherwani", name: "Royal Sherwani", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=150&auto=format&fit=crop", count: 2 },
    { id: "cat-pajama", name: "Visual Pajama", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=150&auto=format&fit=crop", count: 5 }
  ]);

  const [collections, setCollections] = useState<string[]>([
    "Eid Collection 2026",
    "Bridal Heritage Custom",
    "Summer Cotton Essentials",
    "Royal Festive Couture"
  ]);

  // Toast notifications for administrative operators
  const [adminToast, setAdminToast] = useState<string | null>(null);

  const triggerAdminToastHelper = (msg: string) => {
    setAdminToast(msg);
    setTimeout(() => setAdminToast(null), 3800);
  };

  // Helper handling sidebar clicks & mapping to structured sub-tab states
  const handleSidebarClick = (item: SidebarSelection) => {
    setActiveItem(item);
    
    switch (item) {
      case "Dashboard":
        setActiveTab("dashboard");
        break;
      case "Reports":
        setActiveTab("dashboard");
        break;
      case "Products":
        setActiveTab("products");
        setProductsSubtab("products");
        break;
      case "Categories":
        setActiveTab("products");
        setProductsSubtab("categories");
        break;
      case "Collections":
        setActiveTab("products");
        setProductsSubtab("collections");
        break;
      case "Orders":
        setActiveTab("orders");
        setOrdersSubtab("orders");
        break;
      case "Payments":
        setActiveTab("orders");
        setOrdersSubtab("payments");
        break;
      case "Customers":
        setActiveTab("marketing");
        setMarketingSubtab("customers");
        break;
      case "Coupons":
        setActiveTab("marketing");
        setMarketingSubtab("coupons");
        break;
      case "Banners":
        setActiveTab("marketing");
        setMarketingSubtab("banners");
        break;
      case "Notifications":
        setActiveTab("marketing");
        setMarketingSubtab("notifications");
        break;
      case "Settings":
        setActiveTab("marketing");
        setMarketingSubtab("config");
        break;
    }
  };

  // Safe wrapper for clicking recent order code inside central report charts
  const handleSelectOrderCode = (orderId: string) => {
    setActiveItem("Orders");
    setActiveTab("orders");
    setOrdersSubtab("orders");
    // Handled inside sub-component using auto-select triggers
  };

  return (
    <div className="flex h-[750px] w-full bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl relative font-sans text-neutral-800 antialiased">
      
      {/* Toast Notification for admin tasks */}
      {adminToast && (
        <div className="fixed top-24 right-12 bg-neutral-950 border border-[#C6A87C] text-white px-4 py-3 rounded-2xl text-xs font-bold font-mono z-50 flex items-center gap-2 shadow-2xl animate-fadeIn">
          <CheckCircle className="w-4 h-4 text-[#C6A87C] shrink-0" />
          <span>{adminToast}</span>
        </div>
      )}

      {/* COLUMN 1: DARK SIDEBAR: Luxurious Dark Slate styled sidebar */}
      <aside className="w-64 bg-neutral-950 p-5 flex flex-col justify-between border-r border-neutral-850 shrink-0 select-none">
        <div className="space-y-6">
          {/* Brand header details */}
          <div className="border-b border-neutral-850 pb-4">
            <span className="text-[9px] text-[#C6A87C] font-mono tracking-widest font-black uppercase">VIRSA BRANDS GROUP</span>
            <h2 className="text-lg font-serif font-black text-white tracking-wide uppercase mt-0.5">Control Desk</h2>
            <div className="flex items-center gap-2 mt-2 bg-neutral-900 p-2 rounded-xl border border-neutral-850">
              <div className="w-6 h-6 rounded-full bg-[#C6A87C]/20 flex items-center justify-center font-bold text-[#C6A87C] text-xs">A</div>
              <div>
                <p className="text-[10px] text-white font-bold font-sans">Ariful Islam</p>
                <p className="text-[8.5px] text-[#C6A87C] font-semibold font-mono tracking-wider">SUPER ADMIN SEAT</p>
              </div>
            </div>
          </div>

          {/* Navigation Links sidebar array */}
          <nav className="space-y-1 max-h-[460px] overflow-y-auto pr-1">
            <span className="block text-[8.5px] text-neutral-510 font-bold tracking-widest uppercase mb-1.5 font-mono px-2">MAIN SYSTEM</span>
            
            <button 
              onClick={() => handleSidebarClick("Dashboard")}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-extrabold transition-all uppercase tracking-wider text-left ${activeItem === "Dashboard" ? "bg-[#C6A87C]/15 text-[#C6A87C] font-black" : "text-neutral-400 hover:text-white"}`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard</span>
            </button>

            <button 
              onClick={() => handleSidebarClick("Products")}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-extrabold transition-all uppercase tracking-wider text-left ${activeItem === "Products" ? "bg-[#C6A87C]/15 text-[#C6A87C]" : "text-neutral-400 hover:text-white"}`}
            >
              <Package className="w-4 h-4" />
              <span>Products</span>
            </button>

            <button 
              onClick={() => handleSidebarClick("Categories")}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-extrabold transition-all uppercase tracking-wider text-left ${activeItem === "Categories" ? "bg-[#C6A87C]/15 text-[#C6A87C]" : "text-neutral-400 hover:text-white"}`}
            >
              <Grid className="w-4 h-4" />
              <span>Categories</span>
            </button>

            <button 
              onClick={() => handleSidebarClick("Collections")}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-extrabold transition-all uppercase tracking-wider text-left ${activeItem === "Collections" ? "bg-[#C6A87C]/15 text-[#C6A87C]" : "text-neutral-400 hover:text-white"}`}
            >
              <Layers className="w-4 h-4" />
              <span>Collections</span>
            </button>

            <span className="block text-[8.5px] text-neutral-510 font-bold tracking-widest uppercase mt-4 mb-1.5 font-mono px-2">OPERATIONS</span>

            <button 
              onClick={() => handleSidebarClick("Orders")}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-extrabold transition-all uppercase tracking-wider text-left ${activeItem === "Orders" ? "bg-[#C6A87C]/15 text-[#C6A87C]" : "text-neutral-400 hover:text-white"}`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Orders</span>
            </button>

            <button 
              onClick={() => handleSidebarClick("Payments")}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-extrabold transition-all uppercase tracking-wider text-left ${activeItem === "Payments" ? "bg-[#C6A87C]/15 text-[#C6A87C]" : "text-neutral-400 hover:text-white"}`}
            >
              <CreditCard className="w-4 h-4" />
              <span>Payments</span>
            </button>

            <button 
              onClick={() => handleSidebarClick("Customers")}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-extrabold transition-all uppercase tracking-wider text-left ${activeItem === "Customers" ? "bg-[#C6A87C]/15 text-[#C6A87C]" : "text-neutral-400 hover:text-white"}`}
            >
              <Users className="w-4 h-4" />
              <span>Customers</span>
            </button>

            <span className="block text-[8.5px] text-neutral-510 font-bold tracking-widest uppercase mt-4 mb-1.5 font-mono px-2">MARKETING</span>

            <button 
              onClick={() => handleSidebarClick("Coupons")}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-extrabold transition-all uppercase tracking-wider text-left ${activeItem === "Coupons" ? "bg-[#C6A87C]/15 text-[#C6A87C]" : "text-neutral-400 hover:text-white"}`}
            >
              <Percent className="w-4 h-4" />
              <span>Coupons</span>
            </button>

            <button 
              onClick={() => handleSidebarClick("Banners")}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-extrabold transition-all uppercase tracking-wider text-left ${activeItem === "Banners" ? "bg-[#C6A87C]/15 text-[#C6A87C]" : "text-neutral-400 hover:text-white"}`}
            >
              <ImageIcon className="w-4 h-4" />
              <span>Banners</span>
            </button>

            <button 
              onClick={() => handleSidebarClick("Notifications")}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-extrabold transition-all uppercase tracking-wider text-left ${activeItem === "Notifications" ? "bg-[#C6A87C]/15 text-[#C6A87C]" : "text-neutral-400 hover:text-white"}`}
            >
              <Bell className="w-4 h-4" />
              <span>Notifications</span>
            </button>

            <span className="block text-[8.5px] text-neutral-510 font-bold tracking-widest uppercase mt-4 mb-1.5 font-mono px-2">ANALYTICS</span>

            <button 
              onClick={() => handleSidebarClick("Reports")}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-extrabold transition-all uppercase tracking-wider text-left ${activeItem === "Reports" ? "bg-[#C6A87C]/15 text-[#C6A87C]" : "text-neutral-400 hover:text-white"}`}
            >
              <BarChart2 className="w-4 h-4" />
              <span>Reports</span>
            </button>

            <button 
              onClick={() => handleSidebarClick("Settings")}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-extrabold transition-all uppercase tracking-wider text-left ${activeItem === "Settings" ? "bg-[#C6A87C]/15 text-[#C6A87C]" : "text-neutral-400 hover:text-white"}`}
            >
              <Settings2 className="w-4 h-4" />
              <span>Settings</span>
            </button>
          </nav>
        </div>

        {/* Footer logout status */}
        <div className="border-t border-neutral-850 pt-4 flex justify-between items-center text-[10px] text-neutral-500 font-mono font-bold">
          <span className="flex items-center gap-1">● Live Server</span>
          <span className="text-neutral-600 hover:text-[#C6A87C] cursor-pointer">v1.2.6</span>
        </div>
      </aside>

      {/* COLUMN 2: WHITE MAIN PANEL: Super polished light theme control workspace */}
      <main className="flex-1 bg-neutral-50 flex flex-col overflow-hidden text-neutral-900 border-l border-neutral-800">
        
        {/* Workspace Title head bar */}
        <header className="px-6 py-4 bg-white border-b border-neutral-200 shrink-0 flex justify-between items-center">
          <div>
            <span className="text-[9px] text-[#C6A87C] font-mono tracking-widest uppercase font-black">ACTIVE WORKSPACE MODULE</span>
            <div className="flex items-center gap-2 mt-0.5">
              <h1 className="text-lg font-serif font-black uppercase text-neutral-900 tracking-wide">
                {activeItem} Control Desk
              </h1>
              <span className="text-[10px] font-mono font-bold bg-neutral-100 text-neutral-500 px-2.5 py-0.5 rounded-full select-all border border-neutral-200">
                 virsa-admin-node-rest-api:3000
              </span>
            </div>
          </div>

          <div className="flex gap-2.5 items-center">
            <div className="text-right select-none">
              <p className="text-xs font-black text-neutral-900 leading-tight">Ariful Islam Group Ltd.</p>
              <p className="text-[9.5px] text-neutral-400 font-mono font-bold">Merchant verification: Cleared</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-[#C6A87C]/10 flex items-center justify-center text-[#C6A87C] border border-[#C6A87C]/20 shadow-sm cursor-pointer">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
        </header>

        {/* Dynamic sub tab rendering workspace container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* 1. DASHBOARD VIEW */}
          {activeTab === "dashboard" && (
            <AdminDashboardTab 
              products={products}
              orders={orders}
              onNavigateToTab={(tab: any) => handleSidebarClick(tab)}
              onSelectOrder={handleSelectOrderCode}
            />
          )}

          {/* 2. CATALOG MANAGEMENT VIEW */}
          {activeTab === "products" && (
            <AdminProductsTab 
              products={products}
              setProducts={setProducts}
              categories={categories}
              setCategories={setCategories}
              collections={collections}
              setCollections={setCollections}
              triggerAdminToast={triggerAdminToastHelper}
            />
          )}

          {/* 3. ORDER PROCESSING VIEW */}
          {activeTab === "orders" && (
            <AdminOrdersTab 
              orders={orders}
              setOrders={setOrders}
              notifications={notifications}
              setNotifications={setNotifications}
              onAddNotification={onAddNotification}
              triggerAdminToast={triggerAdminToastHelper}
            />
          )}

          {/* 4. MARKETING, ALERTS & OPTIONS VIEWS */}
          {activeTab === "marketing" && (
            <AdminMarketingTab 
              notifications={notifications}
              setNotifications={setNotifications}
              onAddNotification={onAddNotification}
              triggerAdminToast={triggerAdminToastHelper}
            />
          )}

        </div>
      </main>

    </div>
  );
};
