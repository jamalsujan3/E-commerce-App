import React, { useState } from "react";
import { 
  Percent, Image as ImageIcon, Bell, Settings2, ShieldAlert, Sliders, Users, Trash2, 
  PlusCircle, Edit, Check, Eye, Send, Lock, UserX, UserCheck, Shield, HelpCircle, Info
} from "lucide-react";
import { NotificationItem } from "../types";

interface CouponItem {
  code: string;
  discountPercent: number;
  minSpend: number;
  expiryDate: string;
  isActive: boolean;
}

interface BannerItem {
  id: string;
  title: string;
  tagline: string;
  imageUrl: string;
  isActive: boolean;
}

interface AdminUser {
  name: string;
  email: string;
  role: "Super Admin" | "Order Manager" | "Inventory staff";
  lastLogin: string;
}

interface CustomerRecord {
  id: string;
  fullName: string;
  phone: string;
  district: string;
  totalOrders: number;
  totalSpend: number;
  status: "Active" | "Suspended";
}

interface AdminMarketingTabProps {
  notifications: NotificationItem[];
  setNotifications: React.Dispatch<React.SetStateAction<NotificationItem[]>>;
  onAddNotification: (notification: NotificationItem) => void;
  triggerAdminToast: (msg: string) => void;
}

export const AdminMarketingTab: React.FC<AdminMarketingTabProps> = ({
  notifications,
  setNotifications,
  onAddNotification,
  triggerAdminToast
}) => {
  const [activeSubtab, setActiveSubtab] = useState<"coupons" | "banners" | "notifications" | "customers" | "users" | "config">("coupons");
  
  // 1. Coupons States
  const [coupons, setCoupons] = useState<CouponItem[]>([
    { code: "EID2026", discountPercent: 20, minSpend: 5000, expiryDate: "2026-06-25", isActive: true },
    { code: "VIRSA10", discountPercent: 10, minSpend: 0, expiryDate: "2026-12-31", isActive: true },
    { code: "WEDDING500", discountPercent: 15, minSpend: 10000, expiryDate: "2026-08-12", isActive: true }
  ]);
  const [showAddCoupon, setShowAddCoupon] = useState(false);
  const [newCode, setNewCode] = useState("");
  const [newDiscount, setNewDiscount] = useState(15);
  const [newMinSpend, setNewMinSpend] = useState(2000);
  const [newExpiry, setNewExpiry] = useState("2026-07-15");

  // 2. Banners States
  const [banners, setBanners] = useState<BannerItem[]>([
    { 
      id: "ban-001", 
      title: "Eid Ul Adha Luxury Ensemble", 
      tagline: "Experience dapper, artisanal-crafted luxury", 
      imageUrl: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=650&auto=format&fit=crop", 
      isActive: true 
    },
    { 
      id: "ban-002", 
      title: "Sherwani Bridal Craft 2026", 
      tagline: "Bespoke handcrafted silk fabrics tailored uniquely for you", 
      imageUrl: "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?q=80&w=650&auto=format&fit=crop", 
      isActive: true 
    }
  ]);
  const [showAddBanner, setShowAddBanner] = useState(false);
  const [bTitle, setBTitle] = useState("");
  const [bTagline, setBTagline] = useState("");
  const [bUrl, setBUrl] = useState("");

  // 3. Push notifications state
  const [notifHeader, setNotifHeader] = useState("");
  const [notifBody, setNotifBody] = useState("");
  const [notifType, setNotifType] = useState<"news" | "order" | "stock" | "payment">("news");

  // 4. Customers States
  const [customers, setCustomers] = useState<CustomerRecord[]>([
    { id: "CUST-009", fullName: "Ariful Islam", phone: "+880 1712-345678", district: "Dhaka", totalOrders: 4, totalSpend: 24500, status: "Active" },
    { id: "CUST-012", fullName: "Maria Sultana", phone: "+880 1819-876543", district: "Chittagong", totalOrders: 2, totalSpend: 14200, status: "Active" },
    { id: "CUST-015", fullName: "Zahed Hassan", phone: "+880 1911-554433", district: "Sylhet", totalOrders: 1, totalSpend: 4000, status: "Active" },
    { id: "CUST-018", fullName: "Tabassum Niaz", phone: "+880 1515-223344", district: "Dhaka", totalOrders: 5, totalSpend: 45600, status: "Active" }
  ]);
  const [custSearch, setCustSearch] = useState("");

  // 5. Admin Users configuration
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>([
    { name: "Ariful Islam", email: "ariful.islam@virsa.com", role: "Super Admin", lastLogin: "Active Now" },
    { name: "Sujan Ahmed", email: "sujan.ahmed@virsa.com", role: "Order Manager", lastLogin: "2 hours ago" },
    { name: "Tasnim Kabir", email: "tasnim.kabir@virsa.com", role: "Inventory staff", lastLogin: "May 21, 2026" }
  ]);
  const [showAddUser, setShowAddUser] = useState(false);
  const [uName, setUName] = useState("");
  const [uEmail, setUEmail] = useState("");
  const [uRole, setURole] = useState<"Super Admin" | "Order Manager" | "Inventory staff">("Order Manager");

  // 6. Config Settings parameters
  const [vatPercent, setVatPercent] = useState(5);
  const [deliveryDhaka, setDeliveryDhaka] = useState(80);
  const [deliveryOut, setDeliveryOut] = useState(150);
  const [debugLogEnabled, setDebugLogEnabled] = useState(true);

  // Vouchers processors
  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode) return;
    const item: CouponItem = {
      code: newCode.toUpperCase().replace(/\s+/g, ""),
      discountPercent: newDiscount,
      minSpend: newMinSpend,
      expiryDate: newExpiry,
      isActive: true
    };
    setCoupons(prev => [item, ...prev]);
    triggerAdminToast(`Coupon code ${item.code} launched successfully!`);
    setShowAddCoupon(false);
    setNewCode("");
  };

  const toggleCoupon = (code: string) => {
    setCoupons(prev => prev.map(c => c.code === code ? { ...c, isActive: !c.isActive } : c));
    triggerAdminToast(`Coupon status changed.`);
  };

  const deleteCoupon = (code: string) => {
    setCoupons(prev => prev.filter(c => c.code !== code));
    triggerAdminToast(`Promo code ${code} deleted permanently.`);
  };

  // Banners processors
  const handleCreateBanner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bTitle) return;
    const item: BannerItem = {
      id: "ban-" + Date.now(),
      title: bTitle,
      tagline: bTagline,
      imageUrl: bUrl || "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=650&auto=format&fit=crop",
      isActive: true
    };
    setBanners(prev => [item, ...prev]);
    triggerAdminToast(`Banner hero campaign published: ${bTitle}`);
    setShowAddBanner(false);
    setBTitle("");
    setBTagline("");
    setBUrl("");
  };

  const toggleBanner = (id: string) => {
    setBanners(prev => prev.map(b => b.id === id ? { ...b, isActive: !b.isActive } : b));
    triggerAdminToast(`Campaign banner state shifted.`);
  };

  const deleteBanner = (id: string) => {
    setBanners(prev => prev.filter(b => b.id !== id));
    triggerAdminToast(`Banner visual cleared.`);
  };

  // Dispatch Push Notifications
  const handleSendNotification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifHeader || !notifBody) {
      triggerAdminToast("Error: Empty notification params");
      return;
    }

    onAddNotification({
      id: "notif-direct-" + Date.now(),
      title: notifHeader,
      body: notifBody,
      timeAgo: "JUST NOW",
      isUnread: true,
      type: notifType
    });

    triggerAdminToast("Sent Push Broadcast alert to customer devices!");
    setNotifHeader("");
    setNotifBody("");
  };

  // Customer lock/toggle
  const toggleCustStatus = (id: string) => {
    setCustomers(prev => prev.map(c => {
      if (c.id === id) {
        const nextState = c.status === "Active" ? "Suspended" : "Active";
        triggerAdminToast(`Client account status changed to: ${nextState}`);
        return { ...c, status: nextState as any };
      }
      return c;
    }));
  };

  // Staff creation
  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uName || !uEmail) return;
    const u: AdminUser = {
      name: uName,
      email: uEmail,
      role: uRole,
      lastLogin: "Never logged in"
    };
    setAdminUsers(prev => [...prev, u]);
    triggerAdminToast(`Staff seat mapped for ${uName}`);
    setShowAddUser(false);
    setUName("");
    setUEmail("");
  };

  const handleUpdateStoreSettings = (e: React.FormEvent) => {
    e.preventDefault();
    triggerAdminToast("Brand configuration and margins updated successfully.");
  };

  const filteredCustomers = customers.filter(c => 
    c.fullName.toLowerCase().includes(custSearch.toLowerCase()) || 
    c.phone.includes(custSearch) ||
    c.district.toLowerCase().includes(custSearch.toLowerCase())
  );

  return (
    <div className="space-y-6 pt-1 font-sans animate-fadeIn">
      
      {/* Tab select bar */}
      <div className="flex border-b border-neutral-200 pb-3 justify-between items-center bg-white p-4 rounded-xl shadow-sm">
        <div className="flex gap-1.5 bg-neutral-100 p-1 rounded-xl text-xs font-bold font-mono text-neutral-510 select-none">
          <button 
            onClick={() => setActiveSubtab("coupons")}
            className={`px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all ${activeSubtab === "coupons" ? "bg-white text-neutral-900 shadow-sm" : "hover:text-black"}`}
          >
            <Percent className="w-3.5 h-3.5" /> Promo Vouchers
          </button>
          <button 
            onClick={() => setActiveSubtab("banners")}
            className={`px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all ${activeSubtab === "banners" ? "bg-white text-neutral-900 shadow-sm" : "hover:text-black"}`}
          >
            <ImageIcon className="w-3.5 h-3.5" /> Hero Banners
          </button>
          <button 
            onClick={() => setActiveSubtab("notifications")}
            className={`px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all relative ${activeSubtab === "notifications" ? "bg-white text-neutral-900 shadow-sm" : "hover:text-black"}`}
          >
            <Bell className="w-3.5 h-3.5" /> Live Broadcast
          </button>
          <button 
            onClick={() => setActiveSubtab("customers")}
            className={`px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all ${activeSubtab === "customers" ? "bg-white text-neutral-900 shadow-sm" : "hover:text-black"}`}
          >
            <Users className="w-3.5 h-3.5" /> Client Databases
          </button>
          <button 
            onClick={() => setActiveSubtab("users")}
            className={`px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all ${activeSubtab === "users" ? "bg-white text-neutral-900 shadow-sm" : "hover:text-black"}`}
          >
            <Shield className="w-3.5 h-3.5" /> Admin Seats
          </button>
          <button 
            onClick={() => setActiveSubtab("config")}
            className={`px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all ${activeSubtab === "config" ? "bg-white text-neutral-900 shadow-sm" : "hover:text-black"}`}
          >
            <Settings2 className="w-3.5 h-3.5" /> Options
          </button>
        </div>
      </div>

      {/* SUBTAB 1: PROMO VOUCHERS LIST */}
      {activeSubtab === "coupons" && (
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-neutral-200 shadow-sm">
            <div>
              <h4 className="font-serif font-black text-xs text-neutral-900 uppercase">Promo Vouchers configuration</h4>
              <p className="text-[10px] text-neutral-450 mt-0.5">Voucher code overrides used on client checkouts</p>
            </div>
            <button 
              onClick={() => setShowAddCoupon(true)}
              className="bg-[#C6A87C] text-black font-black text-xs px-4 py-2 rounded-lg uppercase tracking-wider font-mono flex items-center gap-1.5 border hover:bg-neutral-900 hover:text-white transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" /> Issue Coupon
            </button>
          </div>

          <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-sm">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-200 text-[10px] font-mono uppercase font-bold text-neutral-500 tracking-wider">
                  <th className="p-3">Coupon Code</th>
                  <th className="p-3">Discount Split</th>
                  <th className="p-3">Min. Required Spend</th>
                  <th className="p-3">Expiry Date</th>
                  <th className="p-3">Voucher Status</th>
                  <th className="p-3 text-right">Settings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 font-sans text-neutral-700">
                {coupons.map(c => (
                  <tr key={c.code} className="hover:bg-neutral-50/50 transition-colors">
                    <td className="p-3 font-mono font-bold text-neutral-900 select-all">{c.code}</td>
                    <td className="p-3 font-semibold text-neutral-800">{c.discountPercent}% OFF</td>
                    <td className="p-3 font-serif">৳{c.minSpend.toLocaleString()} BDT</td>
                    <td className="p-3 font-mono text-neutral-400 font-bold">{c.expiryDate}</td>
                    <td className="p-3">
                      <button 
                        onClick={() => toggleCoupon(c.code)}
                        className={`px-3 py-1 text-[9.5px] rounded-full font-bold font-mono uppercase border ${
                          c.isActive 
                            ? "bg-green-50 text-green-700 border-green-200 hover:bg-red-50 hover:text-red-650 hover:border-red-200" 
                            : "bg-red-50 text-red-650 border-red-200 hover:bg-green-50 hover:text-green-700 hover:border-green-200"
                        }`}
                      >
                        {c.isActive ? "● Active Coupon" : "○ Paused Code"}
                      </button>
                    </td>
                    <td className="p-3 text-right">
                      <button 
                        onClick={() => deleteCoupon(c.code)}
                        className="p-1 rounded bg-neutral-50 text-neutral-400 hover:text-red-650 border select-none border-neutral-154"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBTAB 2: HERO BANNERS MANAGEMENT */}
      {activeSubtab === "banners" && (
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-neutral-200 shadow-sm">
            <div>
              <h4 className="font-serif font-black text-xs text-neutral-950 uppercase">Active Landing Hero Banners</h4>
              <p className="text-[10px] text-neutral-450 mt-0.5">Hero carousel banners rendered on customer applications.</p>
            </div>
            <button 
              onClick={() => setShowAddBanner(true)}
              className="bg-[#C6A87C] text-black font-black text-xs px-4 py-2 rounded-lg uppercase tracking-wider font-mono flex items-center gap-1.5 border hover:bg-neutral-900 hover:text-white transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" /> Add Carousel Sliders
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {banners.map(b => (
              <div key={b.id} className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between group">
                <div className="relative aspect-[16/7] bg-neutral-100 overflow-hidden">
                  <img src={b.imageUrl} alt="" className="w-full h-full object-cover group-hover:scale-105 duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent p-4 flex flex-col justify-end text-white">
                    <span className="text-[#C6A87C] font-mono text-[9px] font-bold uppercase tracking-widest">ACTIVE PROMOTION</span>
                    <h4 className="font-serif font-extrabold text-sm">{b.title}</h4>
                    <p className="text-[10.5px] text-neutral-300 font-medium">{b.tagline}</p>
                  </div>
                </div>

                <div className="p-3.5 flex justify-between items-center text-xs border-t border-neutral-100 font-mono">
                  <span className="text-neutral-400 font-bold">{b.id}</span>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => toggleBanner(b.id)}
                      className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase border ${
                        b.isActive ? "bg-green-50 text-green-700 hover:bg-amber-100" : "bg-neutral-100 text-neutral-500"
                      }`}
                    >
                      {b.isActive ? "Rendering" : "Disabled"}
                    </button>
                    <button onClick={() => deleteBanner(b.id)} className="p-1 px-1.5 rounded bg-red-50 text-red-650">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 3: LIVE BROADCAST NOTIFICATIONS COMPOSE */}
      {activeSubtab === "notifications" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white border border-neutral-200 rounded-2xl p-5 shadow-sm space-y-4">
            <div>
              <h4 className="font-serif font-black text-xs text-neutral-900 uppercase">Live Broadcast composer Desk</h4>
              <p className="text-[10.5px] text-neutral-450">Broadcast instant alert headers immediately down to customer clients</p>
            </div>

            <form onSubmit={handleSendNotification} className="space-y-4 text-xs text-neutral-700">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9.5px] font-bold uppercase tracking-wider mb-1 font-mono text-neutral-400">Campaign Header *</label>
                  <input 
                    type="text" 
                    required 
                    value={notifHeader}
                    onChange={(e) => setNotifHeader(e.target.value)}
                    placeholder="e.g. Traditional Panjabi Flat 15% OFF!"
                    className="bg-neutral-50 p-2.5 rounded-lg w-full border border-neutral-200 outline-none focus:border-[#C6A87C]" 
                  />
                </div>
                <div>
                  <label className="block text-[9.5px] font-bold uppercase tracking-wider mb-1 font-mono text-neutral-400">Broadcast context tag</label>
                  <select 
                    value={notifType} 
                    onChange={(e) => setNotifType(e.target.value as any)}
                    className="bg-neutral-50 p-2.5 rounded-lg w-full border border-neutral-200 font-semibold text-neutral-700"
                  >
                    <option value="news">Promotional News</option>
                    <option value="stock">Low Stock alert rules</option>
                    <option value="order">Billing tracking updates</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[9.5px] font-bold uppercase tracking-wider mb-1 font-mono text-neutral-400">Mobile Alert body text *</label>
                <textarea 
                  required
                  value={notifBody}
                  onChange={(e) => setNotifBody(e.target.value)}
                  placeholder="e.g. Complete checkout in 30 minutes with promo code EID2026 before our premium satin collections sell out completely!"
                  className="bg-neutral-50 p-2.5 rounded-xl border border-neutral-200 w-full h-24 resize-none outline-none focus:border-[#C6A87C] text-neutral-820" 
                />
              </div>

              <button 
                type="submit"
                className="bg-[#C6A87C] text-neutral-950 font-extrabold uppercase p-3 rounded-xl hover:bg-neutral-950 hover:text-white flex items-center justify-center gap-1.5 border border-[#BFA780] shadow"
              >
                <Send className="w-4 h-4" /> Live Broadcast push
              </button>
            </form>
          </div>

          {/* Interactive Phone mockup push preview */}
          <div className="bg-neutral-900 border border-neutral-800 text-white rounded-3xl p-5 shadow-inner flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-[9px] font-mono text-[#C6A87C] font-bold uppercase tracking-wider">Device Push Blueprint</span>
              
              <div className="bg-neutral-950 border border-neutral-850 p-4 rounded-2xl space-y-2 select-none shadow-md">
                <div className="flex justify-between items-center font-mono text-[9px] text-[#C6A87C]">
                  <span className="font-bold flex items-center gap-1">🔔 VIRSA ALERT DESK</span>
                  <span>JUST NOW</span>
                </div>
                <h5 className="text-xs font-serif font-extrabold tracking-wide uppercase">{notifHeader || "Sample Heading Title"}</h5>
                <p className="text-[10px] text-neutral-400 leading-relaxed font-sans">{notifBody || "Sample notification body alert messaging. Fill in elements inside the composing desk to inspect live device templates!"}</p>
              </div>
            </div>

            <p className="text-[9px] font-mono text-neutral-500 leading-normal italic">
              * Push integrations execute standard FCM background messaging, validating immediate user-level wake signals dynamically.
            </p>
          </div>
        </div>
      )}

      {/* SUBTAB 4: ACTIVE CUSTOMERS LIST */}
      {activeSubtab === "customers" && (
        <div className="space-y-4 font-sans text-xs">
          <div className="flex bg-white p-4 rounded-xl border border-neutral-200 justify-between items-center shadow-sm">
            <div className="relative max-w-sm w-full">
              <Sliders className="absolute left-3 top-2.5 w-4 h-4 text-neutral-400" />
              <input 
                type="text" 
                placeholder="Search Client Phone, District or Name..."
                value={custSearch}
                onChange={(e) => setCustSearch(e.target.value)}
                className="bg-neutral-50 pl-9 p-2 rounded-lg w-full outline-none border border-neutral-200"
              />
            </div>
            <span className="text-[10px] font-mono font-bold text-neutral-400">Total Registered: {customers.length}</span>
          </div>

          <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-200 text-[10px] font-mono uppercase font-bold text-neutral-500 tracking-wider">
                  <th className="p-3">Client Code</th>
                  <th className="p-3">Customer Full name</th>
                  <th className="p-3 font-mono">Mobile Contact</th>
                  <th className="p-3">Primary District</th>
                  <th className="p-3">Orders Met.</th>
                  <th className="p-3">Purchases Total</th>
                  <th className="p-3 text-right">Account State</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 text-neutral-700">
                {filteredCustomers.map(c => (
                  <tr key={c.id} className="hover:bg-neutral-50/50 transition-colors">
                    <td className="p-3 font-mono font-bold text-neutral-500">{c.id}</td>
                    <td className="p-3 font-bold text-neutral-900">{c.fullName}</td>
                    <td className="p-3 font-mono select-all font-semibold">{c.phone}</td>
                    <td className="p-3 font-medium text-neutral-600">{c.district}</td>
                    <td className="p-3 font-bold">{c.totalOrders} ord</td>
                    <td className="p-3 font-serif text-neutral-900 font-extrabold">৳{c.totalSpend.toLocaleString()}</td>
                    <td className="p-3 text-right">
                      <button 
                        onClick={() => toggleCustStatus(c.id)}
                        className={`p-1.5 px-3 rounded text-[10.5px] font-mono font-bold uppercase transition-all ${
                          c.status === "Active" 
                            ? "bg-emerald-50 text-emerald-800 border-emerald-250 hover:bg-amber-100 hover:text-amber-800" 
                            : "bg-red-50 text-red-650 hover:bg-green-50 hover:text-green-800"
                        }`}
                      >
                        {c.status}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBTAB 5: ADMIN USERS ROLES CONFIG */}
      {activeSubtab === "users" && (
        <div className="space-y-4 text-xs font-sans">
          <div className="flex bg-white p-4 rounded-xl border border-neutral-200 justify-between items-center shadow-sm">
            <div>
              <h4 className="font-serif font-black text-xs text-neutral-950 uppercase">Secured brand administrative seats</h4>
              <p className="text-[10px] text-neutral-450 mt-0.5">Control panels login permissions and system actions privileges</p>
            </div>
            <button 
              onClick={() => setShowAddUser(true)}
              className="bg-[#C6A87C] text-black font-black text-xs px-4 py-2 rounded-lg uppercase tracking-wider font-mono flex items-center gap-1.5 border hover:bg-neutral-900 hover:text-white transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" /> Add Staff seat
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {adminUsers.map(u => (
              <div key={u.email} className="bg-white border border-neutral-200 rounded-2xl p-5 shadow-sm space-y-3 relative overflow-hidden">
                <div className="absolute right-0 top-0 bg-neutral-100 px-3 py-1 text-[9.5px] font-mono uppercase font-bold text-neutral-500 rounded-bl-xl border-b border-l">
                  {u.role}
                </div>

                <div className="flex gap-3.5 items-center">
                  <div className="w-9 h-9 rounded-full bg-neutral-100 flex items-center justify-center font-bold text-[#C6A87C]">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-neutral-900">{u.name}</h4>
                    <span className="font-mono text-neutral-400 block text-[10.5px] select-all">{u.email}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-neutral-100 flex justify-between font-mono text-[10.5px] text-neutral-510 font-bold">
                  <span>Last Checked In:</span>
                  <span className="text-emerald-600">{u.lastLogin}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 6: INTERNAL SHOP OPTIONS OPTIONS CONFIG */}
      {activeSubtab === "config" && (
        <div className="bg-white border border-neutral-200 rounded-2xl p-5 max-w-xl shadow-sm space-y-4 text-xs text-neutral-700 font-sans">
          <div>
            <h4 className="font-serif font-black text-xs text-neutral-950 uppercase">Operational brand constants</h4>
            <p className="text-[10px] text-neutral-450 mt-0.5">Financial constants overriding invoicing matrices in app checkouts</p>
          </div>

          <form onSubmit={handleUpdateStoreSettings} className="space-y-4 pt-1">
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[9.5px] text-neutral-400 font-bold uppercase mb-1 font-mono">Value Added Tax (%)</label>
                <input type="number" value={vatPercent} onChange={(e) => setVatPercent(Number(e.target.value))} className="bg-neutral-50 p-2.5 rounded-lg border w-full font-mono font-bold" />
              </div>
              <div>
                <label className="block text-[9.5px] text-neutral-400 font-bold uppercase mb-1 font-mono">Dhaka Delivery (BDT)</label>
                <input type="number" value={deliveryDhaka} onChange={(e) => setDeliveryDhaka(Number(e.target.value))} className="bg-neutral-50 p-2.5 rounded-lg border w-full font-mono font-bold" />
              </div>
              <div>
                <label className="block text-[9.5px] text-[#A6A29F] font-bold uppercase mb-1 font-mono">Out-of-Dhaka (BDT)</label>
                <input type="number" value={deliveryOut} onChange={(e) => setDeliveryOut(Number(e.target.value))} className="bg-neutral-50 p-2.5 rounded-lg border w-full font-mono font-bold" />
              </div>
            </div>

            <div className="p-4 bg-neutral-50 rounded-xl space-y-3.5 border">
              <span className="text-[9.5px] font-bold text-[#C6A87C] uppercase tracking-wider font-mono">Administrative system overrides</span>
              <div className="flex items-center justify-between">
                <div>
                  <h5 className="font-bold text-neutral-800">Telemetry Log Sync Mode</h5>
                  <p className="text-[10px] text-neutral-400">Stream interactions straight into console ports</p>
                </div>
                <button 
                  type="button"
                  onClick={() => setDebugLogEnabled(!debugLogEnabled)}
                  className={`px-3 py-1.5 rounded-lg font-mono font-bold text-[10px] uppercase border ${
                    debugLogEnabled ? "bg-green-50 text-green-700 hover:bg-neutral-100" : "bg-neutral-154"
                  }`}
                >
                  {debugLogEnabled ? "Online" : "Paused"}
                </button>
              </div>
            </div>

            <button type="submit" className="w-full bg-[#C6A87C] text-black font-bold py-3 text-xs uppercase rounded-lg">Apply store overrides</button>
          </form>
        </div>
      )}

      {/* MODAL: ADD COUPON */}
      {showAddCoupon && (
        <div className="fixed inset-0 bg-neutral-900/60 flex items-center justify-center z-50 p-4 animate-fadeIn backdrop-blur-sm">
          <div className="bg-white border border-neutral-200 max-w-sm w-full rounded-2xl p-5 space-y-4 shadow-xl text-neutral-700">
            <h3 className="font-serif font-extrabold uppercase text-neutral-900">Issue Corporate Promo Coupon</h3>
            <form onSubmit={handleCreateCoupon} className="space-y-3 text-xs">
              <div>
                <label className="block text-[9px] text-[#C6A87C] font-bold uppercase tracking-widest mb-0.5 font-mono">Promo Code *</label>
                <input type="text" required value={newCode} onChange={(e) => setNewCode(e.target.value.toUpperCase().replace(/\s+/g, ""))} className="bg-neutral-50 p-2 text-xs rounded border w-full font-mono font-bold" placeholder="EID500" />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[9px] text-neutral-400 font-bold uppercase mb-0.5">Discount Percent (%)</label>
                  <input type="number" required value={newDiscount} onChange={(e) => setNewDiscount(Number(e.target.value))} className="bg-neutral-50 p-2 text-xs rounded border w-full font-mono" />
                </div>
                <div>
                  <label className="block text-[9px] text-neutral-400 font-bold uppercase mb-0.5">Min spend limit</label>
                  <input type="number" required value={newMinSpend} onChange={(e) => setNewMinSpend(Number(e.target.value))} className="bg-neutral-50 p-2 text-xs rounded border w-full font-mono" />
                </div>
              </div>
              <div>
                <label className="block text-[9px] text-neutral-400 font-bold uppercase mb-0.5">Expiry date limit</label>
                <input type="date" required value={newExpiry} onChange={(e) => setNewExpiry(e.target.value)} className="bg-neutral-50 p-2 text-xs rounded border w-full font-mono font-bold" />
              </div>
              <button type="submit" className="w-full bg-[#C6A87C] text-black font-extrabold py-3 rounded uppercase">Authorize voucher series</button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD BANNERS */}
      {showAddBanner && (
        <div className="fixed inset-0 bg-neutral-900/60 flex items-center justify-center z-50 p-4 animate-fadeIn backdrop-blur-sm">
          <div className="bg-white border border-neutral-200 max-w-sm w-full rounded-2xl p-5 space-y-4 shadow-xl text-neutral-700">
            <h3 className="font-serif font-extrabold uppercase text-neutral-900">Publish Hero Banner Image</h3>
            <form onSubmit={handleCreateBanner} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-[9px] text-[#C6A87C] font-bold uppercase mb-0.5 font-mono">Campaign Title *</label>
                <input type="text" required value={bTitle} onChange={(e) => setBTitle(e.target.value)} className="bg-neutral-50 p-2 text-xs rounded border w-full" placeholder="Sherwani Showcase '26" />
              </div>
              <div>
                <label className="block text-[9px] text-neutral-400 font-bold uppercase mb-0.5">Tagline descriptor</label>
                <input type="text" value={bTagline} onChange={(e) => setBTagline(e.target.value)} className="bg-neutral-50 p-2 text-xs rounded border w-full" placeholder="Artisanal silk models" />
              </div>
              <div>
                <label className="block text-[9px] text-neutral-400 font-bold uppercase mb-0.5">Image cover layout URL</label>
                <input type="text" value={bUrl} onChange={(e) => setBUrl(e.target.value)} className="bg-neutral-50 p-2 text-xs rounded border w-full font-mono" placeholder="https://unsplash..." />
              </div>
              <button type="submit" className="w-full bg-[#C6A87C] text-black font-extrabold py-3 rounded uppercase">Author Campaign Slider</button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD USER STAFF */}
      {showAddUser && (
        <div className="fixed inset-0 bg-neutral-900/60 flex items-center justify-center z-50 p-4 animate-fadeIn backdrop-blur-sm">
          <div className="bg-white text-neutral-700 border border-neutral-200 max-w-sm w-full rounded-2xl p-5 space-y-4 shadow-xl">
            <h3 className="font-serif font-extrabold uppercase text-neutral-900">Issue Corporate Administrator seat</h3>
            <form onSubmit={handleCreateUser} className="space-y-3 text-xs">
              <div>
                <label className="block text-[9.5px] text-neutral-400 font-bold uppercase mb-0.5">Full name *</label>
                <input type="text" required value={uName} onChange={(e) => setUName(e.target.value)} className="bg-neutral-50 p-2 rounded border w-full" />
              </div>
              <div>
                <label className="block text-[9.5px] text-neutral-400 font-bold uppercase mb-0.5">Corporate Email address *</label>
                <input type="email" required value={uEmail} onChange={(e) => setUEmail(e.target.value)} className="bg-neutral-50 p-2 rounded border w-full" />
              </div>
              <div>
                <label className="block text-[9.5px] text-neutral-400 font-bold uppercase mb-0.5">Authorized system role</label>
                <select 
                  value={uRole} 
                  onChange={(e) => setURole(e.target.value as any)}
                  className="bg-neutral-50 p-2 rounded border w-full font-semibold"
                >
                  <option value="Super Admin">Super Admin Privilege</option>
                  <option value="Order Manager">Order Operations desk</option>
                  <option value="Inventory staff">Inventory master desk</option>
                </select>
              </div>
              <button type="submit" className="w-full bg-[#C6A87C] text-black font-extrabold py-3 rounded uppercase">Authorize Staff Role</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
