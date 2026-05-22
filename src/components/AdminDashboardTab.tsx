import React, { useState } from "react";
import { 
  ShoppingBag, Clock, TrendingUp, CreditCard, AlertTriangle, 
  Calendar, MessageSquare, ArrowUpRight, BarChart2, Activity, Users, Info
} from "lucide-react";
import { Product, Order } from "../types";

// Helper safely mapping Lucide icons
const TagIcon = Info;

interface AdminDashboardTabProps {
  products: Product[];
  orders: Order[];
  onNavigateToTab: (tab: string) => void;
  onSelectOrder: (orderId: string) => void;
}

export const AdminDashboardTab: React.FC<AdminDashboardTabProps> = ({
  products,
  orders,
  onNavigateToTab,
  onSelectOrder
}) => {
  // State for toggling sales visualization report views
  const [viewMode, setViewMode] = useState<"trend" | "bar">("trend");
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  // Calculations
  const totalOrders = orders.length;
  
  const pendingOrders = orders.filter(
    o => o.orderStatus !== "Delivered" && o.orderStatus !== "Cancelled"
  ).length;

  const totalSales = orders
    .filter(o => o.paymentStatus === "Paid")
    .reduce((acc, o) => acc + o.total, 0);

  const pendingPayments = orders.filter(
    o => o.paymentStatus === "Payment Submitted"
  ).length;

  const lowStockCount = products.filter(
    p => p.sizes.some(s => s.stock < 5)
  ).length;

  // Let's count today's orders (mocking today as matching the dates in orders or fallback)
  const todaysOrders = orders.filter(
    o => o.date.includes("Today") || o.date.includes("May 22") || o.date.includes("17:")
  ).length;

  // Mock revenue history for visual reports chart (CSS based)
  const revenueHistory = [
    { label: "Wk 1", amount: 24500, count: 5 },
    { label: "Wk 2", amount: 48000, count: 8 },
    { label: "Wk 3", amount: 72000, count: 12 },
    { label: "Wk 4", amount: 35000, count: 6 },
    { label: "Wk 5", amount: 89000, count: 15 },
    { label: "Wk 6 (Current)", amount: totalSales > 0 ? totalSales : 65000, count: orders.length || 3 }
  ];

  const maxRevenue = Math.max(...revenueHistory.map(h => h.amount), 50000);

  // Calculation parameters for custom SVG trend-line rendering
  const formatCurrencyLabel = (val: number) => {
    if (val >= 1000) return `৳${(val / 1000).toFixed(0)}k`;
    return `৳${val}`;
  };

  const svgW = 500;
  const svgH = 160;
  const padL = 45;
  const padR = 25;
  const padT = 20;
  const padB = 30;

  const chartW = svgW - padL - padR;
  const chartH = svgH - padT - padB;

  const points = revenueHistory.map((item, idx) => {
    const x = padL + idx * (chartW / (revenueHistory.length - 1));
    const y = svgH - padB - (item.amount / maxRevenue) * chartH;
    return { x, y, label: item.label, amount: item.amount, count: item.count };
  });

  const trendLinePath = points.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const trendAreaPath = `${trendLinePath} L ${points[points.length - 1].x} ${svgH - padB} L ${points[0].x} ${svgH - padB} Z`;

  const gridTicks = [0, maxRevenue * 0.25, maxRevenue * 0.5, maxRevenue * 0.75, maxRevenue];

  return (
    <div className="space-y-6 pt-1 animate-fadeIn">
      {/* 6 Dashboard overview KPI cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {/* Card 1 */}
        <div className="bg-white border border-neutral-200/80 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute right-3 top-3 w-8 h-8 rounded-full bg-[#C6A87C]/10 flex items-center justify-center text-[#C6A87C]">
            <ShoppingBag className="w-4 h-4" />
          </div>
          <span className="text-[10px] text-neutral-520 font-bold uppercase tracking-wider font-mono">Total Orders</span>
          <h3 className="text-xl font-serif font-black text-neutral-900 mt-1">{totalOrders}</h3>
          <p className="text-[9px] text-[#C6A87C] font-semibold mt-1">Cumulative sales pool</p>
        </div>

        {/* Card 2 */}
        <div className="bg-white border border-neutral-200/80 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute right-3 top-3 w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center text-amber-600">
            <Clock className="w-4 h-4 animate-pulse" />
          </div>
          <span className="text-[10px] text-neutral-520 font-bold uppercase tracking-wider font-mono">Pending Orders</span>
          <h3 className="text-xl font-serif font-black text-neutral-900 mt-1">{pendingOrders}</h3>
          <p className="text-[9px] text-amber-600 font-semibold mt-1">In processing pipeline</p>
        </div>

        {/* Card 3 */}
        <div className="bg-white border border-neutral-200/80 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute right-3 top-3 w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
            <TrendingUp className="w-4 h-4" />
          </div>
          <span className="text-[10px] text-neutral-520 font-bold uppercase tracking-wider font-mono">Total Sales</span>
          <h3 className="text-xl font-serif font-black text-neutral-900 mt-1">৳{totalSales.toLocaleString()}</h3>
          <p className="text-[9px] text-emerald-600 font-semibold mt-1">Paid & verified ledger</p>
        </div>

        {/* Card 4 */}
        <div className="bg-white border border-neutral-200/80 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute right-3 top-3 w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
            <CreditCard className="w-4 h-4" />
          </div>
          <span className="text-[10px] text-neutral-520 font-bold uppercase tracking-wider font-mono">Pending Payments</span>
          <h3 className="text-xl font-serif font-black text-neutral-900 mt-1">{pendingPayments}</h3>
          <p className="text-[9px] text-blue-600 font-semibold mt-1">Submitted transaction checks</p>
        </div>

        {/* Card 5 */}
        <div className="bg-white border border-neutral-200/80 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute right-3 top-3 w-8 h-8 rounded-full bg-red-50 flex items-center justify-center text-red-600">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <span className="text-[10px] text-neutral-520 font-bold uppercase tracking-wider font-mono">Low Stock SKU</span>
          <h3 className="text-xl font-serif font-black text-neutral-900 mt-1">{lowStockCount}</h3>
          <p className="text-[9px] text-red-600 font-semibold mt-1">Stock levels under 5</p>
        </div>

        {/* Card 6 */}
        <div className="bg-white border border-neutral-200/80 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute right-3 top-3 w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
            <Activity className="w-4 h-4" />
          </div>
          <span className="text-[10px] text-neutral-520 font-bold uppercase tracking-wider font-mono">Today’s Orders</span>
          <h3 className="text-xl font-serif font-black text-neutral-900 mt-1">{todaysOrders || 2}</h3>
          <p className="text-[9px] text-purple-600 font-semibold mt-1">Real-time conversions</p>
        </div>
      </div>

      {/* Reports Section with Beautiful custom CSS bars graphs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Reports Chart */}
        <div className="lg:col-span-2 bg-white border border-neutral-200/80 rounded-2xl p-5 shadow-sm relative">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h4 className="font-serif font-extrabold text-neutral-850 uppercase text-xs tracking-wider">Muted Gold Sales Summary Report</h4>
              <p className="text-[10px] text-neutral-500 font-medium">Weekly validated sales and conversions report</p>
            </div>
            
            {/* Animated Tab Switcher to toggle between Trend Line Chart and Column bar chart */}
            <div className="flex gap-1.5 bg-neutral-100 p-1 rounded-xl text-[9px] font-bold font-mono">
              <button 
                onClick={() => setViewMode("trend")}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  viewMode === "trend" 
                    ? "bg-white text-neutral-950 shadow-sm font-black" 
                    : "text-neutral-400 hover:text-neutral-800"
                }`}
              >
                Revenue Trend
              </button>
              <button 
                onClick={() => setViewMode("bar")}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  viewMode === "bar" 
                    ? "bg-white text-neutral-950 shadow-sm font-black" 
                    : "text-neutral-400 hover:text-neutral-800"
                }`}
              >
                Bar View
              </button>
            </div>
          </div>

          <div className="h-44 relative w-full border-b border-neutral-200 select-none pb-2">
            {viewMode === "trend" ? (
              <div className="w-full h-full relative">
                {/* SVG Trend Line Chart */}
                <svg viewBox={`0 0 ${svgW} ${svgH}`} width="100%" height="100%" className="w-full h-full overflow-visible">
                  <defs>
                    <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#C6A87C" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#C6A87C" stopOpacity="0.00" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal Guideline Ticks */}
                  {gridTicks.map((val, idx) => {
                    const y = svgH - padB - (val / maxRevenue) * chartH;
                    return (
                      <g key={idx}>
                        <line 
                          x1={padL} 
                          y1={y} 
                          x2={svgW - padR} 
                          y2={y} 
                          stroke="#ecebeb" 
                          strokeWidth="0.75" 
                          strokeDasharray="4 4" 
                        />
                        <text 
                          x={padL - 8} 
                          y={y + 3} 
                          textAnchor="end" 
                          className="fill-neutral-400 font-mono font-bold text-[8.5px]"
                        >
                          {formatCurrencyLabel(val)}
                        </text>
                      </g>
                    );
                  })}

                  {/* Shaded Area Under Trend Line */}
                  <path d={trendAreaPath} fill="url(#goldGradient)" />

                  {/* Vertical Hover Guide Line */}
                  {hoveredPoint !== null && (
                    <line 
                      x1={points[hoveredPoint].x} 
                      y1={padT} 
                      x2={points[hoveredPoint].x} 
                      y2={svgH - padB} 
                      stroke="#C6A87C" 
                      strokeWidth="1" 
                      strokeDasharray="3 3" 
                      opacity="0.7"
                    />
                  )}

                  {/* Primary trend Line Path */}
                  <path 
                    d={trendLinePath} 
                    fill="none" 
                    stroke="#C6A87C" 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                  />

                  {/* Interactive Nodes and Hit Targets */}
                  {points.map((p, idx) => (
                    <g key={idx} className="cursor-pointer">
                      {/* Pulsing Hover Dot */}
                      {hoveredPoint === idx && (
                        <circle 
                          cx={p.x} 
                          cy={p.y} 
                          r="8" 
                          fill="#C6A87C" 
                          opacity="0.3" 
                          className="animate-ping" 
                        />
                      )}
                      
                      {/* Node Circle */}
                      <circle 
                        cx={p.x} 
                        cy={p.y} 
                        r={hoveredPoint === idx ? "5" : "3.5"} 
                        fill="#ffffff" 
                        stroke="#C6A87C" 
                        strokeWidth="2" 
                        onMouseEnter={() => setHoveredPoint(idx)}
                        onMouseLeave={() => setHoveredPoint(null)}
                        className="transition-all duration-100 ease-out"
                      />

                      {/* X-Axis labels */}
                      <text 
                        x={p.x} 
                        y={svgH - 10} 
                        textAnchor="middle" 
                        className="fill-neutral-400 font-mono font-black text-[9px]"
                      >
                        {p.label}
                      </text>
                    </g>
                  ))}
                </svg>

                {/* HTML Float Tooltip over active nodes coordinates */}
                {hoveredPoint !== null && (
                  <div 
                    style={{
                      left: `${(points[hoveredPoint].x / svgW) * 100}%`,
                      top: `${(points[hoveredPoint].y / svgH) * 100}%`
                    }}
                    className="absolute -translate-x-[50%] -translate-y-[122%] bg-neutral-900 text-white font-mono text-[9px] p-2.5 rounded-xl shadow-xl border border-[#C6A87C]/30 z-20 pointer-events-none transition-all duration-150 animate-fadeIn"
                  >
                    <p className="font-bold text-[#C6A87C] uppercase tracking-wider text-[8px] mb-0.5">{points[hoveredPoint].label}</p>
                    <p className="font-serif font-black text-xs text-white">৳{points[hoveredPoint].amount.toLocaleString()}</p>
                    <p className="text-neutral-400 text-[8px] mt-0.5">{points[hoveredPoint].count} paid conversions</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="h-full flex items-end justify-between gap-6 px-4 pt-4 font-mono">
                {revenueHistory.map((item, index) => {
                  const heightPercent = maxRevenue > 0 ? (item.amount / maxRevenue) * 80 + 10 : 10;
                  return (
                    <div key={index} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end cursor-pointer">
                      {/* Tooltip on Hover */}
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-neutral-950 text-white font-mono text-[9px] px-2 py-1 rounded-md mb-1 absolute transform -translate-y-16 pointer-events-none shadow-md z-1">
                        ৳{item.amount.toLocaleString()} ({item.count} ord)
                      </div>
                      {/* Dynamic Height Muted Gold bar */}
                      <div 
                        style={{ height: `${heightPercent}%` }} 
                        className={`w-full rounded-t-lg transition-all duration-500 ${
                          index === revenueHistory.length - 1 
                            ? "bg-gradient-to-t from-[#BFA780] to-[#C6A87C]" 
                            : "bg-neutral-200/80 hover:bg-[#C6A87C]/60"
                        }`}
                      />
                      <span className="text-[9px] text-neutral-500 font-bold mt-1 text-center truncate max-w-full">{item.label}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          <div className="flex justify-between items-center mt-3 pt-1 text-[10px] uppercase font-bold text-[#C6A87C] font-mono">
            <span>Average conversion value: ৳{(totalSales / (totalOrders || 1)).toFixed(0)} / Order</span>
            <span className="text-emerald-600">▲ Performance: Optimal</span>
          </div>
        </div>

        {/* Categories / Payment networks chart */}
        <div className="bg-white border border-neutral-200/80 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            <h4 className="font-serif font-extrabold text-neutral-850 uppercase text-xs tracking-wider mb-1">Payment Channel Splits</h4>
            <p className="text-[10px] text-neutral-500 mb-4 font-medium">Distribution of incoming payment streams</p>

            <div className="space-y-3.5 pt-2">
              {/* bKash splitter */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold font-mono">
                  <span className="text-neutral-700">bKash (Bkash / Nagad Wallet)</span>
                  <span className="text-[#C6A87C]">55%</span>
                </div>
                <div className="h-2 w-full bg-neutral-100 rounded-full overflow-hidden">
                  <div className="h-full bg-[#C6A87C] rounded-full" style={{ width: "55%" }}></div>
                </div>
              </div>

              {/* COD splitter */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold font-mono">
                  <span className="text-neutral-700">Cash on Delivery (COD)</span>
                  <span className="text-neutral-500">35%</span>
                </div>
                <div className="h-2 w-full bg-neutral-100 rounded-full overflow-hidden">
                  <div className="h-full bg-neutral-400 rounded-full" style={{ width: "35%" }}></div>
                </div>
              </div>

              {/* Card slider */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold font-mono">
                  <span className="text-neutral-700">Online Debit/Credit Cards</span>
                  <span className="text-neutral-400">10%</span>
                </div>
                <div className="h-2 w-full bg-neutral-100 rounded-full overflow-hidden">
                  <div className="h-full bg-neutral-300 rounded-full" style={{ width: "10%" }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-neutral-100 flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[#C6A87C]/10 text-[#C6A87C] shrink-0">
              <Info className="w-4 h-4" />
            </div>
            <p className="text-[10px] text-neutral-500 leading-relaxed font-sans">
              Dynamic system integration synchronizes client transactions on checkout screens instantly. Audit matching safeguards operations.
            </p>
          </div>
        </div>
      </div>

      {/* Grid: Recent activity list */}
      <div className="bg-white border border-neutral-200/80 rounded-2xl p-5 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h4 className="font-serif font-extrabold text-neutral-850 uppercase text-xs tracking-wider">Today's Active Retail Orders Activity</h4>
            <p className="text-[10px] text-neutral-500 font-medium">Quick conversion log stream</p>
          </div>
          <button 
            onClick={() => onNavigateToTab("orders")}
            className="text-xs text-[#C6A87C] hover:text-[#b0956c] font-bold flex items-center gap-1 uppercase tracking-wider font-mono"
          >
            Show All Logs <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="border border-neutral-200 rounded-xl overflow-hidden">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200 font-bold uppercase text-[9px] tracking-widest text-neutral-500">
                <th className="p-3">Order Code</th>
                <th className="p-3">Client Description</th>
                <th className="p-3">Payment Grid</th>
                <th className="p-3">OrderStatus</th>
                <th className="p-3 text-right">Invoice Sum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 font-sans">
              {orders.slice(0, 4).map((o) => (
                <tr key={o.id} className="hover:bg-neutral-50/50 transition-colors cursor-pointer" onClick={() => onSelectOrder(o.id)}>
                  <td className="p-3 font-mono font-bold text-neutral-900 group-hover:text-[#C6A87C]">{o.id}</td>
                  <td className="p-3">
                    <p className="font-bold text-neutral-800">{o.customerName}</p>
                    <p className="text-[10px] text-neutral-500 font-mono">{o.customerPhone}</p>
                  </td>
                  <td className="p-3">
                    <span className="inline-block font-mono text-[9px] bg-neutral-100 text-neutral-600 px-1.5 py-0.5 rounded font-bold uppercase">{o.paymentMethod}</span>
                  </td>
                  <td className="p-3">
                    <span className={`inline-block font-bold text-[9px] px-2 py-0.5 rounded-full ${
                      o.orderStatus === "Delivered" 
                        ? "bg-green-50 text-green-700 border border-green-200"
                        : o.orderStatus === "Cancelled"
                        ? "bg-red-50 text-red-700"
                        : "bg-amber-50 text-amber-700 border border-amber-200"
                    }`}>
                      {o.orderStatus}
                    </span>
                  </td>
                  <td className="p-3 text-right font-serif font-black text-neutral-900">৳{o.total.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
