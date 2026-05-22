import { Product, Category, CartItem, SavedAddress, Order, SupportTicket } from "../types";
import { MOCK_PRODUCTS, MOCK_CATEGORIES, INITIAL_ADDRESSES, INITIAL_ORDERS } from "../mockData";

// ==========================================
// 1. DATA MODELS & ENTITIES
// ==========================================

// --- Customer Model ---
export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  addresses: SavedAddress[];
  createdAt: string;
}

export class CustomerModel implements Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  addresses: SavedAddress[];
  createdAt: string;

  constructor(data: Partial<Customer>) {
    this.id = data.id || "CUST-" + Math.floor(1000 + Math.random() * 9000);
    this.name = data.name || "";
    this.phone = data.phone || "";
    this.email = data.email;
    this.addresses = data.addresses || [];
    this.createdAt = data.createdAt || new Date().toISOString();
  }

  static fromJSON(json: any): CustomerModel {
    return new CustomerModel({
      id: json?.id,
      name: json?.name,
      phone: json?.phone,
      email: json?.email,
      addresses: json?.addresses,
      createdAt: json?.createdAt
    });
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      phone: this.phone,
      email: this.email,
      addresses: this.addresses,
      createdAt: this.createdAt
    };
  }
}

// --- Payment Method Model ---
export interface PaymentMethod {
  id: string;
  name: string;
  type: "COD" | "MobileWallet" | "Card";
  instructions?: string;
  accountNo?: string;
  isActive: boolean;
}

export class PaymentMethodModel implements PaymentMethod {
  id: string;
  name: string;
  type: "COD" | "MobileWallet" | "Card";
  instructions?: string;
  accountNo?: string;
  isActive: boolean;

  constructor(data: Partial<PaymentMethod>) {
    this.id = data.id || "";
    this.name = data.name || "";
    this.type = data.type || "COD";
    this.instructions = data.instructions;
    this.accountNo = data.accountNo;
    this.isActive = data.isActive !== undefined ? data.isActive : true;
  }

  static fromJSON(json: any): PaymentMethodModel {
    return new PaymentMethodModel({
      id: json?.id,
      name: json?.name,
      type: json?.type,
      instructions: json?.instructions,
      accountNo: json?.accountNo,
      isActive: json?.isActive
    });
  }
}

// --- Product Model ---
export class ProductModel implements Product {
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

  constructor(data: Partial<Product>) {
    this.id = data.id || "";
    this.name = data.name || "";
    this.price = data.price || 0;
    this.sku = data.sku || "";
    this.badge = data.badge;
    this.fabric = data.fabric || "";
    this.work = data.work || "";
    this.collection = data.collection || "";
    this.occasion = data.occasion || "";
    this.image = data.image || "";
    this.images = data.images || [];
    this.description = data.description || "";
    this.fabricCare = data.fabricCare || "";
    this.deliveryInfo = data.deliveryInfo || "";
    this.returnPolicy = data.returnPolicy || "";
    this.sizes = data.sizes || [];
    this.colors = data.colors || [];
  }

  static fromJSON(json: any): ProductModel {
    return new ProductModel(json);
  }

  hasStockForSize(sizeName: string): boolean {
    const found = this.sizes.find(s => s.size === sizeName);
    return found ? found.stock > 0 : false;
  }
}

// --- Category Model ---
export class CategoryModel implements Category {
  id: string;
  name: string;
  image: string;
  count: number;

  constructor(data: Partial<Category>) {
    this.id = data.id || "";
    this.name = data.name || "";
    this.image = data.image || "";
    this.count = data.count || 0;
  }

  static fromJSON(json: any): CategoryModel {
    return new CategoryModel(json);
  }
}

// --- Cart Item Model ---
export class CartItemModel implements CartItem {
  id: string;
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;

  constructor(data: Partial<CartItem>) {
    this.id = data.id || "cart-" + Math.random().toString(36).substring(2, 9);
    this.product = data.product ? new ProductModel(data.product) : new ProductModel({});
    this.selectedSize = data.selectedSize || "M";
    this.selectedColor = data.selectedColor || "";
    this.quantity = data.quantity || 1;
  }

  static fromJSON(json: any): CartItemModel {
    return new CartItemModel(json);
  }

  getSubtotal(): number {
    return this.product.price * this.quantity;
  }
}

// --- Address Model ---
export class AddressModel implements SavedAddress {
  id: string;
  fullName: string;
  phone: string;
  district: string;
  area: string;
  fullAddress: string;
  deliveryNote?: string;
  isDefault: boolean;

  constructor(data: Partial<SavedAddress>) {
    this.id = data.id || "addr-" + Math.floor(1000 + Math.random() * 9000);
    this.fullName = data.fullName || "";
    this.phone = data.phone || "";
    this.district = data.district || "Dhaka";
    this.area = data.area || "";
    this.fullAddress = data.fullAddress || "";
    this.deliveryNote = data.deliveryNote;
    this.isDefault = data.isDefault || false;
  }

