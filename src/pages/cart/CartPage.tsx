import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Trash2, Heart, ArrowRight, Tag, Info, Calendar } from 'lucide-react';
import { calculations } from '../../utils/calculations';

export const CartPage: React.FC = () => {
  const {
    currentUser,
    cart,
    saveForLaterList,
    updateCartQuantity,
    removeFromCart,
    saveCartForLater,
    moveItemToCart,
    deleteSaveForLater,
    applyCouponCode,
    activeCoupon,
    pricingBreakdown,
    products
  } = useApp();

  const [couponInput, setCouponInput] = useState('');
  const navigate = useNavigate();

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponInput.trim()) {
      applyCouponCode(couponInput.trim());
      setCouponInput('');
    }
  };

  const getDeliveryDateRange = () => {
    const today = new Date();
    const minDelivery = new Date(today);
    minDelivery.setDate(today.getDate() + 3);
    const maxDelivery = new Date(today);
    maxDelivery.setDate(today.getDate() + 5);

    const formatOptions: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
    return `${minDelivery.toLocaleDateString(undefined, formatOptions)} - ${maxDelivery.toLocaleDateString(undefined, formatOptions)}`;
  };

  if (!currentUser) {
    return (
      <div className="container pt-32 pb-24 text-center min-h-[60vh] flex flex-col justify-center items-center animate-fade">
        <h2 className="font-serif text-2xl text-white mb-4 uppercase">My Shopping Bag</h2>
        <p className="text-[12px] text-white/45 uppercase tracking-widest max-w-sm mb-8">
          Please register or sign in to build and view your luxury collections.
        </p>
        <Link to="/profile" className="btn btn-gold px-10 py-3.5 text-[12px] tracking-widest font-semibold">
          Access My Profile
        </Link>
      </div>
    );
  }

  const hasItems = cart && cart.items.length > 0;

  return (
    <div className="container pt-32 pb-24 animate-fade">
      <div className="text-center mb-12">
        <h1 className="font-serif text-4xl uppercase tracking-wider text-white">Shopping Bag</h1>
        <p className="text-[11px] tracking-[0.2em] text-white/50 uppercase font-light mt-2">
          {cart?.items.length || 0} unique designer items selected
        </p>
      </div>

      {hasItems ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left Column: Cart Items list */}
          <div className="lg:col-span-8 space-y-8">
            <div className="border-t border-white/5">
              {cart.items.map((item) => (
                <div
                  key={`${item.productId}-${item.size}-${item.color}`}
                  className="flex flex-col sm:flex-row gap-6 py-8 border-b border-white/5"
                >
                  {/* Item Image */}
                  <div className="w-full sm:w-28 aspect-[3/4] rounded-lg overflow-hidden bg-[#151515] border border-white/5 flex-shrink-0">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  </div>

                  {/* Item details */}
                  <div className="flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[11px] tracking-wider text-[#D4AF37] uppercase font-semibold">
                            {item.brand}
                          </span>
                          <h3 className="font-serif text-[15px] text-white mt-0.5 hover:text-[#D4AF37]">
                            <Link to={`/product/${item.productId}`}>{item.title}</Link>
                          </h3>
                        </div>
                        <span className="text-sm font-semibold text-white ml-4">${item.price}</span>
                      </div>

                      {/* Variant details */}
                      <div className="flex gap-4 mt-2 text-[12px] text-white/50">
                        <span>Size: <strong className="text-white">{item.size}</strong></span>
                        <span>Color: <strong className="text-white">{item.color}</strong></span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center mt-6">
                      {/* Quantity Selector */}
                      <div className="flex items-center border border-white/10 rounded-md overflow-hidden bg-white/[0.01]">
                        <button
                          onClick={() => updateCartQuantity(item.productId, item.size, item.color, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center text-white/60 hover:text-white"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-[12px] text-white">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.productId, item.size, item.color, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center text-white/60 hover:text-white"
                        >
                          +
                        </button>
                      </div>

                      {/* Item actions */}
                      <div className="flex items-center gap-4 text-[12px] text-white/50">
                        <button
                          onClick={() => saveCartForLater(item)}
                          className="hover:text-[#D4AF37] flex items-center gap-1.5 transition-colors"
                        >
                          <Heart size={14} />
                          <span>Save for Later</span>
                        </button>
                        <button
                          onClick={() => removeFromCart(item.productId, item.size, item.color)}
                          className="hover:text-red-400 flex items-center gap-1.5 transition-colors"
                        >
                          <Trash2 size={14} />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Save For Later Section */}
            {saveForLaterList.length > 0 && (
              <div className="pt-12">
                <h3 className="font-serif text-xl text-white mb-6 uppercase tracking-wider">Saved for Later</h3>
                <div className="border-t border-white/5 space-y-6">
                  {saveForLaterList.map((item) => (
                    <div
                      key={`${item.productId}-${item.size}-${item.color}`}
                      className="flex gap-6 py-6 border-b border-white/5 text-[13px]"
                    >
                      <div className="w-16 aspect-[3/4] rounded overflow-hidden bg-[#151515] border border-white/5 flex-shrink-0">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-grow flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[10px] tracking-wider text-white/40 uppercase font-semibold">{item.brand}</span>
                            <h4 className="font-serif text-[14px] text-white hover:text-[#D4AF37] mt-0.5">
                              <Link to={`/product/${item.productId}`}>{item.title}</Link>
                            </h4>
                          </div>
                          <span className="text-sm font-semibold text-white">${item.price}</span>
                        </div>
                        <div className="flex justify-between items-center mt-3">
                          <button
                            onClick={() => moveItemToCart(item)}
                            className="btn btn-gold py-1.5 px-4 text-[10px] tracking-widest font-semibold"
                          >
                            Move to Bag
                          </button>
                          <button
                            onClick={() => deleteSaveForLater(item.productId, item.size, item.color)}
                            className="text-[11px] text-red-400 hover:underline flex items-center gap-1"
                          >
                            <Trash2 size={12} />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Checkout Pricing Summary */}
          <div className="lg:col-span-4">
            <div className="bg-[#1E1E1E] rounded-[16px] border border-white/5 p-8 space-y-6">
              <h3 className="font-serif text-lg text-white uppercase tracking-wider pb-4 border-b border-white/5">
                Order Summary
              </h3>

              {/* Delivery info */}
              <div className="flex items-start gap-3 text-white/60 text-[12px] bg-white/[0.01] border border-white/5 p-4 rounded-lg">
                <Calendar size={18} className="text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-medium block">Estimated Delivery</span>
                  <span className="text-white/40 uppercase tracking-widest">{getDeliveryDateRange()}</span>
                </div>
              </div>

              {/* Pricing breakdown list */}
              <div className="space-y-4 text-[13px] border-b border-white/5 pb-6">
                <div className="flex justify-between">
                  <span className="text-white/60">Bag Subtotal</span>
                  <span className="text-white font-semibold">${pricingBreakdown.subtotal}</span>
                </div>

                {pricingBreakdown.discount > 0 && (
                  <div className="flex justify-between text-[#D4AF37]">
                    <span>Discount ({activeCoupon})</span>
                    <span>-${pricingBreakdown.discount}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className="text-white/60">Courier Shipping</span>
                  <span className="text-white font-semibold">
                    {pricingBreakdown.shipping === 0 ? 'Complimentary' : `$${pricingBreakdown.shipping}`}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-white/60">Luxury Sales Tax (8.25%)</span>
                  <span className="text-white font-semibold">${pricingBreakdown.tax}</span>
                </div>
              </div>

              {/* Total price */}
              <div className="flex justify-between items-center text-white pb-6">
                <span className="font-serif text-base uppercase tracking-wider">Estimated Total</span>
                <span className="text-xl font-bold">${pricingBreakdown.total}</span>
              </div>

              {/* Coupon entry */}
              <form onSubmit={handleApplyCoupon} className="relative flex items-center border border-white/10 rounded-lg overflow-hidden bg-white/[0.01]">
                <Tag size={14} className="text-white/40 ml-3.5 flex-shrink-0" />
                <input
                  type="text"
                  placeholder="PROMO CODE (e.g. LUXURY10)"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="w-full bg-transparent border-none text-[12px] text-white placeholder-white/20 tracking-wider outline-none p-3.5 pl-2.5"
                />
                <button type="submit" className="text-[11px] font-bold text-[#D4AF37] hover:text-white px-4">
                  APPLY
                </button>
              </form>

              {/* Proceed */}
              <button
                onClick={() => navigate('/checkout')}
                className="w-full btn btn-gold py-4 flex items-center justify-center gap-2.5 text-[13px] font-bold tracking-widest"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={16} />
              </button>

              <div className="text-center pt-2">
                <span className="text-[10px] text-white/30 uppercase tracking-widest block">
                  Complimentary Premium Shipping on orders over $2,000.
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        // Empty State
        <div className="flex flex-col items-center justify-center text-center py-24 px-6 animate-fade">
          <span className="font-serif text-2xl text-white/50 mb-3 uppercase tracking-wide">
            Your cart awaits something exceptional.
          </span>
          <p className="text-[11px] text-white/35 uppercase tracking-widest max-w-sm mb-8">
            Curate pieces from our haute couture, timepiece, or leather categories.
          </p>
          <Link to="/products" className="btn btn-gold px-8 py-3.5 text-[12px] tracking-widest">
            Explore Collection
          </Link>
        </div>
      )}
    </div>
  );
};
export default CartPage;
