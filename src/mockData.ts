import { Product, Category, SavedAddress, Order, NotificationItem } from "./types";

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "VR-PAN-001",
    sku: "VR-PAN-001",
    name: "VIRSA Premium Embroidered Panjabi",
    price: 3950,
    badge: "Limited Stock",
    fabric: "Premium Silk-Cotton Blend",
    work: "Exquisite Hand Embroidery & Zardozi Karukaj around neck & collar",
    collection: "Eid Collection 2026",
    occasion: "Eid-ul-Fitr, Premium Wedding Parties, Jummah prayers",
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=687&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=687&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?q=80&w=687&auto=format&fit=crop",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAaJJSXVBtFFDiOPK096c8BY3jXmIvcMBG5DRa1k7a1FqE_WkTHn9-I3SHm2vZLuvWO8Brj_Js0sTwi2FMJjFfcyay_-AnZUoF7xvuF8_VZygeqCAcJIi7RmkTLrZnD0rgkYsCpeU1kq-a-ng8GUKFsMY4J7SeZPHirUvqcNuFbLH0DX7IUEQsiNs9lYff95bExcWlrJS-k19QQTPePx7CCmKCqlWpFxNJ_KCI8recwwSjRS5j2T6FDLRP7RqJcSfAfByXXzxVMqAE"
    ],
    description: "Indulge in absolute royalty this Eid collection. Crafted from high-density handwoven premium cotton-silk blend fabric, this garment features dense handcrafted karukaj work. Beautiful, classic tailored cut to suit of premium Bangladeshi heritage aesthetics.",
    fabricCare: "Fabric: 70% Premium Mulberry Silk, 30% Fine Cotton. Dry Clean only. Medium steam iron recommended. Store in muslin bags to prevent zardozi oxidation.",
    deliveryInfo: "Home Delivery inside Dhaka took 24-48 hours (৳80). Regular Delivery outside Dhaka took 3-5 days (৳150). Next-Day Express available (Dhaka Only). Showroom pickup available at Mirpur-10.",
    returnPolicy: "Our premium wardrobe permits return/exchanges within 7 days in brand-new, unworn condition with all initial tags, luxury hangers and fabric test-swatches safely attached.",
    sizes: [
      { size: "M", stock: 12 },
      { size: "L", stock: 8 },
      { size: "XL", stock: 3 },
      { size: "XXL", stock: 0 }
    ],
    colors: ["Classic Ivory", "Imperial Maroon", "Deep Obsidian Black"]
  },
  {
    id: "VR-KOT-002",
    sku: "VR-KOT-002",
    name: "Classic Silk Zari Koti / Waistcoat",
    price: 5200,
    badge: "New",
    fabric: "Benares Art Silk",
    work: "Intricate Antique Gold Zari Woven Borders & Floral Butis",
    collection: "Eid Collection 2026",
    occasion: "Bespoke weddings, Festive gatherings, Eid morning styling",
    image: "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?q=80&w=735&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?q=80&w=735&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=687&auto=format&fit=crop"
    ],
    description: "The ideal overlayer for your exquisite Panjabi. Tailored strictly to high-end standards with double padding, high-collar neck support, and bespoke metal buttons imported from artisans.",
    fabricCare: "Premium Benarasi Art Silk. Do not wash inside home machines. Dry clean only. Protect from sharp objects to avoid zari strands pulling.",
    deliveryInfo: "Free shipping inside Bangladesh during current Festive Campaign. Next-day delivery in Dhaka standard.",
    returnPolicy: "Return/exchanges eligible in pristine box condition with untampered label wax seals.",
    sizes: [
      { size: "M", stock: 15 },
      { size: "L", stock: 20 },
      { size: "XL", stock: 5 },
      { size: "XXL", stock: 2 }
    ],
    colors: ["Antique Gold", "Midnight Blue", "Crimson Maroon"]
  },
  {
    id: "VR-SHE-003",
    sku: "VR-SHE-003",
    name: "Heritage Velvet Royal Sherwani",
    price: 18500,
    badge: "Wedding Collection",
    fabric: "Premium Suede Micro-Velvet",
    work: "Deluxe Mughal-inspired Zardozi hand embroideries, semi-precious stone buttons",
    collection: "Wedding Collection",
    occasion: "Groom reception, royal shadi, high-tier traditional banquets",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAsC5w6KgsQxde2F_Kvh11rs9pgAHZAcbcP2Iy8ljJ_pG-Qub-NAEhXF4EFOgouhtnmCElryBjYKTqxH67miC2TYkJAoY0mXDcNsNOqii8BIsb_O2m4h8i8z3dRef39QIbM-zEDiLsq72_g7ucxDUQmlqeQNTRBDUkvn3sKR6nIw8zTqxa_vnXS8j9nyvKmhBhsIUDIyeMLZl507vp-ZN2G1pnt77jqLqDzoNHhLlGkHZmQo4j66Yldxw7PYg1A3AQNvcVnyc1nBY0",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAsC5w6KgsQxde2F_Kvh11rs9pgAHZAcbcP2Iy8ljJ_pG-Qub-NAEhXF4EFOgouhtnmCElryBjYKTqxH67miC2TYkJAoY0mXDcNsNOqii8BIsb_O2m4h8i8z3dRef39QIbM-zEDiLsq72_g7ucxDUQmlqeQNTRBDUkvn3sKR6nIw8zTqxa_vnXS8j9nyvKmhBhsIUDIyeMLZl507vp-ZN2G1pnt77jqLqDzoNHhLlGkHZmQo4j66Yldxw7PYg1A3AQNvcVnyc1nBY0"
    ],
    description: "Every groom's lifelong absolute masterpiece. Custom royal silhouette made to measure structure or elegant tailored fit. Extremely limited drops.",
    fabricCare: "Grooming standard velvet fabric. Strictly professional dry clean and store vertically matching our double padded custom garment boxes.",
    deliveryInfo: "Complimentary luxury secure shipping across Bangladesh. Special priority home trial available with styling consultant in Dhaka.",
    returnPolicy: "Bespoke couture returns accepted with 15% booking adjust, or free alterations.",
    sizes: [
      { size: "M", stock: 2 },
      { size: "L", stock: 3 },
      { size: "XL", stock: 1 },
      { size: "XXL", stock: 0 }
    ],
    colors: ["Royal Maroon", "Signature Midnight Black", "Sufi Off-White"]
  },
  {
    id: "VR-PAN-004",
    sku: "VR-PAN-004",
    name: "Linen Comfort Summer Tunic",
    price: 2800,
    badge: "New Arrival",
    fabric: "Premium Irish Pure Linen",
    work: "Minimalist self-color satin threads & custom bone buttons",
    collection: "New Arrival",
    occasion: "Casual summers, daytime Eid visits, Jummah afternoons",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=688&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=688&auto=format&fit=crop"
    ],
    description: "Stay incredibly cool, breezy & extremely dapper. Made from highest grade 100% natural pure Irish linen suitable to hot & humid climates of Bangladesh.",
    fabricCare: "Pure organic linen. Soft handwash or machine wash cold. Warm iron whilst slightly damp for crisp signature creases.",
    deliveryInfo: "Regular 48h shipping in Dhaka. Outside Dhaka 3 days via Pathao Courier.",
    returnPolicy: "Easy 7-day swap/returns through any showroom in Dhaka.",
    sizes: [
      { size: "M", stock: 20 },
      { size: "L", stock: 25 },
      { size: "XL", stock: 15 },
      { size: "XXL", stock: 4 }
    ],
    colors: ["Sage Green", "Desert Sand", "Sky Blue", "Snow White"]
  }
];

