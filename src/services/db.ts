import { Product, User, Cart, Order, Review, LogEntry, AnalyticsEvent } from '../types';

// Constants for LocalStorage keys
const KEYS = {
  PRODUCTS: 'luxury_shop_products',
  USERS: 'luxury_shop_users',
  CURRENT_USER: 'luxury_shop_current_user',
  CART: 'luxury_shop_cart',
  ORDERS: 'luxury_shop_orders',
  REVIEWS: 'luxury_shop_reviews',
  LOGS: 'luxury_shop_logs',
  ANALYTICS: 'luxury_shop_analytics',
};

// Initial Seed Products
const INITIAL_PRODUCTS: Product[] = [
  {
    productId: 'prod_trench_coat_1',
    title: 'Silk-Blend Double-Breasted Trench Coat',
    brand: 'MAISON NOIR',
    category: 'Haute Couture',
    gender: 'Women',
    description: 'A modern reimagining of the classic trench coat, tailored in Italy from a luxurious silk-cotton blend. Features double-breasted closure, structured shoulders, a storm flap, and a detachable belt for a defined waist silhouette. Partially lined with premium cupro.',
    price: 3450,
    discountPrice: 2950,
    stock: 5,
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1544441893-675973e31985?w=1000&auto=format&fit=crop&q=80'
    ],
    sizes: ['FR 34', 'FR 36', 'FR 38', 'FR 40', 'FR 42'],
    colors: ['Desert Beige', 'Midnight Black'],
    material: '65% Silk, 35% Organic Cotton',
    rating: 4.8,
    reviewCount: 12,
    featured: true,
    newArrival: true
  },
  {
    productId: 'prod_gown_1',
    title: 'Plunging V-Neck Silk Velvet Gown',
    brand: 'L\'ÉTOILE',
    category: 'Haute Couture',
    gender: 'Women',
    description: 'Exude timeless elegance in this dramatic evening gown, crafted from plush silk velvet that catches the light beautifully. The floor-sweeping design is cut with a deep plunging V-neckline, an open cowl back, and an elegant side thigh slit. Finished with a subtle train.',
    price: 4800,
    stock: 3,
    images: [
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1000&auto=format&fit=crop&q=80'
    ],
    sizes: ['FR 36', 'FR 38', 'FR 40', 'FR 42'],
    colors: ['Royal Noir', 'Burgundy Gold'],
    material: '100% Silk Velvet (Silk/Rayon blend)',
    rating: 5.0,
    reviewCount: 8,
    featured: true,
    newArrival: false
  },
  {
    productId: 'prod_watch_1',
    title: 'Heritage Chronograph 40mm Gold Edition',
    brand: 'VALOIS',
    category: 'Timepieces',
    gender: 'Unisex',
    description: 'An exceptional instrument combining haute horlogerie and sleek contemporary lines. Features a 40mm case in 18k yellow gold, an ivory hand-painted lacquer dial, and three black sub-dials. Powered by our proprietary automatic caliber movement with a 72-hour power reserve. Completed with a hand-stitched alligator strap.',
    price: 18500,
    stock: 2,
    images: [
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=1000&auto=format&fit=crop&q=80'
    ],
    sizes: ['One Size'],
    colors: ['18k Gold/Alligator Black', 'Rose Gold/Alligator Brown'],
    material: '18k Yellow Gold, Sapphire Crystal, Alligator Leather',
    rating: 4.9,
    reviewCount: 6,
    featured: true,
    newArrival: true
  },
  {
    productId: 'prod_bag_1',
    title: 'Saffiano Calfskin Arch Shoulder Bag',
    brand: 'MAISON NOIR',
    category: 'Leather Goods',
    gender: 'Women',
    description: 'A sculptural addition to your accessory collection. Handcrafted in Florence from durable saffiano calfskin leather, the bag features clean, arched architectural lines and a gold-toned logo plaque. The suede-lined interior features card slots and a zipped pocket. Comes with an adjustable shoulder strap.',
    price: 2600,
    discountPrice: 2200,
    stock: 8,
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1598532187856-32724af88c7f?w=1000&auto=format&fit=crop&q=80'
    ],
    sizes: ['Standard'],
    colors: ['Onyx Black', 'Cream Ivory', 'Emerald Green'],
    material: '100% Saffiano Calfskin, Suede Lining',
    rating: 4.7,
    reviewCount: 22,
    featured: false,
    newArrival: true
  },
  {
    productId: 'prod_jewelry_1',
    title: '18k Gold Cascade Diamond Choker',
    brand: 'AURÉLIA',
    category: 'Fine Jewelry',
    gender: 'Women',
    description: 'An absolute masterpiece of fine jewelry, designed to drape elegantly along the collarbone. Handcrafted in 18k yellow gold, it features custom-cut pear and round brilliant-cut diamonds totaling 4.2 carats. Finished with a hidden pressure-clasp safety lock.',
    price: 12400,
    stock: 1,
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1000&auto=format&fit=crop&q=80'
    ],
    sizes: ['38 cm', '40 cm'],
    colors: ['18k Yellow Gold', 'Platinum Silver'],
    material: '18k Yellow Gold, F-G VS Diamonds (4.2 tcw)',
    rating: 5.0,
    reviewCount: 4,
    featured: true,
    newArrival: false
  },
  {
    productId: 'prod_loafers_1',
    title: 'Monogram Croc-Effect Leather Loafers',
    brand: 'VALOIS',
    category: 'Footwear',
    gender: 'Men',
    description: 'Impeccable style down to the finest detail. Crafted in Italy from premium croc-effect calfskin leather, these loafers showcase a gold-finished micro-monogram horsebit. Complete with memory-foam leather insoles and a Goodyear-welted stacked leather sole for ultimate longevity and support.',
    price: 1100,
    stock: 10,
    images: [
      'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=1000&auto=format&fit=crop&q=80'
    ],
    sizes: ['EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'],
    colors: ['Mocha Brown', 'Imperial Black'],
    material: 'Croc-Effect Calf Leather, Leather Lining',
    rating: 4.6,
    reviewCount: 15,
    featured: false,
    newArrival: true
  },
  {
    productId: 'prod_knit_1',
    title: 'Oversized Ribbed Cashmere Sweater',
    brand: 'L\'ÉTOILE',
    category: 'Haute Couture',
    gender: 'Unisex',
    description: 'An everyday luxury staple, knitted from exceptionally soft 8-ply Mongolian cashmere. It features a relaxed, slightly oversized shape with a classic crew neckline, drop shoulders, and chunky ribbed trims. Perfect for effortless elegance in cooler climates.',
    price: 1550,
    discountPrice: 1395,
    stock: 12,
    images: [
      'https://images.unsplash.com/photo-1574164904299-3a102b110380?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=1000&auto=format&fit=crop&q=80'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Oatmeal Melange', 'Snow White', 'Slate Charcoal'],
    material: '100% Organic Cashmere (8-ply)',
    rating: 4.8,
    reviewCount: 30,
    featured: false,
    newArrival: false
  },
  {
    productId: 'prod_suit_1',
    title: 'Sartorial Virgin Wool Slim-Fit Suit',
    brand: 'MAISON NOIR',
    category: 'Haute Couture',
    gender: 'Men',
    description: 'Exquisitely tailored in Italy, this two-piece suit is cut from ultra-fine virgin wool flannel. The single-breasted blazer is fully canvassed for a perfect fit, featuring notched lapels, flap pockets, and a silk-blend lining. The trousers are flat-front with adjustable side tabs.',
    price: 4200,
    stock: 4,
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1000&auto=format&fit=crop&q=80'
    ],
    sizes: ['IT 46', 'IT 48', 'IT 50', 'IT 52', 'IT 54'],
    colors: ['Charcoal Gray', 'Navy Blue'],
    material: '100% Virgin Wool, 50% Silk 50% Cupro lining',
    rating: 4.9,
    reviewCount: 10,
    featured: true,
    newArrival: false
  }
];

