import { db } from '../db';
import { Order, OrderStatus, Address, CartItem } from '../../types';

export const orderService = {
  getOrdersByUserId: async (userId: string): Promise<Order[]> => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    const orders = db.getOrders();
    return orders.filter((o) => o.userId === userId).sort((a, b) => b.orderDate.localeCompare(a.orderDate));
  },

  getOrderById: async (orderId: string): Promise<Order | null> => {
    await new Promise((resolve) => setTimeout(resolve, 150));
    const orders = db.getOrders();
    return orders.find((o) => o.orderId === orderId) || null;
  },

  createOrder: async (
    userId: string,
    products: CartItem[],
    shippingAddress: Address,
    paymentMethod: string,
    pricing: { subtotal: number; tax: number; shipping: number; discount: number; total: number }
  ): Promise<Order> => {
    await new Promise((resolve) => setTimeout(resolve, 600)); // Simulate payment/gateway delay

    const productsDb = db.getProducts();

    // 1. Validate Inventory Stock
    for (const item of products) {
      const p = productsDb.find((product) => product.productId === item.productId);
      if (!p) {
        throw new Error(`Product ${item.title} not found.`);
      }
      if (p.stock < item.quantity) {
        throw new Error(`Insufficient stock for ${item.title}. Only ${p.stock} remaining.`);
      }
    }

    // 2. Decrement Stocks
    for (const item of products) {
      const p = productsDb.find((product) => product.productId === item.productId);
      if (p) {
        p.stock -= item.quantity;
      }
    }
    db.saveProducts(productsDb);

    // 3. Construct Order
    const trackingId = 'TRK' + Math.floor(10000000 + Math.random() * 90000000);
    const newOrder: Order = {
      orderId: 'ord_' + Math.random().toString(36).substr(2, 9),
      userId,
      products,
      shippingAddress,
      paymentMethod,
      status: 'Processing',
      trackingId,
      orderDate: new Date().toISOString(),
      ...pricing,
    };

    // 4. Save to Database
    const orders = db.getOrders();
    orders.push(newOrder);
    db.saveOrders(orders);

    // 5. Update user orders list
    const users = db.getUsers();
    const userIndex = users.findIndex((u) => u.userId === userId);
    if (userIndex !== -1) {
      users[userIndex].orderIds.push(newOrder.orderId);
      db.saveUsers(users);
      
      const currentUser = db.getCurrentUser();
      if (currentUser && currentUser.userId === userId) {
        currentUser.orderIds.push(newOrder.orderId);
        db.setCurrentUser(currentUser);
      }
    }

    db.addLog('Payment', `Payment captured via ${paymentMethod} for order ${newOrder.orderId}`, { total: pricing.total });
    db.addLog('Order', `Order created successfully: ${newOrder.orderId}`, { userId, trackingId });
    db.addAnalytics('Purchase', undefined, { orderId: newOrder.orderId, value: pricing.total });

    return newOrder;
  },

  // Admin adjustments
  getAllOrders: async (): Promise<Order[]> => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    return db.getOrders().sort((a, b) => b.orderDate.localeCompare(a.orderDate));
  },

  updateOrderStatus: async (orderId: string, status: OrderStatus): Promise<Order> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const orders = db.getOrders();
    const orderIndex = orders.findIndex((o) => o.orderId === orderId);

    if (orderIndex === -1) {
      throw new Error('Order not found.');
    }

    orders[orderIndex].status = status;
    db.saveOrders(orders);

    db.addLog('Order', `Order status updated: ${orderId} is now ${status}`, { orderId, status });
    return orders[orderIndex];
  },
};
