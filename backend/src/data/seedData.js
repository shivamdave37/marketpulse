export const demoUsers = [
  { id: "user-alex", name: "Alex Johnson", email: "alex@marketpulse.demo" },
  { id: "user-priya", name: "Priya Sharma", email: "priya@marketpulse.demo" },
  { id: "user-noah", name: "Noah Carter", email: "noah@marketpulse.demo" }
];

export const categories = [
  { id: "cat-electronics", name: "Electronics", slug: "electronics", parentId: null },
  { id: "cat-fashion", name: "Fashion", slug: "fashion", parentId: null },
  { id: "cat-home", name: "Home & Kitchen", slug: "home-kitchen", parentId: null },
  { id: "cat-smartphones", name: "Smartphones", slug: "smartphones", parentId: "cat-electronics" },
  { id: "cat-audio", name: "Audio", slug: "audio", parentId: "cat-electronics" },
  { id: "cat-wearables", name: "Wearables", slug: "wearables", parentId: "cat-electronics" }
];

export const products = [
  {
    id: "prod-aurora-x1",
    name: "Aurora X1 5G Smartphone",
    brand: "NovaTech",
    categoryId: "cat-smartphones",
    price: 28999,
    originalPrice: 32999,
    discountPercentage: 12,
    description: "AMOLED display, 108MP camera, and fast charge battery for all-day shopping, streaming, and photography.",
    rating: 4.5,
    reviewCount: 184,
    stock: 16,
    badge: "Deal of the Day",
    deliveryMessage: "Free delivery by tomorrow",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "prod-sonicbuds-pro",
    name: "SonicBuds Pro ANC Earbuds",
    brand: "PulseAudio",
    categoryId: "cat-audio",
    price: 4999,
    originalPrice: 6999,
    discountPercentage: 29,
    description: "Premium noise cancellation, wireless charging, and dual-device pairing for commuters and remote work.",
    rating: 4.3,
    reviewCount: 267,
    stock: 34,
    badge: "Best Seller",
    deliveryMessage: "Get it in 2 days",
    image: "https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "prod-zenfit-watch",
    name: "ZenFit Active Smartwatch",
    brand: "ZenFit",
    categoryId: "cat-wearables",
    price: 7999,
    originalPrice: 9999,
    discountPercentage: 20,
    description: "Fitness tracking, SpO2 monitoring, and a bright edge-to-edge display for active lifestyles.",
    rating: 4.2,
    reviewCount: 145,
    stock: 22,
    badge: "Trending",
    deliveryMessage: "Eligible for same-day dispatch",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "prod-luma-lamp",
    name: "Luma Smart Bedside Lamp",
    brand: "CasaGlow",
    categoryId: "cat-home",
    price: 2599,
    originalPrice: 3599,
    discountPercentage: 28,
    description: "Adjustable warm lighting, app controls, and calming wake-up automation for modern bedrooms.",
    rating: 4.4,
    reviewCount: 92,
    stock: 40,
    badge: "Home Upgrade",
    deliveryMessage: "Free shipping this week",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "prod-orbit-backpack",
    name: "Orbit Travel Backpack",
    brand: "CarryOn",
    categoryId: "cat-fashion",
    price: 1999,
    originalPrice: 2799,
    discountPercentage: 29,
    description: "Water-resistant build, laptop sleeve, and quick-access organizer for college and office commuters.",
    rating: 4.1,
    reviewCount: 71,
    stock: 18,
    badge: "Campus Pick",
    deliveryMessage: "Cash on delivery available",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "prod-chefmate-pan",
    name: "ChefMate Non-Stick Pan Set",
    brand: "ChefMate",
    categoryId: "cat-home",
    price: 3499,
    originalPrice: 4599,
    discountPercentage: 24,
    description: "Three-piece induction-friendly cookware set with durable coating and cool-touch handles.",
    rating: 4.6,
    reviewCount: 213,
    stock: 12,
    badge: "Kitchen Favorite",
    deliveryMessage: "Protected delivery included",
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
  }
];

export const reviews = [
  { id: "rev-1", productId: "prod-aurora-x1", author: "Meera", rating: 5, comment: "Battery life and display quality are excellent for the price." },
  { id: "rev-2", productId: "prod-aurora-x1", author: "Rohan", rating: 4, comment: "Camera performs really well in daylight and UI feels smooth." },
  { id: "rev-3", productId: "prod-sonicbuds-pro", author: "Kavya", rating: 4, comment: "ANC is strong and the case feels premium." },
  { id: "rev-4", productId: "prod-chefmate-pan", author: "Aanya", rating: 5, comment: "Very easy to clean and cooks evenly on induction." }
];

export const coupons = [
  { code: "SAVE10", type: "percentage", value: 10, minimumOrderValue: 2000, description: "Save 10% on orders above Rs. 2,000" },
  { code: "FREESHIP", type: "shipping", value: 149, minimumOrderValue: 1500, description: "Free shipping on eligible orders" }
];

export const addressesByUser = {
  "user-alex": [
    { id: "addr-1", line1: "12 Palm Residency", line2: "HSR Layout", city: "Bengaluru", state: "Karnataka", postalCode: "560102", label: "Home" }
  ],
  "user-priya": [
    { id: "addr-2", line1: "44 Sunrise Heights", line2: "Baner", city: "Pune", state: "Maharashtra", postalCode: "411045", label: "Apartment" }
  ],
  "user-noah": [
    { id: "addr-3", line1: "9 Maple Avenue", line2: "Salt Lake", city: "Kolkata", state: "West Bengal", postalCode: "700091", label: "Work" }
  ]
};

export const wishlistByUser = {
  "user-alex": ["prod-sonicbuds-pro"],
  "user-priya": ["prod-aurora-x1", "prod-luma-lamp"],
  "user-noah": []
};

export const cartByUser = {
  "user-alex": [{ productId: "prod-aurora-x1", quantity: 1 }, { productId: "prod-chefmate-pan", quantity: 1 }],
  "user-priya": [{ productId: "prod-zenfit-watch", quantity: 1 }],
  "user-noah": []
};

export const ordersByUser = {
  "user-alex": [
    {
      id: "ord-1001",
      status: "Delivered",
      createdAt: "2026-03-12T10:00:00.000Z",
      total: 5148,
      items: [{ productId: "prod-sonicbuds-pro", quantity: 1, price: 4999 }],
      shippingFee: 149,
      couponCode: null,
      paymentStatus: "Paid"
    }
  ],
  "user-priya": [],
  "user-noah": []
};

