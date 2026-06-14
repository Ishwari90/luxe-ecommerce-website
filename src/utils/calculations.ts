export interface PricingBreakdown {
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
}

const COUPONS: Record<string, number> = {
  LUXURY10: 0.10, // 10% off
  WELCOME20: 0.20, // 20% off
  GOLDVIP: 0.25, // 25% off for VIP clients
};

export const calculations = {
  validateCoupon: (code: string): number => {
    const cleanCode = code.toUpperCase().trim();
    return COUPONS[cleanCode] || 0;
  },

  calculatePricing: (subtotal: number, couponCode?: string): PricingBreakdown => {
    // 1. Discount calculation
    let discount = 0;
    if (couponCode) {
      const rate = calculations.validateCoupon(couponCode);
      discount = parseFloat((subtotal * rate).toFixed(2));
    }

    const discountedSubtotal = subtotal - discount;

    // 2. Shipping calculation (Free over $2000, otherwise $50 luxury courier charge)
    const shipping = subtotal > 0 && discountedSubtotal >= 2000 ? 0 : (subtotal > 0 ? 50 : 0);

    // 3. Tax calculation (8.25% luxury sales tax applied on discounted subtotal)
    const taxRate = 0.0825;
    const tax = subtotal > 0 ? parseFloat((discountedSubtotal * taxRate).toFixed(2)) : 0;

    // 4. Grand Total
    const total = parseFloat((discountedSubtotal + shipping + tax).toFixed(2));

    return {
      subtotal,
      discount,
      shipping,
      tax,
      total,
    };
  },
};