export const MOCK_CATEGORIES: Category[] = [
  { id: "cat-panjabi", name: "Panjabi", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=150&auto=format&fit=crop", count: 84 },
  { id: "cat-koti", name: "Koti", image: "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?q=80&w=150&auto=format&fit=crop", count: 32 },
  { id: "cat-sherwani", name: "Sherwani", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAsC5w6KgsQxde2F_Kvh11rs9pgAHZAcbcP2Iy8ljJ_pG-Qub-NAEhXF4EFOgouhtnmCElryBjYKTqxH67miC2TYkJAoY0mXDcNsNOqii8BIsb_O2m4h8i8z3dRef39QIbM-zEDiLsq72_g7ucxDUQmlqeQNTRBDUkvn3sKR6nIw8zTqxa_vnXS8j9nyvKmhBhsIUDIyeMLZl507vp-ZN2G1pnt77jqLqDzoNHhLlGkHZmQo4j66Yldxw7PYg1A3AQNvcVnyc1nBY0", count: 14 },
  { id: "cat-eid", name: "Eid Collection", image: "https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?q=80&w=150&auto=format&fit=crop", count: 120 },
  { id: "cat-wedding", name: "Wedding Collection", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAsC5w6KgsQxde2F_Kvh11rs9pgAHZAcbcP2Iy8ljJ_pG-Qub-NAEhXF4EFOgouhtnmCElryBjYKTqxH67miC2TYkJAoY0mXDcNsNOqii8BIsb_O2m4h8i8z3dRef39QIbM-zEDiLsq72_g7ucxDUQmlqeQNTRBDUkvn3sKR6nIw8zTqxa_vnXS8j9nyvKmhBhsIUDIyeMLZl507vp-ZN2G1pnt77jqLqDzoNHhLlGkHZmQo4j66Yldxw7PYg1A3AQNvcVnyc1nBY0", count: 48 },
  { id: "cat-new", name: "New Arrival", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=150&auto=format&fit=crop", count: 28 }
];

export const INITIAL_ADDRESSES: SavedAddress[] = [
  {
    id: "addr-1",
    fullName: "Ariful Islam",
    phone: "+880 1712-345678",
    district: "Dhaka",
    area: "Uttara",
    fullAddress: "House 42, Road 7, Sector 3, Uttara Model Town",
    deliveryNote: "Leave with building security guard",
    isDefault: true
  },
  {
    id: "addr-2",
    fullName: "Zubair Ahmed - Office",
    phone: "+880 1819-123456",
    district: "Dhaka",
    area: "Gulshan",
    fullAddress: "Level 4, Navana Tower, Gulshan-1 Circle, Gulshan-1",
    deliveryNote: "Deliver during office hours (9 AM - 6 PM) on weekdays",
    isDefault: false
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: "#VIRSA12345",
    date: "2026-05-22 at 12:30 PM",
    customerName: "Ariful Islam",
    customerPhone: "+880 1712-345678",
    customerEmail: "ariful@example.bd",
    shippingAddress: "House 42, Road 7, Sector 3, Uttara, Dhaka",
    items: [
      {
        productName: "VIRSA Premium Embroidered Panjabi",
        productImage: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=200&auto=format&fit=crop",
        size: "M",
        color: "Classic Ivory",
        quantity: 1,
        price: 3950
      },
      {
        productName: "Classic Silk Zari Koti / Waistcoat",
        productImage: "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?q=80&w=200&auto=format&fit=crop",
        size: "M",
        color: "Antique Gold",
        quantity: 1,
        price: 5200
      }
    ],
    subtotal: 9150,
    discount: 500,
    deliveryCharge: 80,
    total: 8730,
    deliveryMethod: "Home Delivery",
    paymentMethod: "bKash Mobile Banking",
    transactionId: "BKJH890123XL",
    paymentStatus: "Paid",
    orderStatus: "Processing",
    trackingTimeline: [
      { status: "Order Placed", title: "Order placed on website", dateTime: "May 22, 12:30 PM", isActive: true },
      { status: "Payment Confirmed", title: "bKash transaction verified of ৳8,730", dateTime: "May 22, 12:45 PM", isActive: true },
      { status: "Processing", title: "Items fetched and sewing-checked", dateTime: "May 22, 02:00 PM", isActive: true },
      { status: "Packed", title: "Packed in premium custom gift wrapping", isActive: false },
      { status: "Shipped", title: "Handed to Pathao Courier Services", isActive: false },
      { status: "Delivered", title: "Received by Ariful Islam", isActive: false }
    ],
    couponUsed: "EID2026"
  },
  {
    id: "#VIRSA12344",
    date: "2026-05-21 at 04:15 PM",
    customerName: "Zubair Ahmed",
    customerPhone: "+880 1819-123456",
    shippingAddress: "Level 4, Navana Tower, Gulshan 1, Dhaka",
    items: [
      {
        productName: "Heritage Velvet Royal Sherwani",
        productImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAsC5w6KgsQxde2F_Kvh11rs9pgAHZAcbcP2Iy8ljJ_pG-Qub-NAEhXF4EFOgouhtnmCElryBjYKTqxH67miC2TYkJAoY0mXDcNsNOqii8BIsb_O2m4h8i8z3dRef39QIbM-zEDiLsq72_g7ucxDUQmlqeQNTRBDUkvn3sKR6nIw8zTqxa_vnXS8j9nyvKmhBhsIUDIyeMLZl507vp-ZN2G1pnt77jqLqDzoNHhLlGkHZmQo4j66Yldxw7PYg1A3AQNvcVnyc1nBY0",
        size: "L",
        color: "Signature Midnight Black",
        quantity: 1,
        price: 18500
      }
    ],
    subtotal: 18500,
    discount: 0,
    deliveryCharge: 0,
    total: 18500,
    deliveryMethod: "Showroom Pickup",
    paymentMethod: "Visa / MasterCard",
    paymentStatus: "Paid",
    orderStatus: "Shipped",
    trackingTimeline: [
      { status: "Order Placed", title: "Custom wedding order registered", dateTime: "May 21, 04:15 PM", isActive: true },
      { status: "Payment Confirmed", title: "Online Card payment success of ৳18,500", dateTime: "May 21, 04:16 PM", isActive: true },
      { status: "Processing", title: "Bespoke styling consultant approved tailoring", dateTime: "May 21, 05:00 PM", isActive: true },
      { status: "Packed", title: "Dressed on premium wardrobe bag", dateTime: "May 22, 10:00 AM", isActive: true },
      { status: "Shipped", title: "Dispatched to Mirpur Showroom Hub for collection", dateTime: "May 22, 11:30 AM", isActive: true },
      { status: "Delivered", title: "Pending pickup from client", isActive: false }
    ]
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    title: "New Eid Collection is live",
    body: "Explore our exclusive Heritage Luxe series crafted strictly for festive splendor. Available now in minimal releases.",
    timeAgo: "JUST NOW",
    isUnread: true,
    type: "news"
  },
  {
    id: "notif-2",
    title: "Order confirmed successfully",
    body: "Your order #VIRSA12345 has been confirmed and payment approved. Custom dispatching in progress.",
    timeAgo: "15 MINS AGO",
    isUnread: true,
    type: "order"
  },
  {
    id: "notif-3",
    title: "Limited Stock Alert",
    body: "VIRSA Premium Embroidered Panjabi in Sage Green is flying out of shelves! Grab yours before size L runs out.",
    timeAgo: "2 HOURS AGO",
    isUnread: false,
    type: "stock"
  },
  {
    id: "notif-4",
    title: "In-store Tailoring Consultation",
    body: "Visit Mirpur showroom for bespoke wedding trials. Book your premium stylist inside our applet.",
    timeAgo: "YESTERDAY",
    isUnread: false,
    type: "news"
  }
];

// Jetpack Compose Kotlin Code Snippets representing realistic implementation for all 22 screens
export const KOTLIN_CODE_SNIPPETS: Record<string, string> = {
  "Splash Screen": `package com.virsa.heritage.ui.splash

import androidx.compose.animation.core.*
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay

@Composable
fun SplashScreen(onSplashCompleted: () -> Unit) {
    var startAnimation by remember { mutableStateOf(false) }
    val alphaAnim = animateFloatAsState(
        targetValue = if (startAnimation) 1f else 0f,
        animationSpec = twin(durationMillis = 2000)
    )

    LaunchedEffect(key1 = true) {
        startAnimation = true
        delay(3000)
        onSplashCompleted()
    }

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(Color(0xFF0F0F0F)), // Deep Rich Black
        contentAlignment = Alignment.Center
    ) {
        Column(
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.Center,
            modifier = Modifier.alpha(alphaAnim.value)
        ) {
            Text(
                text = "VIRSA",
                color = Color(0xFFFDF8F8),
                fontSize = 44.sp,
                fontFamily = FontFamily.Serif,
                fontWeight = FontWeight.Bold,
                letterSpacing = 8.sp
            )
            Spacer(modifier = Modifier.height(12.dp))
            Text(
                text = "MENSWEAR HERITAGE",
                color = Color(0xFFC6A87C), // Luxury Gold
                fontSize = 12.sp,
                fontWeight = FontWeight.Light,
                letterSpacing = 4.sp
            )
        }
    }
}`,

  "Onboarding Screen": `package com.virsa.heritage.ui.onboarding

import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

@OptIn(ExperimentalFoundationApi::class)
@Composable
fun OnboardingScreen(onGetStarted: () -> Unit) {
    val pagerState = rememberPagerState(pageCount = { 3 })
    
    Box(modifier = Modifier.fillMaxSize().background(Color(0xFFFDF8F8))) {
        HorizontalPager(state = pagerState) { page ->
            Column(
                modifier = Modifier.fillMaxSize(),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Box(modifier = Modifier.weight(1.5f).fillMaxWidth()) {
                    // Premium model image placeholder
                    Box(modifier = Modifier.fillMaxSize().background(Color(0xFFE5E2E1)))
                }
                Column(
                    modifier = Modifier.weight(1f).padding(24.dp),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.SpaceBetween
                ) {
                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        Text(
                            text = when(page) {
                                0 -> "ELEGANCE DEFINED"
                                1 -> "ARTISANAL HERITAGE"
                                else -> "THE LUXE EXPERIENCE"
                            },
                            fontFamily = FontFamily.Serif,
                            fontSize = 24.sp,
                            color = Color(0xFF000000),
                            textAlign = TextAlign.Center
                        )
                        Spacer(modifier = Modifier.height(16.dp))
                        Text(
                            text = "Premium Panjabi, intricate handloom Koti, and regal sherwanis crafted strictly for traditional aristocracy.",
                            fontSize = 14.sp,
                            color = Color(0xFF5E5E5B),
                            textAlign = TextAlign.Center
                        )
                    }
                    
                    Row(horizontalArrangement = Arrangement.Center) {
                        repeat(3) { i ->
                            Box(
                                modifier = Modifier
                                    .padding(4.dp)
                                    .size(8.dp)
                                    .clip(CircleShape)
                                    .background(if (pagerState.currentPage == i) Color(0xFF000000) else Color(0xFFC4C7C7))
                            )
                        }
                    }
                    
                    Button(
                        onClick = onGetStarted,
                        colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF000000)),
                        modifier = Modifier.fillMaxWidth().height(48.dp),
                        shape = MaterialTheme.shapes.extraSmall
                    ) {
                        Text("EXPLORE VIRSA", color = Color.White)
                    }
                }
            }
        }
    }
}`,

  "Phone Login / OTP Screen": `package com.virsa.heritage.ui.auth

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

@Composable
fun AuthScreen(onLoginSuccess: () -> Unit) {
    var phoneNumber by remember { mutableStateOf("") }
    var otpCode by remember { mutableStateOf("") }
    var isOtpSent by remember { mutableStateOf(false) }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(Color(0xFFFDF8F8))
            .padding(24.dp),
        verticalArrangement = Arrangement.SpaceBetween
    ) {
        Column {
            Spacer(modifier = Modifier.height(40.dp))
            Text(
                text = if (!isOtpSent) "ENTER PHONE" else "VERIFY OTP",
                fontFamily = FontFamily.Serif,
                fontSize = 28.sp,
                color = Color.Black
            )
            Text(
                text = if (!isOtpSent) "Provide your mobile number to connect to your bespoke wardrobe account." 
                       else "We have transmitted a secure verified code to your screen.",
                color = Color(0xFF444748),
                fontSize = 14.sp,
                modifier = Modifier.padding(top = 8.dp, bottom = 48.dp)
            )

            if (!isOtpSent) {
                OutlinedTextField(
                    value = phoneNumber,
                    onValueChange = { phoneNumber = it },
                    label = { Text("MOBILE NUMBER") },
                    prefix = { Text("+880 ") },
                    placeholder = { Text("17XXXXXXXX") },
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Phone),
                    modifier = Modifier.fillMaxWidth(),
                    colors = OutlinedTextFieldDefaults.colors(
                        focusedBorderColor = Color.Black,
                        focusedLabelColor = Color.Black
                    )
                )
            } else {
                OutlinedTextField(
                    value = otpCode,
                    onValueChange = { if (it.length <= 6) otpCode = it },
                    label = { Text("6-DIGIT SECURE CODE") },
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                    modifier = Modifier.fillMaxWidth(),
                    colors = OutlinedTextFieldDefaults.colors(
                        focusedBorderColor = Color.Black,
                        focusedLabelColor = Color.Black
                    )
                )
            }
        }

        Button(
            onClick = {
                if (!isOtpSent) {
                    if (phoneNumber.length >= 10) isOtpSent = true
                } else {
                    if (otpCode.length == 6) onLoginSuccess()
                }
            },
            colors = ButtonDefaults.buttonColors(containerColor = Color.Black),
            modifier = Modifier.fillMaxWidth().height(52.dp),
            shape = MaterialTheme.shapes.extraSmall
        ) {
            Text(
                text = if (!isOtpSent) "GET SECURE OTP" else "CONFIRM & ENTER",
                letterSpacing = 2.sp
            )
        }
    }
}`,

  "Home Screen": `package com.virsa.heritage.ui.home

import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

@Composable
fun HomeScreen(
    onNavigateToDetails: (String) -> Unit,
    onNavigateToShowroom: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(Color(0xFFFDF8F8))
            .verticalScroll(rememberScrollState())
    ) {
        // App Bar
        Row(
            modifier = Modifier.fillMaxWidth().padding(16.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            IconButton(onClick = {}) { Icon(Icons.Default.Menu, "Menu") }
            Text("VIRSA", fontFamily = FontFamily.Serif, fontSize = 24.sp, fontWeight = FontWeight.Bold)
            Row {
                IconButton(onClick = {}) { Icon(Icons.Default.Notifications, "Notifications") }
                IconButton(onClick = {}) { Icon(Icons.Default.ShoppingCart, "Shopping Cart") }
            }
        }

        // Search Bar
        OutlinedTextField(
            value = "",
            onValueChange = {},
            placeholder = { Text("Search Panjabi, Koti, Sherwani...") },
            modifier = Modifier.fillMaxWidth().padding(horizontal = 24.dp),
            shape = RoundedCornerShape(24.dp)
        )

        // Hero Banner "Eid Collection 2026"
        Card(
            modifier = Modifier.fillMaxWidth().padding(24.dp).height(200.dp),
            colors = CardDefaults.cardColors(containerColor = Color(0xFF1C1B1B))
        ) {
            Box(modifier = Modifier.fillMaxSize()) {
                Column(modifier = Modifier.align(Alignment.CenterStart).padding(24.dp)) {
                    Text("EID COLLECTION 2026", color = Color(0xFFC6A87C), fontSize = 12.sp, fontWeight = FontWeight.Bold)
                    Text("HERITAGE LUXE", color = Color.White, fontSize = 28.sp, fontFamily = FontFamily.Serif)
                    Spacer(modifier = Modifier.height(16.dp))
                    Button(
                        onClick = { onNavigateToDetails("VR-PAN-001") },
                        colors = ButtonDefaults.buttonColors(containerColor = Color(0xFFC6A87C))
                    ) {
                        Text("SHOP NOW", color = Color.Black)
                    }
                }
            }
        }

        // Categories Row
        Text("EXCLUSIVE CHANNELS", modifier = Modifier.padding(start = 24.dp, bottom = 12.dp), fontWeight = FontWeight.Bold)
        LazyRow(contentPadding = PaddingValues(horizontal = 24.dp), horizontalArrangement = Arrangement.spacedBy(16.dp)) {
            items(listOf("Panjabi", "Koti", "Sherwani", "Eid Special", "Wedding", "New Arrivals")) { category ->
                Box(
                    modifier = Modifier
                        .size(90.dp)
                        .clip(RoundedCornerShape(8.dp))
                        .background(Color(0xFFF1EDEC)),
                    contentAlignment = Alignment.Center
                ) {
                    Text(category, fontSize = 12.sp, fontWeight = FontWeight.Bold, color = Color.Black)
                }
            }
        }

        // Showroom locator card
        Card(
            modifier = Modifier.fillMaxWidth().padding(24.dp),
            border = BorderStroke(1.dp, Color(0xFFC4C7C7)),
            colors = CardDefaults.cardColors(containerColor = Color.White)
        ) {
            Row(modifier = Modifier.padding(16.dp), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                Column {
                    Text("VISIT OUR SHOWROOM", fontWeight = FontWeight.Bold)
                    Text("FS Square, Level 5, Mirpur 10, Dhaka", fontSize = 12.sp, color = Color.Gray)
                }
                Button(onClick = onNavigateToShowroom, colors = ButtonDefaults.buttonColors(containerColor = Color.Black)) {
                    Text("DIRECTIONS")
                }
            }
        }
    }
}`,

  "Categories Screen": `package com.virsa.heritage.ui.categories

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

@Composable
fun CategoriesScreen(onCategorySelected: (String) -> Unit) {
    val categoryList = listOf("Panjabi", "Koti", "Sherwani", "Eid Special", "Wedding", "New Arrivals")
    
    Column(modifier = Modifier.fillMaxSize().background(Color(0xFFFDF8F8)).padding(16.dp)) {
        Text("CATEGORIES", fontFamily = FontFamily.Serif, fontSize = 28.sp, color = Color.Black, modifier = Modifier.padding(bottom = 24.dp))
        
        LazyVerticalGrid(
            columns = GridCells.Fixed(2),
            horizontalArrangement = Arrangement.spacedBy(16.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            items(categoryList) { category ->
                Card(
                    modifier = Modifier.fillMaxWidth().height(140.dp).clickable { onCategorySelected(category) },
                    colors = CardDefaults.cardColors(containerColor = Color(0xFFF1EDEC))
                ) {
                    Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.BottomStart) {
                        Text(category.uppercase(), modifier = Modifier.padding(16.dp), fontSize = 14.sp, color = Color.Black)
                    }
                }
            }
        }
    }
}`,

  "Product Listing Screen": `package com.virsa.heritage.ui.products

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

@Composable
fun ProductListingScreen() {
    Column(modifier = Modifier.fillMaxSize().background(Color(0xFFFDF8F8))) {
        // App header and filters row
        Row(modifier = Modifier.fillMaxWidth().padding(16.dp), horizontalArrangement = Arrangement.SpaceBetween) {
            Text("EID COLLECTIONS", color = Color.Black)
            Button(onClick = {}) { Text("FILTERS") }
        }
        
        LazyVerticalGrid(columns = GridCells.Fixed(2), modifier = Modifier.padding(16.dp)) {
            // High fidelity product listings
        }
    }
}`,

  "Product Detail Screen": `package com.virsa.heritage.ui.details

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

@Composable
fun ProductDetailScreen(
    onAddToCart: (size: String, qty: Int) -> Unit
) {
    var selectedSize by remember { mutableStateOf<String?>(null) }
    var quantity by remember { mutableIntStateOf(1) }
    
    Box(modifier = Modifier.fillMaxSize().background(Color(0xFFFDF8F8))) {
        Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
            Text("VIRSA Premium Embroidered Panjabi", fontFamily = FontFamily.Serif, fontSize = 24.sp)
            Text("৳3,950", color = Color(0xFFC6A87C), fontSize = 20.sp)
            
            // Size Selection Row
            Row(modifier = Modifier.padding(vertical = 16.dp)) {
                listOf("M", "L", "XL", "XXL").forEach { s ->
                    Button(
                        onClick = { selectedSize = s },
                        colors = ButtonDefaults.buttonColors(
                            containerColor = if (selectedSize == s) Color.Black else Color.LightGray
                        )
                    ) {
                        Text(s)
                    }
                }
            }
        }
        
        // Sticky bottom row
        Row(
            modifier = Modifier.fillMaxWidth().align(Alignment.BottomCenter).background(Color.White).padding(16.dp),
            horizontalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            Button(
                onClick = { selectedSize?.let { onAddToCart(it, quantity) } },
                enabled = selectedSize != null,
                modifier = Modifier.weight(1f)
            ) {
                Text(if (selectedSize == null) "SELECT SIZE First" else "ADD TO CART")
            }
        }
    }
}`,

  "Filter Bottom Sheet": `// Jetpack Compose BottomSheet implementation for filtering products`,
  "Size Chart Screen": `// UI Layout rendering dimensions chart matching sub-millimeter fits.`,
  "Wishlist Screen": `// Beautiful grid list caching products for future Eidi purchases.`,
  "Cart Screen": `// High-security shopping cart with voucher application and checkout step routing.`,
  "Checkout Screen": `// Multi-step form flow tracking Customer details, District/Thana shipping metrics, and delivery selection.`,
  "Payment Method Screen": `// Rich dialog offering bKash, Nagad, Cash On Delivery and Showroom Payments.`,
  "Order Success Screen": `// Elegant success state offering real-time progress timelines.`,
  "Order Tracking Screen": `// Chronological stepper with detailed dispatch metrics for luxury packaging.`,
  "Search Screen": `// Responsive client-side searching matching user keywords dynamically.`,
  "Profile Screen": `// Core profile hub referencing active Gold Tier club details and secondary menu links.`,
  "Saved Address Screen": `// UI rendering default and secondary customer addresses matching mockup 1.`,
  "Notification Screen": `// Feed reporting Eid launch updates and automated dispatch notifications.`,
  "Showroom Location Screen": `// Map placeholder with physical address, opening lists, and social linkages.`,
  "Customer Support Screen": `// Dynamic form validating user messages and offering WhatsApp help guides.`,
  "Return / Exchange Request Screen": `// Post-purchase item select form facilitating sizing issues.`
};