// Initial Seed Reviews
const INITIAL_REVIEWS: Review[] = [
  {
    reviewId: 'rev_1',
    userId: 'user_dummy_1',
    userFirstName: 'Alexandra',
    userLastName: 'Vanderbilt',
    productId: 'prod_trench_coat_1',
    rating: 5,
    reviewText: 'The quality of the silk-blend is simply unmatched. It hangs beautifully and offers an elegant sheen. Standard sizing fits perfectly.',
    date: '2026-05-15T10:30:00Z'
  },
  {
    reviewId: 'rev_2',
    userId: 'user_dummy_2',
    userFirstName: 'Jean-Pierre',
    userLastName: 'Laurent',
    productId: 'prod_watch_1',
    rating: 5,
    reviewText: 'An absolute masterpiece. The sweep of the second hand is liquid, and the 18k gold has a warm, rich tone. It is worth every single penny.',
    date: '2026-06-01T14:20:00Z'
  },
  {
    reviewId: 'rev_3',
    userId: 'user_dummy_1',
    userFirstName: 'Alexandra',
    userLastName: 'Vanderbilt',
    productId: 'prod_gown_1',
    rating: 5,
    reviewText: 'Wore this to a charity gala and received endless compliments. The silk velvet feels incredibly rich and heavy, creating the most graceful silhouette.',
    date: '2026-05-20T19:45:00Z'
  }
];

