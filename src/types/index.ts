export interface Address {
  id: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface User {
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  passwordHash: string; // Simulated hashed password
  phone: string;
  addresses: Address[];
  profileImage: string;
  wishlistIds: string[];
  orderIds: string[];
}

export interface Product {
  productId: string;
  title: string;
  brand: string;
  category: string;
  gender: 'Women' | 'Men' | 'Unisex';
  description: string;
  price: number;
  discountPrice?: number;
  stock: number;
  images: string[];
  sizes: string[];
  colors: string[];
  material: string;
  rating: number;
  reviewCount: number;
  featured: boolean;
  newArrival: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
  size: string;
  color: string;
  title: string;
  brand: string;
  price: number;
  image: string;
}

export interface Cart {
  cartId: string;
  userId: string;
  items: CartItem[];
  quantity: number;
  subtotal: number;
}

export type OrderStatus = 'Processing' | 'Packed' | 'Shipped' | 'Out for Delivery' | 'Delivered';

export interface Order {
  orderId: string;
  userId: string;
  products: CartItem[];
  shippingAddress: Address;
  paymentMethod: string;
  status: OrderStatus;
  trackingId: string;
  orderDate: string;
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
}

export interface Review {
  reviewId: string;
  userId: string;
  userFirstName: string;
  userLastName: string;
  productId: string;
  rating: number;
  reviewText: string;
  date: string;
  images?: string[];
}

export type LogType = 'Auth' | 'Payment' | 'API' | 'Cart' | 'Order';

export interface LogEntry {
  logId: string;
  type: LogType;
  message: string;
  timestamp: string;
  details?: any;
}

export type AnalyticsEventType = 'Product View' | 'Cart Add' | 'Wishlist Add' | 'Checkout Start' | 'Purchase';

export interface AnalyticsEvent {
  eventId: string;
  type: AnalyticsEventType;
  productId?: string;
  timestamp: string;
  metadata?: any;
}