  static fromJSON(json: any): AddressModel {
    return new AddressModel(json);
  }
}

// --- Order Model ---
export class OrderModel implements Order {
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

  constructor(data: Partial<Order>) {
    this.id = data.id || "";
    this.date = data.date || new Date().toLocaleString();
    this.customerName = data.customerName || "";
    this.customerPhone = data.customerPhone || "";
    this.customerEmail = data.customerEmail;
    this.shippingAddress = data.shippingAddress || "";
    this.items = data.items || [];
    this.subtotal = data.subtotal || 0;
    this.discount = data.discount || 0;
    this.deliveryCharge = data.deliveryCharge || 0;
    this.total = data.total || 0;
    this.deliveryMethod = data.deliveryMethod || "Home Delivery";
    this.paymentMethod = data.paymentMethod || "Cash on Delivery";
    this.transactionId = data.transactionId;
    this.paymentImage = data.paymentImage;
    this.paymentStatus = data.paymentStatus || "Unpaid";
    this.orderStatus = data.orderStatus || "Order Placed";
    this.trackingTimeline = data.trackingTimeline || [];
    this.couponUsed = data.couponUsed;
  }

  static fromJSON(json: any): OrderModel {
    return new OrderModel(json);
  }
}

// ==========================================
// 2. REPOSITORY ABSTRACT LAYERS
// ==========================================

export interface IProductRepository {
  getProducts(): Promise<ProductModel[]>;
  getProductById(id: string): Promise<ProductModel | null>;
  getCategories(): Promise<CategoryModel[]>;
}

export interface ICartRepository {
  getCart(): Promise<CartItemModel[]>;
  addToCart(item: CartItemModel): Promise<CartItemModel[]>;
  removeFromCart(itemId: string): Promise<CartItemModel[]>;
  updateCartQty(itemId: string, qty: number): Promise<CartItemModel[]>;
  clearCart(): Promise<void>;
}

export interface IOrderRepository {
  getOrders(): Promise<OrderModel[]>;
  getOrderById(id: string): Promise<OrderModel | null>;
  placeOrder(order: OrderModel): Promise<OrderModel>;
  updateOrderStatus(orderId: string, status: string): Promise<OrderModel>;
}

export interface IUserRepository {
  getCustomerProfile(): Promise<CustomerModel>;
  sendLoginOtp(phone: string): Promise<{ success: boolean; message: string }>;
  verifyLoginOtp(phone: string, otp: string): Promise<{ success: boolean; token?: string; customer?: CustomerModel; message?: string }>;
  getAddresses(): Promise<AddressModel[]>;
  addAddress(address: AddressModel): Promise<AddressModel[]>;
  deleteAddress(id: string): Promise<AddressModel[]>;
  submitSupportTicket(ticket: Partial<SupportTicket>): Promise<{ success: boolean; ticketId: string }>;
}

// ==========================================
// 3. REAL BACKEND API SERVICE - PLACEHOLDERS with TODOs
// ==========================================

export class ApiService {
  private baseUrl = "/api/v1";

  /**
   * TODO: Login OTP API
   * POST /api/v1/auth/send-otp
   */
  async sendLoginOtp(phone: string): Promise<{ success: boolean; message: string }> {
    console.log(`[API Call Placeholder] OTP requested for phone: ${phone}`);
    // Real implementation:
    // const response = await fetch(`${this.baseUrl}/auth/send-otp`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ phone })
    // });
    // return response.json();
    throw new Error("API Route Placeholder. Endpoint config missing in .env");
  }

  /**
   * TODO: Login OTP API (Verify)
   * POST /api/v1/auth/verify-otp
   */
  async verifyLoginOtp(phone: string, otp: string): Promise<{ success: boolean; token: string; customer: any }> {
    console.log(`[API Call Placeholder] Verify OTP ${otp} for phone: ${phone}`);
    // Real implementation:
    // const response = await fetch(`${this.baseUrl}/auth/verify-otp`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ phone, otp })
    // });
    // return response.json();
    throw new Error("API Route Placeholder. Offline environment.");
  }

  /**
   * TODO: Product list API
   * GET /api/v1/products
   */
  async fetchProducts(): Promise<any[]> {
    console.log("[API Call Placeholder] Fetching all product catalogs");
    // Real implementation:
    // const response = await fetch(`${this.baseUrl}/products`);
    // return response.json();
    throw new Error("API Route Placeholder.");
  }