// Initial Default Users
const INITIAL_USERS: User[] = [
  {
    userId: 'usr_admin',
    firstName: 'Luxury',
    lastName: 'Admin',
    email: 'admin@luxury.com',
    passwordHash: 'admin123', // Simplified plain text for mock purposes
    phone: '+1 (555) 019-2834',
    addresses: [
      {
        id: 'addr_1',
        street: '730 Fifth Avenue',
        city: 'New York',
        state: 'NY',
        zipCode: '10019',
        country: 'United States'
      }
    ],
    profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&auto=format&fit=crop&q=80',
    wishlistIds: ['prod_watch_1'],
    orderIds: []
  },
  {
    userId: 'usr_client',
    firstName: 'Victoria',
    lastName: 'Sterling',
    email: 'client@luxury.com',
    passwordHash: 'client123',
    phone: '+1 (555) 048-2839',
    addresses: [
      {
        id: 'addr_2',
        street: 'Avenue Montaigne 30',
        city: 'Paris',
        state: 'Île-de-France',
        zipCode: '75008',
        country: 'France'
      }
    ],
    profileImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    wishlistIds: ['prod_trench_coat_1', 'prod_jewelry_1'],
    orderIds: []
  }
];

// Helper to initialize local storage
export const initializeDB = () => {
  if (!localStorage.getItem(KEYS.PRODUCTS)) {
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
  }
  if (!localStorage.getItem(KEYS.USERS)) {
    localStorage.setItem(KEYS.USERS, JSON.stringify(INITIAL_USERS));
  }
  if (!localStorage.getItem(KEYS.REVIEWS)) {
    localStorage.setItem(KEYS.REVIEWS, JSON.stringify(INITIAL_REVIEWS));
  }
  if (!localStorage.getItem(KEYS.ORDERS)) {
    localStorage.setItem(KEYS.ORDERS, JSON.stringify([]));
  }
  if (!localStorage.getItem(KEYS.LOGS)) {
    localStorage.setItem(KEYS.LOGS, JSON.stringify([]));
  }
  if (!localStorage.getItem(KEYS.ANALYTICS)) {
    localStorage.setItem(KEYS.ANALYTICS, JSON.stringify([]));
  }
};

// Generic DB access functions
export const db = {
  getProducts: (): Product[] => {
    initializeDB();
    return JSON.parse(localStorage.getItem(KEYS.PRODUCTS) || '[]');
  },
  saveProducts: (products: Product[]) => {
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(products));
  },
  getUsers: (): User[] => {
    initializeDB();
    return JSON.parse(localStorage.getItem(KEYS.USERS) || '[]');
  },
  saveUsers: (users: User[]) => {
    localStorage.setItem(KEYS.USERS, JSON.stringify(users));
  },
  getCurrentUser: (): User | null => {
    const data = localStorage.getItem(KEYS.CURRENT_USER);
    return data ? JSON.parse(data) : null;
  },
  setCurrentUser: (user: User | null) => {
    if (user) {
      localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(KEYS.CURRENT_USER);
    }
  },
  getOrders: (): Order[] => {
    initializeDB();
    return JSON.parse(localStorage.getItem(KEYS.ORDERS) || '[]');
  },
  saveOrders: (orders: Order[]) => {
    localStorage.setItem(KEYS.ORDERS, JSON.stringify(orders));
  },
  getReviews: (): Review[] => {
    initializeDB();
    return JSON.parse(localStorage.getItem(KEYS.REVIEWS) || '[]');
  },
  saveReviews: (reviews: Review[]) => {
    localStorage.setItem(KEYS.REVIEWS, JSON.stringify(reviews));
  },
  getLogs: (): LogEntry[] => {
    initializeDB();
    return JSON.parse(localStorage.getItem(KEYS.LOGS) || '[]');
  },
  addLog: (type: 'Auth' | 'Payment' | 'API' | 'Cart' | 'Order', message: string, details?: any) => {
    initializeDB();
    const logs: LogEntry[] = JSON.parse(localStorage.getItem(KEYS.LOGS) || '[]');
    const newLog: LogEntry = {
      logId: 'log_' + Math.random().toString(36).substr(2, 9),
      type,
      message,
      timestamp: new Date().toISOString(),
      details
    };
    logs.unshift(newLog); // Put latest logs first
    localStorage.setItem(KEYS.LOGS, JSON.stringify(logs.slice(0, 100))); // Keep last 100 logs
  },
  getAnalytics: (): AnalyticsEvent[] => {
    initializeDB();
    return JSON.parse(localStorage.getItem(KEYS.ANALYTICS) || '[]');
  },
  addAnalytics: (type: 'Product View' | 'Cart Add' | 'Wishlist Add' | 'Checkout Start' | 'Purchase', productId?: string, metadata?: any) => {
    initializeDB();
    const analytics: AnalyticsEvent[] = JSON.parse(localStorage.getItem(KEYS.ANALYTICS) || '[]');
    const newEvent: AnalyticsEvent = {
      eventId: 'evt_' + Math.random().toString(36).substr(2, 9),
      type,
      productId,
      timestamp: new Date().toISOString(),
      metadata
    };
    analytics.push(newEvent);
    localStorage.setItem(KEYS.ANALYTICS, JSON.stringify(analytics));
  }
};
