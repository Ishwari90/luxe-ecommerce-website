import React, { createContext, useContext, useState, useEffect } from 'react';
import { db, initializeDB } from '../services/db';
import { authService } from '../services/auth/authService';
import { productService } from '../services/products/productService';
import { cartService } from '../services/cart/cartService';
import { orderService } from '../services/orders/orderService';
import { reviewService } from '../services/reviews/reviewService';
import { calculations, PricingBreakdown } from '../utils/calculations';
import { Product, User, Cart, Order, Review, LogEntry, AnalyticsEvent, Address, CartItem, OrderStatus } from '../types';

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface AppContextType {
  currentUser: User | null;
  token: string | null;
  products: Product[];
  cart: Cart | null;
  saveForLaterList: CartItem[];
  wishlist: string[]; // List of product IDs
  orders: Order[];
  logs: LogEntry[];
  analytics: AnalyticsEvent[];
  toasts: Toast[];
  loading: boolean;
  activeCoupon: string;
  pricingBreakdown: PricingBreakdown;
  
  // Auth actions
  login: (email: string, passwordHash: string) => Promise<void>;
  register: (firstName: string, lastName: string, email: string, passwordHash: string, phone: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (firstName: string, lastName: string, phone: string, addresses: Address[]) => Promise<void>;
  
  // Product actions
  refreshProducts: (filters?: any, sort?: any) => Promise<void>;
  
  // Cart actions
  addToCart: (product: Product, quantity: number, size: string, color: string) => Promise<void>;
  updateCartQuantity: (productId: string, size: string, color: string, quantity: number) => Promise<void>;
  removeFromCart: (productId: string, size: string, color: string) => Promise<void>;
  saveCartForLater: (item: CartItem) => Promise<void>;
  moveItemToCart: (item: CartItem) => Promise<void>;
  deleteSaveForLater: (productId: string, size: string, color: string) => void;
  applyCouponCode: (code: string) => void;
  
  // Wishlist actions
  toggleWishlist: (productId: string) => Promise<void>;
  
  // Order actions
  placeOrder: (shippingAddress: Address, paymentMethod: string) => Promise<Order>;
  
  // Review actions
  submitReview: (productId: string, rating: number, reviewText: string) => Promise<void>;
  
  // Toast actions
  addToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;

  // Admin actions
  adminAddProduct: (productData: Omit<Product, 'productId' | 'rating' | 'reviewCount'>) => Promise<void>;
  adminEditProduct: (productId: string, updatedFields: Partial<Product>) => Promise<void>;
  adminDeleteProduct: (productId: string) => Promise<void>;
  adminUpdateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;
  adminUpdateStock: (productId: string, stock: number) => Promise<void>;

  // Analytics helper
  trackEvent: (type: 'Product View' | 'Cart Add' | 'Wishlist Add' | 'Checkout Start' | 'Purchase', productId?: string, metadata?: any) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<Cart | null>(null);
  const [saveForLaterList, setSaveForLaterList] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsEvent[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeCoupon, setActiveCoupon] = useState<string>('');
  const [pricingBreakdown, setPricingBreakdown] = useState<PricingBreakdown>({
    subtotal: 0,
    discount: 0,
    shipping: 0,
    tax: 0,
    total: 0,
  });

  // Initialize App State
  useEffect(() => {
    const initApp = async () => {
      try {
        initializeDB();
        
        // Load products
        const prodData = await productService.getProducts();
        setProducts(prodData);

        // Load active session
        const loggedUser = authService.getCurrentUser();
        if (loggedUser) {
          setCurrentUser(loggedUser);
          setToken(`jwt_mock_token_${loggedUser.userId}`);
          setWishlist(loggedUser.wishlistIds);
          
          // Load cart
          const userCart = cartService.getCart(loggedUser.userId);
          setCart(userCart);

          // Load Save for Later
          const savedItems = cartService.getSaveForLater(loggedUser.userId);
          setSaveForLaterList(savedItems);

          // Load orders
          const userOrders = await orderService.getOrdersByUserId(loggedUser.userId);
          setOrders(userOrders);
        }

        // Load logs & analytics
        setLogs(db.getLogs());
        setAnalytics(db.getAnalytics());
      } catch (err) {
        console.error('Failed to initialize luxury shop:', err);
      } finally {
        setLoading(false);
      }
    };
    initApp();
  }, []);

  // Sync Pricing breakdown whenever cart subtotal or coupon changes
  useEffect(() => {
    if (cart) {
      const breakdown = calculations.calculatePricing(cart.subtotal, activeCoupon);
      setPricingBreakdown(breakdown);
    } else {
      setPricingBreakdown({ subtotal: 0, discount: 0, shipping: 0, tax: 0, total: 0 });
    }
  }, [cart?.subtotal, activeCoupon]);

  // Toast Helpers
  const addToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = 'toast_' + Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const syncLogsAndAnalytics = () => {
    setLogs(db.getLogs());
    setAnalytics(db.getAnalytics());
  };

  const trackEvent = (type: 'Product View' | 'Cart Add' | 'Wishlist Add' | 'Checkout Start' | 'Purchase', productId?: string, metadata?: any) => {
    db.addAnalytics(type, productId, metadata);
    syncLogsAndAnalytics();
  };

  // Auth Operations
  const login = async (email: string, passwordHash: string) => {
    setLoading(true);
    try {
      const res = await authService.login(email, passwordHash);
      setCurrentUser(res.user);
      setToken(res.token);
      setWishlist(res.user.wishlistIds);

      // Initialize user cart
      const userCart = cartService.getCart(res.user.userId);
      setCart(userCart);

      // Load Save for Later
      const savedItems = cartService.getSaveForLater(res.user.userId);
      setSaveForLaterList(savedItems);

      // Load orders
      const userOrders = await orderService.getOrdersByUserId(res.user.userId);
      setOrders(userOrders);

      addToast(`Welcome back, ${res.user.firstName}.`, 'success');
      syncLogsAndAnalytics();
    } catch (err: any) {
      addToast(err.message || 'Login failed.', 'error');
      syncLogsAndAnalytics();
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (firstName: string, lastName: string, email: string, passwordHash: string, phone: string) => {
    setLoading(true);
    try {
      const res = await authService.register(firstName, lastName, email, passwordHash, phone);
      setCurrentUser(res.user);
      setToken(res.token);
      setWishlist(res.user.wishlistIds);
      
      const userCart = cartService.getCart(res.user.userId);
      setCart(userCart);
      setSaveForLaterList([]);
      setOrders([]);
      
      addToast(`Welcome to the House of luxury, ${firstName}.`, 'success');
      syncLogsAndAnalytics();
    } catch (err: any) {
      addToast(err.message || 'Registration failed.', 'error');
      syncLogsAndAnalytics();
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await authService.logout();
      setCurrentUser(null);
      setToken(null);
      setCart(null);
      setWishlist([]);
      setOrders([]);
      setSaveForLaterList([]);
      setActiveCoupon('');
      addToast('Logged out of your profile.', 'info');
      syncLogsAndAnalytics();
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (firstName: string, lastName: string, phone: string, addresses: Address[]) => {
    if (!currentUser) return;
    try {
      const updated = await authService.updateProfile(currentUser.userId, firstName, lastName, phone, addresses);
      setCurrentUser(updated);
      addToast('Profile details updated.', 'success');
      syncLogsAndAnalytics();
    } catch (err: any) {
      addToast(err.message || 'Profile update failed.', 'error');
    }
  };

  // Product Operations
  const refreshProducts = async (filters?: any, sort?: any) => {
    try {
      const data = await productService.getProducts(filters, sort);
      setProducts(data);
    } catch (err) {
      addToast('Failed to load products.', 'error');
    }
  };

  // Cart Operations
  const addToCart = async (product: Product, quantity: number, size: string, color: string) => {
    if (!currentUser) {
      addToast('Please register or sign in to build your collection.', 'info');
      return;
    }
    try {
      const updatedCart = await cartService.addToCart(currentUser.userId, product, quantity, size, color);
      setCart(updatedCart);
      addToast(`Added ${product.title} to your bag.`, 'success');
      syncLogsAndAnalytics();
    } catch (err: any) {
      addToast(err.message || 'Could not add to bag.', 'error');
    }
  };

  const updateCartQuantity = async (productId: string, size: string, color: string, quantity: number) => {
    if (!currentUser) return;
    try {
      const updatedCart = await cartService.updateQuantity(currentUser.userId, productId, size, color, quantity);
      setCart(updatedCart);
      syncLogsAndAnalytics();
    } catch (err: any) {
      addToast(err.message || 'Failed to update quantity.', 'error');
    }
  };

  const removeFromCart = async (productId: string, size: string, color: string) => {
    if (!currentUser) return;
    try {
      const updatedCart = await cartService.removeFromCart(currentUser.userId, productId, size, color);
      setCart(updatedCart);
      addToast('Item removed from your bag.', 'info');
      syncLogsAndAnalytics();
    } catch (err: any) {
      addToast(err.message || 'Failed to remove item.', 'error');
    }
  };

  const saveCartForLater = async (item: CartItem) => {
    if (!currentUser) return;
    try {
      const updatedCart = await cartService.saveForLater(currentUser.userId, item);
      setCart(updatedCart);
      setSaveForLaterList(cartService.getSaveForLater(currentUser.userId));
      addToast('Item saved for later.', 'success');
      syncLogsAndAnalytics();
    } catch (err: any) {
      addToast(err.message || 'Save for later failed.', 'error');
    }
  };

  const moveItemToCart = async (item: CartItem) => {
    if (!currentUser) return;
    try {
      const updatedCart = await cartService.moveToCart(currentUser.userId, item);
      setCart(updatedCart);
      setSaveForLaterList(cartService.getSaveForLater(currentUser.userId));
      addToast('Moved back to your bag.', 'success');
      syncLogsAndAnalytics();
    } catch (err: any) {
      addToast(err.message || 'Could not move item.', 'error');
    }
  };

  const deleteSaveForLater = (productId: string, size: string, color: string) => {
    if (!currentUser) return;
    const newList = cartService.removeSaveForLater(currentUser.userId, productId, size, color);
    setSaveForLaterList(newList);
    addToast('Item removed from saved list.', 'info');
  };

  const applyCouponCode = (code: string) => {
    if (!cart) return;
    const discountRate = calculations.validateCoupon(code);
    if (discountRate > 0) {
      setActiveCoupon(code);
      addToast(`Promo code '${code}' applied successfully.`, 'success');
    } else {
      addToast('Invalid promotional code.', 'error');
    }
  };

  // Wishlist Operations
  const toggleWishlist = async (productId: string) => {
    if (!currentUser) {
      addToast('Please login to curate your wishlist.', 'info');
      return;
    }

    try {
      const users = db.getUsers();
      const userIndex = users.findIndex((u) => u.userId === currentUser.userId);
      if (userIndex === -1) return;

      const isInWishlist = wishlist.includes(productId);
      let newWishlist = [...wishlist];

      if (isInWishlist) {
        newWishlist = newWishlist.filter((id) => id !== productId);
        addToast('Removed from your wishlist.', 'info');
        db.addLog('Auth', `Removed product from wishlist: ${productId}`, { userId: currentUser.userId, productId });
      } else {
        newWishlist.push(productId);
        addToast('Curated into your wishlist.', 'success');
        db.addLog('Auth', `Added product to wishlist: ${productId}`, { userId: currentUser.userId, productId });
        trackEvent('Wishlist Add', productId);
      }

      users[userIndex].wishlistIds = newWishlist;
      db.saveUsers(users);
      
      currentUser.wishlistIds = newWishlist;
      db.setCurrentUser(currentUser);
      
      setWishlist(newWishlist);
      syncLogsAndAnalytics();
    } catch (err) {
      addToast('Failed to toggle wishlist.', 'error');
    }
  };

  // Order Operations
  const placeOrder = async (shippingAddress: Address, paymentMethod: string): Promise<Order> => {
    if (!currentUser || !cart) {
      throw new Error('User context missing or bag is empty.');
    }

    try {
      setLoading(true);
      const newOrder = await orderService.createOrder(
        currentUser.userId,
        cart.items,
        shippingAddress,
        paymentMethod,
        pricingBreakdown
      );

      // Reset cart locally
      const clearedCart = cartService.clearCart(currentUser.userId);
      setCart(clearedCart);
      setActiveCoupon('');

      // Refresh products (stocks have changed)
      const freshProducts = db.getProducts();
      setProducts(freshProducts);

      // Refresh orders list
      const userOrders = await orderService.getOrdersByUserId(currentUser.userId);
      setOrders(userOrders);

      addToast('Order placed successfully.', 'success');
      syncLogsAndAnalytics();
      return newOrder;
    } catch (err: any) {
      addToast(err.message || 'Order failed.', 'error');
      syncLogsAndAnalytics();
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Review Operations
  const submitReview = async (productId: string, rating: number, reviewText: string) => {
    if (!currentUser) return;
    try {
      await reviewService.addReview(
        currentUser.userId,
        currentUser.firstName,
        currentUser.lastName,
        productId,
        rating,
        reviewText
      );

      // Refresh products lists (ratings updated)
      const freshProducts = db.getProducts();
      setProducts(freshProducts);

      addToast('Your review has been shared.', 'success');
      syncLogsAndAnalytics();
    } catch (err) {
      addToast('Failed to post review.', 'error');
    }
  };

  // Admin Actions
  const adminAddProduct = async (productData: Omit<Product, 'productId' | 'rating' | 'reviewCount'>) => {
    try {
      await productService.addProduct(productData);
      const prodData = await productService.getProducts();
      setProducts(prodData);
      addToast('New product added to catalog.', 'success');
      syncLogsAndAnalytics();
    } catch (err: any) {
      addToast(err.message || 'Could not add product.', 'error');
    }
  };

  const adminEditProduct = async (productId: string, updatedFields: Partial<Product>) => {
    try {
      await productService.editProduct(productId, updatedFields);
      const prodData = await productService.getProducts();
      setProducts(prodData);
      addToast('Product successfully edited.', 'success');
      syncLogsAndAnalytics();
    } catch (err: any) {
      addToast(err.message || 'Could not edit product.', 'error');
    }
  };

  const adminDeleteProduct = async (productId: string) => {
    try {
      await productService.deleteProduct(productId);
      const prodData = await productService.getProducts();
      setProducts(prodData);
      addToast('Product removed from catalog.', 'info');
      syncLogsAndAnalytics();
    } catch (err: any) {
      addToast(err.message || 'Could not delete product.', 'error');
    }
  };

  const adminUpdateOrderStatus = async (orderId: string, status: OrderStatus) => {
    try {
      await orderService.updateOrderStatus(orderId, status);
      if (currentUser) {
        const userOrders = await orderService.getOrdersByUserId(currentUser.userId);
        setOrders(userOrders);
      }
      addToast(`Order ${orderId} updated to ${status}`, 'success');
      syncLogsAndAnalytics();
    } catch (err: any) {
      addToast(err.message || 'Failed to update order status.', 'error');
    }
  };

  const adminUpdateStock = async (productId: string, stock: number) => {
    try {
      await productService.updateStock(productId, stock);
      const prodData = await productService.getProducts();
      setProducts(prodData);
      addToast('Product stock updated.', 'success');
      syncLogsAndAnalytics();
    } catch (err: any) {
      addToast(err.message || 'Failed to update stock.', 'error');
    }
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        token,
        products,
        cart,
        saveForLaterList,
        wishlist,
        orders,
        logs,
        analytics,
        toasts,
        loading,
        activeCoupon,
        pricingBreakdown,
        login,
        register,
        logout,
        updateProfile,
        refreshProducts,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        saveCartForLater,
        moveItemToCart,
        deleteSaveForLater,
        applyCouponCode,
        toggleWishlist,
        placeOrder,
        submitReview,
        addToast,
        removeToast,
        adminAddProduct,
        adminEditProduct,
        adminDeleteProduct,
        adminUpdateOrderStatus,
        adminUpdateStock,
        trackEvent,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