  /**
   * TODO: Product detail API
   * GET /api/v1/products/:id
   */
  async fetchProductDetail(id: string): Promise<any> {
    console.log(`[API Call Placeholder] Fetching product details for ${id}`);
    // Real implementation:
    // const response = await fetch(`${this.baseUrl}/products/${id}`);
    // return response.json();
    throw new Error("API Route Placeholder.");
  }

  /**
   * TODO: Cart API
   * GET /api/v1/cart
   */
  async fetchCart(): Promise<any[]> {
    console.log("[API Call Placeholder] Fetching user's remote cart items");
    // Real implementation:
    // const response = await fetch(`${this.baseUrl}/cart`);
    // return response.json();
    throw new Error("API Route Placeholder.");
  }

  /**
   * TODO: Cart API (Update Item)
   * PATCH /api/v1/cart/items/:id
   */
  async updateCartItem(itemId: string, qty: number): Promise<any> {
    console.log(`[API Call Placeholder] Saving item ${itemId} qty change to ${qty}`);
    // Real implementation:
    // const response = await fetch(`${this.baseUrl}/cart/items/${itemId}`, {
    //   method: "PATCH",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ quantity: qty })
    // });
    // return response.json();
    throw new Error("API Route Placeholder.");
  }

  /**
   * TODO: Checkout API
   * POST /api/v1/orders/checkout-validate
   */
  async validateCheckout(checkoutPayload: any): Promise<{ valid: boolean; errors?: string[] }> {
    console.log("[API Call Placeholder] System validating order checkout conditions", checkoutPayload);
    // Real implementation:
    // const response = await fetch(`${this.baseUrl}/orders/checkout-validate`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(checkoutPayload)
    // });
    // return response.json();
    throw new Error("API Route Placeholder.");
  }

  /**
   * TODO: Payment submit API
   * POST /api/v1/payments/submit
   */
  async submitPaymentProof(payload: { orderId: string; paymentMethod: string; txId?: string; imageBase64?: string }): Promise<{ success: boolean }> {
    console.log("[API Call Placeholder] Posting payment proof details to transaction database", payload);
    // Real implementation:
    // const response = await fetch(`${this.baseUrl}/payments/submit`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(payload)
    // });
    // return response.json();
    throw new Error("API Route Placeholder.");
  }

  /**
   * TODO: Order tracking API
   * GET /api/v1/orders/:id/track
   */
  async trackOrderDetails(orderId: string): Promise<any> {
    console.log(`[API Call Placeholder] Tracking stream lookup for ID: ${orderId}`);
    // Real implementation:
    // const response = await fetch(`${this.baseUrl}/orders/${orderId}/track`);
    // return response.json();
    throw new Error("API Route Placeholder.");
  }

  /**
   * TODO: Profile API
   * GET /api/v1/customers/me
   */
  async fetchCurrentCustomer(): Promise<any> {
    console.log("[API Call Placeholder] Retrieving authenticated profile attributes");
    // Real implementation:
    // const response = await fetch(`${this.baseUrl}/customers/me`);
    // return response.json();
    throw new Error("API Route Placeholder.");
  }

  /**
   * TODO: Profile API (Addresses Sync)
   * POST /api/v1/customers/addresses
   */
  async saveAddress(address: any): Promise<any> {
    console.log("[API Call Placeholder] Storing saved shipping coordinates", address);
    // Real implementation:
    // const response = await fetch(`${this.baseUrl}/customers/addresses`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(address)
    // });
    // return response.json();
    throw new Error("API Route Placeholder.");
  }

  /**
   * TODO: Support ticket API
   * POST /api/v1/support/tickets
   */
  async submitSupportAgentTicket(ticket: any): Promise<{ ticketId: string }> {
    console.log("[API Call Placeholder] Routing support form inputs to CRM dashboard", ticket);
    // Real implementation:
    // const response = await fetch(`${this.baseUrl}/support/tickets`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(ticket)
    // });
    // return response.json();
    throw new Error("API Route Placeholder.");
  }
}

// ==========================================
// 4. MOCK DATA IMPLEMENTATION LAYER
// ==========================================

export class MockRepository implements IProductRepository, ICartRepository, IOrderRepository, IUserRepository {
  private products: ProductModel[] = MOCK_PRODUCTS.map(p => new ProductModel(p));
  private categories: CategoryModel[] = MOCK_CATEGORIES.map(c => new CategoryModel(c));
  private cart: CartItemModel[] = [];
  private orders: OrderModel[] = INITIAL_ORDERS.map(o => new OrderModel(o));
  private addresses: AddressModel[] = INITIAL_ADDRESSES.map(a => new AddressModel(a));
  private currentCustomerCount = 0;
  private currentCustomer: CustomerModel = new CustomerModel({
    id: "CUST-VIRSA786",
    name: "Ariful Islam",
    phone: "+880 1712-345678",
    email: "patron@virsa.com",
    addresses: INITIAL_ADDRESSES,
    createdAt: new Date().toISOString()
  });

