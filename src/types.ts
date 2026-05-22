export interface Product {
  id: string;
  name: string;
  price: number;
  sku: string;
  badge?: "New" | "Limited Stock" | "Eid Collection" | "Wedding Collection" | "New Arrival";
  fabric: string;
  work: string;
  collection: string;
  occasion: string;
  image: string;
  images: string[];
  description: string;
  fabricCare: string;
  deliveryInfo: string;
  returnPolicy: string;
  sizes: { size: string; stock: number }[];
  colors: string[];
}

export interface Category {
  id: string;
  name: string;
  image: string;
  count: number;
}

export interface CartItem {
  id: string; // unique cart instance id
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface SavedAddress {
  id: string;
  fullName: string;
  phone: string;
  district: string;
  area: string;
  fullAddress: string;
  deliveryNote?: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  date: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  shippingAddress: string;
  items: {
    productName: string;
    productImage: string;
    size: string;
    color: string;
    quantity: number;
    price: number;
  }[];
  subtotal: number;
  discount: number;
  deliveryCharge: number;
  total: number;
  deliveryMethod: "Home Delivery" | "Showroom Pickup";
  paymentMethod: string;
  transactionId?: string;
  paymentImage?: string;
  paymentStatus: "Unpaid" | "Payment Submitted" | "Paid" | "Refunded";
  orderStatus: "Order Placed" | "Payment Confirmed" | "Processing" | "Packed" | "Shipped" | "Delivered" | "Cancelled";
  trackingTimeline: {
    status: string;
    title: string;
    dateTime?: string;
    isActive: boolean;
  }[];
  couponUsed?: string;
}

export interface SupportTicket {
  id: string;
  name: string;
  phone: string;
  orderId?: string;
  issueType: string;
  message: string;
  submittedAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  timeAgo: string;
  isUnread: boolean;
  type: "news" | "order" | "stock" | "payment";
}

export interface ReturnRequest {
  id: string;
  orderId: string;
  productName: string;
  productImage: string;
  size: string;
  qty: number;
  type: "return" | "exchange";
  exchangeSize?: string;
  reason: string;
  details: string;
  status: "Pending Approval" | "Approved" | "Received" | "Completed";
  submittedAt: string;
}
