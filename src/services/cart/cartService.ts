import { db } from '../db';
import { CartItem, Product, Cart } from '../../types';

export const cartService = {
  getCart: (userId: string): Cart => {
    const cartsKey = `luxury_shop_cart_${userId}`;
    const cartData = localStorage.getItem(cartsKey);
    
    if (cartData) {
      return JSON.parse(cartData);
    }

    const newCart: Cart = {
      cartId: 'cart_' + Math.random().toString(36).substr(2, 9),
      userId,
      items: [],
      quantity: 0,
      subtotal: 0,
    };

    localStorage.setItem(cartsKey, JSON.stringify(newCart));
    return newCart;
  },

  saveCart: (userId: string, cart: Cart) => {
    const cartsKey = `luxury_shop_cart_${userId}`;
    localStorage.setItem(cartsKey, JSON.stringify(cart));
    db.addLog('Cart', `Cart saved: ${cart.items.length} unique items`, { userId, quantity: cart.quantity });
  },

  addToCart: async (userId: string, product: Product, quantity: number, size: string, color: string): Promise<Cart> => {
    // Simulate delay
    await new Promise((resolve) => setTimeout(resolve, 100));

    const cart = cartService.getCart(userId);
    const existingIndex = cart.items.findIndex(
      (item) => item.productId === product.productId && item.size === size && item.color === color
    );

    const price = product.discountPrice || product.price;

    if (existingIndex !== -1) {
      cart.items[existingIndex].quantity += quantity;
    } else {
      const newItem: CartItem = {
        productId: product.productId,
        quantity,
        size,
        color,
        title: product.title,
        brand: product.brand,
        price,
        image: product.images[0],
      };
      cart.items.push(newItem);
    }

    // Recalculate
    cart.quantity = cart.items.reduce((acc, item) => acc + item.quantity, 0);
    cart.subtotal = cart.items.reduce((acc, item) => acc + item.price * item.quantity, 0);

    cartService.saveCart(userId, cart);
    db.addLog('Cart', `Added product to cart: ${product.title}`, { userId, productId: product.productId, quantity, size, color });
    db.addAnalytics('Cart Add', product.productId, { quantity, price });

    return cart;
  },

  updateQuantity: async (userId: string, productId: string, size: string, color: string, quantity: number): Promise<Cart> => {
    const cart = cartService.getCart(userId);
    const index = cart.items.findIndex(
      (item) => item.productId === productId && item.size === size && item.color === color
    );

    if (index !== -1) {
      if (quantity <= 0) {
        cart.items.splice(index, 1);
      } else {
        cart.items[index].quantity = quantity;
      }
    }

    cart.quantity = cart.items.reduce((acc, item) => acc + item.quantity, 0);
    cart.subtotal = cart.items.reduce((acc, item) => acc + item.price * item.quantity, 0);

    cartService.saveCart(userId, cart);
    db.addLog('Cart', `Updated quantity for product ${productId} in cart`, { userId, productId, quantity });
    return cart;
  },

  removeFromCart: async (userId: string, productId: string, size: string, color: string): Promise<Cart> => {
    const cart = cartService.getCart(userId);
    cart.items = cart.items.filter(
      (item) => !(item.productId === productId && item.size === size && item.color === color)
    );

    cart.quantity = cart.items.reduce((acc, item) => acc + item.quantity, 0);
    cart.subtotal = cart.items.reduce((acc, item) => acc + item.price * item.quantity, 0);

    cartService.saveCart(userId, cart);
    db.addLog('Cart', `Removed product from cart: ${productId}`, { userId, productId });
    return cart;
  },

  clearCart: (userId: string): Cart => {
    const cart = cartService.getCart(userId);
    cart.items = [];
    cart.quantity = 0;
    cart.subtotal = 0;
    cartService.saveCart(userId, cart);
    db.addLog('Cart', `Cleared cart`, { userId });
    return cart;
  },

  // Save for Later Flow
  getSaveForLater: (userId: string): CartItem[] => {
    const key = `luxury_shop_save_for_later_${userId}`;
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  },

  saveForLater: async (userId: string, item: CartItem): Promise<Cart> => {
    // 1. Remove from cart
    const cart = await cartService.removeFromCart(userId, item.productId, item.size, item.color);
    
    // 2. Add to Save for Later
    const list = cartService.getSaveForLater(userId);
    const exists = list.some(
      (i) => i.productId === item.productId && i.size === item.size && i.color === item.color
    );

    if (!exists) {
      list.push(item);
      localStorage.setItem(`luxury_shop_save_for_later_${userId}`, JSON.stringify(list));
    }

    db.addLog('Cart', `Saved item for later: ${item.title}`, { userId, productId: item.productId });
    return cart;
  },

  moveToCart: async (userId: string, item: CartItem): Promise<Cart> => {
    // 1. Remove from Save for Later
    let list = cartService.getSaveForLater(userId);
    list = list.filter(
      (i) => !(i.productId === item.productId && i.size === item.size && i.color === item.color)
    );
    localStorage.setItem(`luxury_shop_save_for_later_${userId}`, JSON.stringify(list));

    // 2. Add back to cart
    const products = db.getProducts();
    const product = products.find((p) => p.productId === item.productId);
    
    if (product) {
      return await cartService.addToCart(userId, product, item.quantity, item.size, item.color);
    }
    return cartService.getCart(userId);
  },

  removeSaveForLater: (userId: string, productId: string, size: string, color: string): CartItem[] => {
    let list = cartService.getSaveForLater(userId);
    list = list.filter(
      (i) => !(i.productId === productId && i.size === size && i.color === color)
    );
    localStorage.setItem(`luxury_shop_save_for_later_${userId}`, JSON.stringify(list));
    return list;
  }
};