  // --- Product Repository ---
  async getProducts(): Promise<ProductModel[]> {
    return [...this.products];
  }

  async getProductById(id: string): Promise<ProductModel | null> {
    const found = this.products.find(p => p.id === id);
    return found ? found : null;
  }

  async getCategories(): Promise<CategoryModel[]> {
    return [...this.categories];
  }

  // --- Cart Repository ---
  async getCart(): Promise<CartItemModel[]> {
    return [...this.cart];
  }

  async addToCart(item: CartItemModel): Promise<CartItemModel[]> {
    const existing = this.cart.find(
      c => c.product.id === item.product.id && 
           c.selectedSize === item.selectedSize && 
           c.selectedColor === item.selectedColor
    );
    if (existing) {
      existing.quantity += item.quantity;
    } else {
      this.cart.push(item);
    }
    return [...this.cart];
  }

  async removeFromCart(itemId: string): Promise<CartItemModel[]> {
    this.cart = this.cart.filter(item => item.id !== itemId);
    return [...this.cart];
  }

  async updateCartQty(itemId: string, qty: number): Promise<CartItemModel[]> {
    this.cart = this.cart.map(item => {
      if (item.id === itemId) {
        return new CartItemModel({ ...item, quantity: qty });
      }
      return item;
    });
    return [...this.cart];
  }

  async clearCart(): Promise<void> {
    this.cart = [];
  }

  // --- Order Repository ---
  async getOrders(): Promise<OrderModel[]> {
    return [...this.orders];
  }

  async getOrderById(id: string): Promise<OrderModel | null> {
    const found = this.orders.find(o => o.id === id);
    return found ? found : null;
  }

  async placeOrder(order: OrderModel): Promise<OrderModel> {
    this.orders.unshift(order);
    await this.clearCart();
    return order;
  }

  async updateOrderStatus(orderId: string, status: string): Promise<OrderModel> {
    this.orders = this.orders.map(o => {
      if (o.id === orderId) {
        const stepsOrder = ["Order Placed", "Payment Confirmed", "Processing", "Packed", "Shipped", "Delivered"];
        const currentStepIdx = stepsOrder.indexOf(status);
        const updatedTimeline = o.trackingTimeline.map(step => {
          const stepIdx = stepsOrder.indexOf(step.status);
          if (step.status === status) {
            return { ...step, isActive: true, dateTime: "Updated Today" };
          } else if (stepIdx <= currentStepIdx && stepIdx !== -1) {
            return { ...step, isActive: true, dateTime: step.dateTime || "Passed status update" };
          } else {
            return { ...step, isActive: false, dateTime: undefined };
          }
        });
        return new OrderModel({
          ...o,
          orderStatus: status as any,
          trackingTimeline: updatedTimeline
        });
      }
      return o;
    });
    const found = this.orders.find(o => o.id === orderId);
    if (!found) {
      throw new Error(`Order ${orderId} not found`);
    }
    return found;
  }

  // --- User / Customer Repository ---
  async getCustomerProfile(): Promise<CustomerModel> {
    return this.currentCustomer;
  }

  async sendLoginOtp(phone: string): Promise<{ success: boolean; message: string }> {
    return { success: true, message: `OTP code sent successfully to ${phone}` };
  }

  async verifyLoginOtp(phone: string, otp: string): Promise<{ success: boolean; token?: string; customer?: CustomerModel; message?: string }> {
    if (otp === "1234" || otp === "123456" || otp.length >= 4) {
      this.currentCustomer = new CustomerModel({
        id: "CUST-VIRSA786",
        name: "Ariful Islam",
        phone: phone,
        email: "patron@virsa.com",
        addresses: this.addresses,
        createdAt: new Date().toISOString()
      });
      return { 
        success: true, 
        token: "mock-jwt-virsapatron-token", 
        customer: this.currentCustomer 
      };
    }
    return { success: false, message: "Invalid/expired OTP code" };
  }

  async getAddresses(): Promise<AddressModel[]> {
    return [...this.addresses];
  }

  async addAddress(address: AddressModel): Promise<AddressModel[]> {
    this.addresses.unshift(address);
    return [...this.addresses];
  }

  async deleteAddress(id: string): Promise<AddressModel[]> {
    this.addresses = this.addresses.filter(a => a.id !== id);
    return [...this.addresses];
  }

  async submitSupportTicket(ticket: Partial<SupportTicket>): Promise<{ success: boolean; ticketId: string }> {
    const tid = "TKT-" + Math.floor(10000 + Math.random() * 90000);
    return { success: true, ticketId: tid };
  }
}

// Global instance exports for quick UI linking
export const apiServicePlaceholder = new ApiService();
export const mockRepositoryInstance = new MockRepository();
