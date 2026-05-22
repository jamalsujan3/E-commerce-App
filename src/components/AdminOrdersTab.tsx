import React, { useState } from "react";
import { 
  ShoppingBag, Search, Filter, Printer, Truck, FileText, Check, X, CreditCard, 
  RefreshCw, CheckCircle, AlertTriangle, User, MapPin, Eye, Mail, Info, Calendar, Phone
} from "lucide-react";
import { Order, ReturnRequest, NotificationItem } from "../types";

interface AdminOrdersTabProps {
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  notifications: NotificationItem[];
  setNotifications: React.Dispatch<React.SetStateAction<NotificationItem[]>>;
  onAddNotification: (notification: NotificationItem) => void;
  triggerAdminToast: (msg: string) => void;
}

export const AdminOrdersTab: React.FC<AdminOrdersTabProps> = ({
  orders,
  setOrders,
  notifications,
  setNotifications,
  onAddNotification,
  triggerAdminToast
}) => {
  const [activeSubtab, setActiveSubtab] = useState<"orders" | "payments" | "returns">("orders");
  
  // Filtering & matching states
  const [searchQuery, setSearchQuery] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("All");
  const [paymentStatusFilter, setPaymentStatusFilter] = useState("All");

  // Selected details
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showInvoicePreview, setShowInvoicePreview] = useState<Order | null>(null);

  // Form handling within detail modal
  const [courierName, setCourierName] = useState("");
  const [trackingNumber, setTrackingNumber] = useState("");

  // Seed initial mock return requests
  const [returns, setReturns] = useState<ReturnRequest[]>([
    {
      id: "RET-8901",
      orderId: "VR-ORD-201",
      productName: "Heritage Kora Silk Panjabi",
      productImage: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=150&auto=format&fit=crop",
      size: "L",
      qty: 1,
      type: "exchange",
      exchangeSize: "XL",
      reason: "Size is slightly tight around chest shoulders.",
      details: "Requesting immediate sizing swap for next-day dispatch.",
      status: "Pending Approval",
      submittedAt: "2026-05-21T10:30:00Z"
    },
    {
      id: "RET-8902",
      orderId: "VR-ORD-202",
      productName: "Linen Minimalist Juba Saffron",
      productImage: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=150&auto=format&fit=crop",
      size: "M",
      qty: 1,
      type: "return",
      reason: "Color shade slightly darker than studio photoshoot.",
      details: "Bespoke color deviation refund requested.",
      status: "Approved",
      submittedAt: "2026-05-22T08:15:00Z"
    }
  ]);

  // Calculations
  const pendingPaymentsCount = orders.filter(o => o.paymentStatus === "Payment Submitted").length;
  const pendingReturnsCount = returns.filter(r => r.status === "Pending Approval").length;

  const handleUpdateOrderStatusState = (orderId: string, status: any) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        const stepsOrder = ["Order Placed", "Payment Confirmed", "Processing", "Packed", "Shipped", "Delivered"];
        const currentStepIdx = stepsOrder.indexOf(status);
        const updatedTimeline = o.trackingTimeline.map(step => {
          const stepIdx = stepsOrder.indexOf(step.status);
          if (step.status === status) {
            return { ...step, isActive: true, dateTime: "Today by System" };
          } else if (stepIdx <= currentStepIdx && stepIdx !== -1) {
            return { ...step, isActive: true, dateTime: step.dateTime || "Passed status" };
          }
          return step;
        });

        return {
          ...o,
          orderStatus: status,
          trackingTimeline: updatedTimeline
        };
      }
      return o;
    }));

    // Broadcast push notification when status shifts
    onAddNotification({
      id: "notif-status-" + Date.now(),
      title: `Order Shipment Updated`,
      body: `Your parcel status for order ID: ${orderId} has been updated to "${status}".`,
      timeAgo: "JUST NOW",
      isUnread: true,
      type: "order"
    });

    triggerAdminToast(`Order status updated to: ${status}`);
    // Keep local selection synced
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder(prev => prev ? { ...prev, orderStatus: status } : null);
    }
  };

  const handleApplyCourierInfo = (orderId: string) => {
    if (!courierName || !trackingNumber) {
      triggerAdminToast("Error: Complete all shipping variables *");
      return;
    }

    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return {
          ...o,
          orderStatus: "Shipped",
          transactionId: o.transactionId || `TX-${trackingNumber}`,
          trackingTimeline: o.trackingTimeline.map(t => {
            if (t.status === "Shipped") {
              return { ...t, isActive: true, dateTime: `Dispatched with ${courierName}` };
            }
            return t;
          })
        };
      }
      return o;
    }));

    onAddNotification({
      id: "notif-ship-" + Date.now(),
      title: "Couture Dispatched!",
      body: `Your luxury package ${orderId} has been shipped with ${courierName}. Tracking No: ${trackingNumber}.`,
      timeAgo: "JUST NOW",
      isUnread: true,
      type: "order"
    });

    triggerAdminToast(`Courier credentials mapped: ${courierName} / Tracking Ref: ${trackingNumber}`);
    setCourierName("");
    setTrackingNumber("");
    setSelectedOrder(null);
  };

  const handleVerifyPaymentSubmit = (orderId: string, approve: boolean) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        const targetPaymentStatus = approve ? "Paid" : "Unpaid";
        const targetOrderStatus = approve ? "Payment Confirmed" : o.orderStatus;
        const updatedTimeline = o.trackingTimeline.map(t => {
          if (t.status === "Payment Confirmed" && approve) {
            return { ...t, isActive: true, dateTime: "Verified Just Now" };
          }
          return t;
        });

        return {
          ...o,
          paymentStatus: targetPaymentStatus as any,
          orderStatus: targetOrderStatus as any,
          trackingTimeline: updatedTimeline
        };
      }
      return o;
    }));

    onAddNotification({
      id: "notif-pay-" + Date.now(),
      title: approve ? "Manual Premium Paid" : "Payment Proof Dispute",
      body: approve 
        ? `Order ${orderId} payment audit matched successfully with Bank ledger. Appreciated!`
        : `Order ${orderId} payment verification failed. Please inspect your transaction credentials.`,
      timeAgo: "JUST NOW",
      isUnread: true,
      type: "payment"
    });

    triggerAdminToast(approve ? `Verified payment for #${orderId}` : `Disputed payment proof for #${orderId}`);
    // Sync current modal selection if active
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder(prev => prev ? { ...prev, paymentStatus: approve ? "Paid" : "Unpaid" } : null);
    }
  };

  const handleReturnAction = (ticketId: string, actionStatus: any) => {
    setReturns(prev => prev.map(r => r.id === ticketId ? { ...r, status: actionStatus } : r));
    triggerAdminToast(`Return ticket state modified into: ${actionStatus}`);
  };

  // Filter lists
  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          o.customerPhone.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          o.customerName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesOrderStatus = orderStatusFilter === "All" || o.orderStatus === orderStatusFilter;
    const matchesPayStatus = paymentStatusFilter === "All" || o.paymentStatus === paymentStatusFilter;
    return matchesSearch && matchesOrderStatus && matchesPayStatus;
  });

  return (
    <div className="space-y-6 pt-1 font-sans animate-fadeIn">
      
      {/* Search Header for orders filter & tabs */}
      <div className="flex border-b border-neutral-200 pb-3 justify-between items-center bg-white p-4 rounded-xl shadow-sm">
        <div className="flex gap-1.5 bg-neutral-100 p-1 rounded-xl text-xs font-bold font-mono uppercase text-neutral-510 select-none">
          <button 
            onClick={() => setActiveSubtab("orders")}
            className={`px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all ${activeSubtab === "orders" ? "bg-white text-neutral-900 shadow-sm" : "hover:text-black"}`}
          >
            <ShoppingBag className="w-3.5 h-3.5" /> Order Logs ({orders.length})
          </button>
          <button 
            onClick={() => setActiveSubtab("payments")}
            className={`px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all relative ${activeSubtab === "payments" ? "bg-white text-neutral-900 shadow-sm" : "hover:text-black"}`}
          >
            <CreditCard className="w-3.5 h-3.5" /> Fast Pay Check
            {pendingPaymentsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-650 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full animate-bounce">{pendingPaymentsCount}</span>
            )}
          </button>
          <button 
            onClick={() => setActiveSubtab("returns")}
            className={`px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all relative ${activeSubtab === "returns" ? "bg-white text-neutral-900 shadow-sm" : "hover:text-black"}`}
          >
            <RefreshCw className="w-3.5 h-3.5" /> Retoures & Swaps
            {pendingReturnsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full">{pendingReturnsCount}</span>
            )}
          </button>
        </div>

        <div className="text-xs text-neutral-450 font-semibold font-mono uppercase">
          EID CAMPAIGN RUNTIME ENABLED
        </div>
      </div>

      {/* SUBTAB 1: DETAILED ORDERS LIST GRID */}
      {activeSubtab === "orders" && (
        <div className="space-y-4">
          {/* Query Filter Area */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 bg-white p-4 rounded-xl border border-neutral-200 shadow-sm">
            <div className="relative col-span-2">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-neutral-400" />
              <input 
                type="text"
                placeholder="Search by Order ID, Client name, Phone number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-neutral-50 rounded-lg py-2 pl-9 pr-4 text-xs font-medium text-neutral-700 outline-none border border-neutral-200 focus:border-[#C6A87C] transition-all"
              />
            </div>

            <div>
              <select 
                value={orderStatusFilter} 
                onChange={(e) => setOrderStatusFilter(e.target.value)}
                className="bg-neutral-50 p-2.5 rounded-lg text-xs font-semibold select-none border border-neutral-200 outline-none w-full text-neutral-700"
              >
                <option value="All">All Delivery Statuses</option>
                <option value="Order Placed">Order Placed</option>
                <option value="Payment Confirmed">Payment Confirmed</option>
                <option value="Processing">Processing</option>
                <option value="Packed">Packed</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>

            <div>
              <select 
                value={paymentStatusFilter} 
                onChange={(e) => setPaymentStatusFilter(e.target.value)}
                className="bg-neutral-50 p-2.5 rounded-lg text-xs font-semibold select-none border border-neutral-200 outline-none w-full text-neutral-700"
              >
                <option value="All">All Payment Statuses</option>
                <option value="Unpaid">Unpaid</option>
                <option value="Payment Submitted">Payment Submitted</option>
                <option value="Paid">Paid</option>
                <option value="Refunded">Refunded</option>
              </select>
            </div>
          </div>

          {/* Orders log table */}
          <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-sm">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-200 text-[10px] font-mono uppercase font-bold text-neutral-500 tracking-wider">
                  <th className="p-3">ID Codes</th>
                  <th className="p-3">Client Information</th>
                  <th className="p-3">Purchase Date</th>
                  <th className="p-3">Net Sum</th>
                  <th className="p-3">Payment Status</th>
                  <th className="p-3">Delivery Status</th>
                  <th className="p-3 text-right">Rapid Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 font-sans text-neutral-700">
                {filteredOrders.map(o => (
                  <tr key={o.id} className="hover:bg-neutral-50/50 transition-colors">
                    <td className="p-3 font-mono font-bold text-neutral-900">{o.id}</td>
                    <td className="p-3">
                      <p className="font-bold text-neutral-800">{o.customerName}</p>
                      <p className="text-[10px] text-neutral-400 font-mono">{o.customerPhone}</p>
                    </td>
                    <td className="p-3 text-neutral-500 font-medium">{o.date}</td>
                    <td className="p-3 font-serif font-black text-neutral-900">৳{o.total.toLocaleString()}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider font-mono ${
                        o.paymentStatus === "Paid" 
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-100" 
                          : o.paymentStatus === "Payment Submitted"
                          ? "bg-amber-50 text-amber-700 border border-amber-200"
                          : "bg-neutral-100 text-neutral-500"
                      }`}>
                        {o.paymentStatus}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-[9.5px] font-bold ${
                        o.orderStatus === "Delivered"
                          ? "bg-green-50 text-green-700"
                          : o.orderStatus === "Cancelled"
                          ? "bg-red-50 text-red-600"
                          : "bg-[#C6A87C]/10 text-[#C6A87C] border border-[#C6A87C]/20"
                      }`}>
                        {o.orderStatus}
                      </span>
                    </td>
                    <td className="p-3 text-right flex gap-1 justify-end h-11 items-center">
                      <button 
                        onClick={() => setSelectedOrder(o)}
                        className="p-1 px-2.5 rounded bg-neutral-100 hover:bg-[#C6A87C]/20 text-[#C6A87C] font-mono text-[10px] font-bold"
                      >
                         Manage Action
                      </button>
                      <button 
                        onClick={() => setShowInvoicePreview(o)}
                        className="p-1 rounded bg-neutral-100 hover:bg-neutral-200"
                        title="Print Invoice"
                      >
                        <Printer className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBTAB 2: PAYMENTS VERIFICATION SCREEN */}
      {activeSubtab === "payments" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {orders.filter(o => o.paymentStatus === "Payment Submitted").length === 0 ? (
            <div className="col-span-2 bg-white text-center py-16 rounded-2xl border border-neutral-200 text-neutral-400 font-mono text-xs">
               All payment submissions are approved & cleared. Accounts matched.
            </div>
          ) : (
            orders.filter(o => o.paymentStatus === "Payment Submitted").map(o => (
              <div key={o.id} className="bg-white border border-neutral-200 rounded-2xl p-5 flex flex-col justify-between shadow-sm space-y-4">
                <div className="flex justify-between items-start font-mono pb-2 border-b border-neutral-100">
                  <div>
                    <span className="text-[10px] font-bold text-[#C6A87C] uppercase tracking-wider font-mono">Mobile Wallet proof:</span>
                    <h4 className="font-serif font-black text-xs text-neutral-850 mt-0.5">Ref: {o.id}</h4>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-neutral-400 block font-semibold">{o.date}</span>
                    <span className="text-neutral-900 font-serif font-black text-xs">৳{o.total.toLocaleString()}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <div className="bg-neutral-50 p-2.5 rounded-xl border border-neutral-100 h-28 flex flex-col justify-center items-center font-mono col-span-2">
                    <span className="text-[9px] text-neutral-400 block uppercase font-bold mb-1">Transaction Proof Specs</span>
                    <p className="text-xs font-bold text-neutral-800">Wallet: {o.paymentMethod}</p>
                    <p className="text-xs font-bold text-neutral-900 bg-neutral-200/60 px-2 py-0.5 rounded mt-2 select-all tracking-wide">{o.transactionId || "No TxId Transmitted"}</p>
                  </div>
                  
                  {/* Screenshot Mock placeholder */}
                  <div className="bg-neutral-50 border border-dashed border-[#C6A87C]/50 rounded-xl p-2 flex flex-col items-center justify-center h-28 text-center text-[10px]">
                    <CreditCard className="w-5 h-5 text-[#C6A87C] mb-1 animate-pulse" />
                    <span className="font-bold text-neutral-600">Verification Slip</span>
                    <span className="text-[9px] text-neutral-400 mt-1 select-none cursor-pointer hover:underline">Inspect Slip</span>
                  </div>
                </div>

                <div className="flex gap-2 text-xs font-mono font-bold pt-3 border-t border-neutral-100">
                  <button 
                    onClick={() => handleVerifyPaymentSubmit(o.id, true)}
                    className="flex-1 bg-[#C6A87C] text-neutral-950 hover:bg-neutral-950 hover:text-white py-2.5 rounded-lg flex items-center justify-center gap-1.5 uppercase transition-colors"
                  >
                    <Check className="w-4 h-4" /> Approve Ledger
                  </button>
                  <button 
                    onClick={() => handleVerifyPaymentSubmit(o.id, false)}
                    className="flex-1 bg-red-50 text-red-650 hover:bg-red-650 hover:text-white py-2.5 rounded-lg flex items-center justify-center gap-1.5 border border-red-200 uppercase transition-colors"
                  >
                    <X className="w-4 h-4" /> Reject Payment
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* SUBTAB 3: RETOURES & EXCHANGE SWAPS */}
      {activeSubtab === "returns" && (
        <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-sm">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200 text-[10px] font-mono uppercase font-bold text-neutral-500 tracking-wider">
                <th className="p-3">Ticket ID</th>
                <th className="p-3">Source Order</th>
                <th className="p-3">Product Name</th>
                <th className="p-3">Type</th>
                <th className="p-3">Issue/Reason</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Approve/Verify</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 font-sans text-neutral-700">
              {returns.map(r => (
                <tr key={r.id} className="hover:bg-neutral-50/50 transition-colors">
                  <td className="p-3 font-mono font-bold text-[#C6A87C]">{r.id}</td>
                  <td className="p-3 font-mono text-neutral-900 font-bold">{r.orderId}</td>
                  <td className="p-3 flex items-center gap-2">
                    <div className="w-8 h-10 bg-neutral-100 rounded overflow-hidden">
                      <img src={r.productImage} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="font-bold text-neutral-800 line-clamp-1">{r.productName}</p>
                      <p className="text-[10px] text-neutral-400 font-mono">Chosen Size: {r.size}</p>
                    </div>
                  </td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded text-[9.5px] font-bold font-mono uppercase ${r.type === "exchange" ? "bg-blue-50 text-blue-700" : "bg-purple-50 text-purple-700"}`}>
                      {r.type} {r.exchangeSize && `→ ${r.exchangeSize}`}
                    </span>
                  </td>
                  <td className="p-3">
                    <p className="font-semibold text-neutral-800 max-w-xs">{r.reason}</p>
                    <p className="text-[10px] text-neutral-400 font-normal mt-0.5">{r.details}</p>
                  </td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                      r.status === "Pending Approval"
                        ? "bg-amber-50 text-amber-700 border border-amber-200"
                        : "bg-green-50 text-green-700"
                    }`}>
                      {r.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    {r.status === "Pending Approval" ? (
                      <div className="flex gap-1 justify-end">
                        <button 
                          onClick={() => handleReturnAction(r.id, "Approved")}
                          className="bg-[#C6A87C] text-black font-extrabold text-[9px] font-mono px-2 py-1 rounded"
                        >
                          Approve
                        </button>
                        <button 
                          onClick={() => handleReturnAction(r.id, "Completed")}
                          className="bg-neutral-100 hover:bg-green-100 hover:text-green-800 text-[9px] font-mono px-2 py-1 rounded font-bold"
                        >
                          Mark Done
                        </button>
                      </div>
                    ) : (
                      <span className="text-[10px] font-mono text-neutral-400 font-bold">Closed Ticket</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ⚠️ DIALOG: DETAILED INDIVIDUAL ORDER ACTIONS & TIMELINE SETTINGS */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-neutral-900/60 flex items-center justify-center z-50 p-4 animate-fadeIn backdrop-blur-sm">
          <div className="bg-white border border-neutral-200 max-w-lg w-full max-h-[90vh] overflow-y-auto rounded-3xl p-6 shadow-xl space-y-5">
            <div className="flex justify-between items-center border-b border-neutral-100 pb-3">
              <div>
                <span className="text-[9.5px] font-bold text-[#C6A87C] uppercase tracking-wider font-mono">Invoice reference:</span>
                <h3 className="font-serif font-extrabold text-xs text-neutral-900 mt-0.5">{selectedOrder.id}</h3>
              </div>
              <button onClick={() => setSelectedOrder(null)} className="text-neutral-400 hover:text-neutral-900 font-extrabold">✕</button>
            </div>

            <div className="space-y-4 text-xs text-neutral-700">
              
              {/* Customer Coordinates */}
              <div className="bg-neutral-50 p-3.5 rounded-2xl space-y-1 bg-gradient-to-r from-neutral-50 to-neutral-100/50">
                <h4 className="font-serif font-black text-xs text-neutral-800 uppercase mb-2 flex items-center gap-1.5"><User className="w-4 h-4 text-[#C6A87C]" /> Shipping & Customer Metadata</h4>
                <p><b>Recipient name:</b> {selectedOrder.customerName}</p>
                <p><b>Rec. Contact Info:</b> <span className="font-mono">{selectedOrder.customerPhone}</span></p>
                {selectedOrder.customerEmail && <p><b>Auth Email:</b> <span className="font-mono">{selectedOrder.customerEmail}</span></p>}
                <p className="flex items-start gap-1"><b>Destination Address:</b> <span className="text-neutral-600">{selectedOrder.shippingAddress}</span></p>
              </div>

              {/* Order items log */}
              <div className="space-y-2">
                <span className="font-bold text-[10px] text-neutral-400 uppercase tracking-widest block font-mono">Items purchased list:</span>
                <div className="space-y-1.5 max-h-24 overflow-y-auto border border-neutral-100 rounded-xl p-2.5">
                  {selectedOrder.items.map((it, idx) => (
                    <div key={idx} className="flex justify-between items-center bg-neutral-50 p-1.5 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-8 rounded bg-neutral-200 overflow-hidden shrink-0">
                          <img src={it.productImage} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="font-bold text-neutral-800 line-clamp-1">{it.productName}</p>
                          <span className="text-[9.5px] text-neutral-400 font-mono font-bold">Size: {it.size} | Color: {it.color} | Qty: {it.quantity}</span>
                        </div>
                      </div>
                      <span className="font-serif font-black text-neutral-900">৳{it.price.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Assign Courier & Dispatch cargo */}
              <div className="p-4 bg-neutral-50 border border-[#C6A87C]/15 rounded-2xl space-y-3">
                <span className="text-[9.5px] font-bold text-[#C6A87C] uppercase tracking-widest font-mono flex items-center gap-1.5">
                  <Truck className="w-4 h-4" /> Ship Cargo via Active Courier
                </span>
                
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[8.5px] text-neutral-400 font-bold uppercase mb-0.5">Courier Operator</label>
                    <input 
                      type="text" 
                      placeholder="e.g. RedX Courier, Steadfast"
                      value={courierName}
                      onChange={(e) => setCourierName(e.target.value)}
                      className="bg-white p-2 text-xs rounded-lg border border-neutral-200 font-medium w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-[8.5px] text-neutral-400 font-bold uppercase mb-0.5">Tracking ID</label>
                    <input 
                      type="text" 
                      placeholder="e.g. DX-8910-BD"
                      value={trackingNumber}
                      onChange={(e) => setTrackingNumber(e.target.value.toUpperCase())}
                      className="bg-white p-2 text-xs rounded-lg border border-neutral-200 font-mono w-full"
                    />
                  </div>
                </div>

                <button 
                  onClick={() => handleApplyCourierInfo(selectedOrder.id)}
                  className="w-full bg-[#C6A87C] text-neutral-950 hover:bg-neutral-950 hover:text-white py-2 rounded-lg font-bold uppercase transition-colors"
                >
                  Confirm Shipped status update
                </button>
              </div>

              {/* Status Update Dropdowns */}
              <div className="grid grid-cols-2 gap-3.5 pt-1.5 border-t border-neutral-100">
                <div>
                  <label className="block text-[9.5px] text-neutral-400 font-bold uppercase tracking-wider font-mono mb-1">State pipeline:</label>
                  <select 
                    value={selectedOrder.orderStatus}
                    onChange={(e) => handleUpdateOrderStatusState(selectedOrder.id, e.target.value)}
                    className="bg-neutral-50 p-2.5 rounded-xl text-xs font-semibold select-none border border-neutral-200 outline-none w-full uppercase"
                  >
                    <option value="Order Placed">Order Placed</option>
                    <option value="Payment Confirmed">Payment Confirmed</option>
                    <option value="Processing">Processing</option>
                    <option value="Packed">Packed</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[9.5px] text-neutral-400 font-bold uppercase tracking-wider font-mono mb-1">Quick cancellation:</label>
                  <button 
                    onClick={() => handleUpdateOrderStatusState(selectedOrder.id, "Cancelled")}
                    className="w-full bg-red-50 text-red-650 hover:bg-[#991B1B] hover:text-white py-2.5 rounded-xl font-bold uppercase transition-colors text-center pb-2.5"
                  >
                    Cancel order SKU
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Invoice Printing View Modal */}
      {showInvoicePreview && (
        <div className="fixed inset-0 bg-neutral-950/85 flex items-center justify-center z-50 p-4 animate-fadeIn font-serif">
          <div className="bg-white text-neutral-950 max-w-md w-full rounded-2xl p-6 space-y-4 shadow-2xl relative overflow-hidden">
            
            {/* Stamp details */}
            <div className="absolute right-0 top-0 bg-[#C6A87C]/15 border-b border-l border-[#C6A87C]/30 text-[#C6A87C] px-4 py-1.5 text-[10px] font-mono uppercase font-black uppercase">
               Virsa Couture invoice
            </div>

            <div className="text-center font-serif flex flex-col items-center">
              <span className="text-xs text-neutral-400 font-mono tracking-widest uppercase">Traditional Bespoke Luxury</span>
              <h2 className="text-2xl font-black uppercase text-[#C6A87C]">VIRSA LUXURY BOUTIQUE</h2>
              <p className="text-[10px] text-neutral-500 font-mono mt-0.5">Plot 4, Mirpur Banani Premium Strip, Dhaka</p>
            </div>

            <div className="border-t border-b border-dashed border-neutral-300 py-3 text-xs tracking-wide">
              <p className="flex justify-between font-mono"><b>Invoice ID:</b> {showInvoicePreview.id}</p>
              <p className="flex justify-between font-mono"><b>Date Created:</b> {showInvoicePreview.date}</p>
              <p className="flex justify-between"><b>Client:</b> {showInvoicePreview.customerName}</p>
              <p className="flex justify-between font-mono"><b>Phone:</b> {showInvoicePreview.customerPhone}</p>
              <p className="max-w-[300px]"><b>Shipping Location:</b> {showInvoicePreview.shippingAddress}</p>
            </div>

            <div className="space-y-2 text-xs">
              <p className="text-[9.5px] text-neutral-400 tracking-widest uppercase font-bold font-mono">Order Line Ledger:</p>
              <div className="divide-y divide-neutral-100 max-h-32 overflow-y-auto">
                {showInvoicePreview.items.map((it, idx) => (
                  <div key={idx} className="flex justify-between text-xs py-1.5 font-sans">
                    <span className="font-bold text-neutral-800">{it.productName} (x{it.quantity})</span>
                    <span className="font-serif">৳{it.price.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-neutral-200 pt-3.5 space-y-1.5 text-xs text-neutral-700 font-mono bg-neutral-50 p-3 rounded-xl border">
              <div className="flex justify-between">
                <span>Subtotal amount</span>
                <span>৳{showInvoicePreview.subtotal?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-red-650">
                <span>Campaign Discount (EID2026)</span>
                <span>-৳{showInvoicePreview.discount?.toLocaleString() || 0}</span>
              </div>
              <div className="flex justify-between">
                <span>Value Added Tax (VAT 5%)</span>
                <span>৳{Math.floor(showInvoicePreview.subtotal * 0.05).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Priority Express Logistics</span>
                <span>৳{showInvoicePreview.deliveryCharge?.toLocaleString() || 80}</span>
              </div>
              <div className="flex justify-between font-extrabold text-neutral-900 border-t border-neutral-300 pt-2 text-[13px] font-serif">
                <span>GRAND TOTAL NET</span>
                <span>৳{showInvoicePreview.total?.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex gap-2 text-xs font-serif font-black uppercase pt-1">
              <button 
                onClick={() => { window.print(); }}
                className="flex-1 bg-[#C6A87C] text-black font-bold font-mono text-[10.5px] py-1.5 rounded-lg border"
              >
                Printer Dispatch
              </button>
              <button 
                onClick={() => setShowInvoicePreview(null)}
                className="flex-1 bg-neutral-950 text-white font-mono text-[10.5px] py-1.5 rounded-lg"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
