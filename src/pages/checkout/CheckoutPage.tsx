import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Address } from '../../types';
import { Check, ArrowRight, ShieldCheck, CreditCard, Wallet, HelpCircle, ShoppingBag } from 'lucide-react';

type CheckoutStep = 'address' | 'shipping' | 'payment' | 'review' | 'success';

export const CheckoutPage: React.FC = () => {
  const { currentUser, cart, pricingBreakdown, placeOrder, activeCoupon } = useApp();
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState<CheckoutStep>('address');
  const [createdOrder, setCreatedOrder] = useState<any>(null);

  // 1. Address Form State
  const [shippingAddress, setShippingAddress] = useState<Address>(
    currentUser?.addresses[0] || {
      id: 'addr_' + Math.random().toString(36).substr(2, 9),
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: '',
    }
  );

  // 2. Shipping Method State
  const [shippingMethod, setShippingMethod] = useState<'express' | 'valet'>('express');

  // 3. Payment Method State
  const [paymentMethod, setPaymentMethod] = useState<string>('card');
  const [cardDetails, setCardDetails] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: '',
  });
  const [upiId, setUpiId] = useState('');

  if (!currentUser || !cart || (cart.items.length === 0 && activeStep !== 'success')) {
    return (
      <div className="container pt-32 pb-24 text-center min-h-[60vh] flex flex-col justify-center items-center">
        <h2 className="font-serif text-2xl text-white mb-4 uppercase">Checkout</h2>
        <p className="text-[12px] text-white/45 uppercase tracking-widest max-w-sm mb-8">
          Your shopping bag is empty or profile is offline.
        </p>
        <Link to="/products" className="btn btn-gold px-10 py-3.5 text-[12px] tracking-widest font-semibold">
          Return to Catalog
        </Link>
      </div>
    );
  }

  // Address Submit
  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (shippingAddress.street && shippingAddress.city && shippingAddress.state && shippingAddress.zipCode && shippingAddress.country) {
      setActiveStep('shipping');
    }
  };

  // Shipping Submit
  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveStep('payment');
  };

  // Payment Submit
  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod === 'card') {
      if (cardDetails.number && cardDetails.name && cardDetails.expiry && cardDetails.cvv) {
        setActiveStep('review');
      }
    } else if (paymentMethod === 'upi') {
      if (upiId.includes('@')) {
        setActiveStep('review');
      }
    } else {
      // Wallet options
      setActiveStep('review');
    }
  };

  // Final Order placement
  const handlePlaceOrder = async () => {
    try {
      const order = await placeOrder(shippingAddress, paymentMethod === 'card' ? 'Credit Card' : paymentMethod.toUpperCase());
      setCreatedOrder(order);
      setActiveStep('success');
    } catch (err) {
      console.error(err);
    }
  };

  const stepsList: { key: CheckoutStep; label: string }[] = [
    { key: 'address', label: 'Curation Address' },
    { key: 'shipping', label: 'Delivery' },
    { key: 'payment', label: 'Payment' },
    { key: 'review', label: 'Final Review' },
  ];

  return (
    <div className="container pt-32 pb-24 animate-fade">
      {/* Progress Indicator */}
      {activeStep !== 'success' && (
        <div className="max-w-3xl mx-auto mb-16">
          <div className="flex justify-between items-center text-[11px] tracking-widest uppercase text-white/40 font-semibold relative">
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/10 z-0 transform -translate-y-1/2" />
            
            {stepsList.map((step, idx) => {
              const isActive = activeStep === step.key;
              const isCompleted =
                (activeStep === 'shipping' && idx < 1) ||
                (activeStep === 'payment' && idx < 2) ||
                (activeStep === 'review' && idx < 3);

              return (
                <div
                  key={step.key}
                  className={`z-10 px-4 py-2 rounded-full flex items-center gap-2 border ${
                    isActive
                      ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0D0D0D]'
                      : isCompleted
                      ? 'border-[#D4AF37] bg-[#0D0D0D] text-[#D4AF37]'
                      : 'border-white/10 bg-[#0D0D0D] text-white/40'
                  } transition-all`}
                >
                  {isCompleted ? <Check size={12} /> : <span>{idx + 1}</span>}
                  <span className="hidden md:inline">{step.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeStep === 'success' ? (
        // Success state
        <div className="max-w-2xl mx-auto text-center py-12 px-6 bg-[#1E1E1E] rounded-[16px] border border-[#D4AF37]/30 shadow-2xl animate-fade">
          <div className="w-16 h-16 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mx-auto mb-6 text-[#D4AF37] border border-[#D4AF37]/35">
            <Check size={32} />
          </div>
          <h2 className="font-serif text-3xl text-white mb-3 uppercase tracking-wider">Transaction Confirmed</h2>
          <p className="text-[13px] text-white/60 leading-relaxed max-w-md mx-auto mb-8 font-light">
            Your request has been captured in our registry. Our design house is assembling your collection under white-glove protocols.
          </p>

          <div className="border border-white/5 bg-white/[0.01] p-6 rounded-lg text-[13px] text-left max-w-sm mx-auto mb-10 space-y-3.5">
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-white/45">Order Reference</span>
              <span className="text-white font-medium">{createdOrder?.orderId}</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-white/45">Courier Tracking ID</span>
              <span className="text-white font-medium text-[#D4AF37]">{createdOrder?.trackingId}</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-white/45">Payment Method</span>
              <span className="text-white font-medium">{createdOrder?.paymentMethod}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/45">Grand Total Charged</span>
              <span className="text-white font-bold text-base">${createdOrder?.total}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={`/orders?id=${createdOrder?.orderId}`} className="btn btn-gold px-8 py-3.5 text-[12px] tracking-widest font-semibold">
              Track Order Status
            </Link>
            <Link to="/products" className="btn btn-secondary px-8 py-3.5 text-[12px] tracking-widest font-semibold">
              Continue Curating
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left Column: Forms based on active step */}
          <div className="lg:col-span-8 bg-[#1E1E1E] p-8 rounded-[16px] border border-white/5 shadow-md">
            
            {/* Step 1: Address */}
            {activeStep === 'address' && (
              <form onSubmit={handleAddressSubmit} className="space-y-6">
                <h2 className="font-serif text-xl text-white uppercase tracking-wider border-b border-white/5 pb-3">
                  1. Dispatch Address
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-[11px] tracking-widest text-white/50 uppercase block mb-2 font-semibold">Recipient First Name</label>
                    <input type="text" value={currentUser.firstName} disabled className="form-input opacity-65 cursor-not-allowed" />
                  </div>
                  <div>
                    <label className="text-[11px] tracking-widest text-white/50 uppercase block mb-2 font-semibold">Recipient Last Name</label>
                    <input type="text" value={currentUser.lastName} disabled className="form-input opacity-65 cursor-not-allowed" />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] tracking-widest text-white/50 uppercase block mb-2 font-semibold">Street Address</label>
                  <input
                    type="text"
                    required
                    value={shippingAddress.street}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, street: e.target.value })}
                    className="form-input"
                    placeholder="30 Avenue Montaigne"
                  />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="col-span-2">
                    <label className="text-[11px] tracking-widest text-white/50 uppercase block mb-2 font-semibold">City</label>
                    <input
                      type="text"
                      required
                      value={shippingAddress.city}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                      className="form-input"
                      placeholder="Paris"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] tracking-widest text-white/50 uppercase block mb-2 font-semibold">State / Region</label>
                    <input
                      type="text"
                      required
                      value={shippingAddress.state}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, state: e.target.value })}
                      className="form-input"
                      placeholder="Île-de-France"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] tracking-widest text-white/50 uppercase block mb-2 font-semibold">Postal Zip</label>
                    <input
                      type="text"
                      required
                      value={shippingAddress.zipCode}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, zipCode: e.target.value })}
                      className="form-input"
                      placeholder="75008"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] tracking-widest text-white/50 uppercase block mb-2 font-semibold">Country</label>
                  <input
                    type="text"
                    required
                    value={shippingAddress.country}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, country: e.target.value })}
                    className="form-input"
                    placeholder="France"
                  />
                </div>

                <div className="pt-4">
                  <button type="submit" className="btn btn-gold w-full py-4 text-[13px] font-bold tracking-widest">
                    <span>Continue to Delivery</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </form>
            )}

            {/* Step 2: Shipping Method */}
            {activeStep === 'shipping' && (
              <form onSubmit={handleShippingSubmit} className="space-y-6">
                <h2 className="font-serif text-xl text-white uppercase tracking-wider border-b border-white/5 pb-3">
                  2. Select Delivery Protocol
                </h2>

                <div className="space-y-4">
                  {/* Courier Express */}
                  <label className={`flex items-start gap-4 p-5 rounded-[12px] border cursor-pointer transition-all ${
                    shippingMethod === 'express' ? 'border-[#D4AF37] bg-white/[0.02]' : 'border-white/5 bg-transparent'
                  }`}>
                    <input
                      type="radio"
                      name="shipping"
                      checked={shippingMethod === 'express'}
                      onChange={() => setShippingMethod('express')}
                      className="mt-1 accent-[#D4AF37]"
                    />
                    <div>
                      <span className="text-[13px] font-bold text-white block">Complimentary Express Global Courier</span>
                      <span className="text-[12px] text-white/50 leading-relaxed font-light mt-1 block">
                        Insured white-glove transport in padded cases. Delivered in 3-5 business days directly to your address.
                      </span>
                    </div>
                  </label>

                  {/* Private Valet */}
                  <label className={`flex items-start gap-4 p-5 rounded-[12px] border cursor-pointer transition-all ${
                    shippingMethod === 'valet' ? 'border-[#D4AF37] bg-white/[0.02]' : 'border-white/5 bg-transparent'
                  }`}>
                    <input
                      type="radio"
                      name="shipping"
                      checked={shippingMethod === 'valet'}
                      onChange={() => setShippingMethod('valet')}
                      className="mt-1 accent-[#D4AF37]"
                    />
                    <div>
                      <span className="text-[13px] font-bold text-white block">Maison Luxe Concierge Valet (Additional $150)</span>
                      <span className="text-[12px] text-white/50 leading-relaxed font-light mt-1 block">
                        Same-day courier in major metropolitan centers. Includes personal sizing adjustments and dust bag registry at delivery.
                      </span>
                    </div>
                  </label>
                </div>

                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setActiveStep('address')} className="btn btn-secondary flex-1 py-4 text-[12px]">
                    Back
                  </button>
                  <button type="submit" className="btn btn-gold flex-1 py-4 text-[13px] font-bold tracking-widest">
                    <span>Continue to Payment</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: Payment */}
            {activeStep === 'payment' && (
              <form onSubmit={handlePaymentSubmit} className="space-y-6">
                <h2 className="font-serif text-xl text-white uppercase tracking-wider border-b border-white/5 pb-3">
                  3. Secure Billing Registry
                </h2>

                <div className="flex gap-4 border-b border-white/5 pb-6">
                  {['card', 'upi', 'paypal'].map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`flex-1 py-3 border rounded-lg text-[12px] uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                        paymentMethod === method
                          ? 'border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/5'
                          : 'border-white/5 text-white/60 hover:border-white/20'
                      }`}
                    >
                      {method === 'card' ? <CreditCard size={14} /> : <Wallet size={14} />}
                      <span>{method}</span>
                    </button>
                  ))}
                </div>

                {paymentMethod === 'card' && (
                  <div className="space-y-6 animate-fade">
                    <div>
                      <label className="text-[11px] tracking-widest text-white/50 uppercase block mb-2 font-semibold">Credit/Debit Card Number</label>
                      <input
                        type="text"
                        required
                        maxLength={16}
                        value={cardDetails.number}
                        onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value.replace(/\D/g, '') })}
                        className="form-input"
                        placeholder="4111 2222 3333 4444"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] tracking-widest text-white/50 uppercase block mb-2 font-semibold">Cardholder Full Name</label>
                      <input
                        type="text"
                        required
                        value={cardDetails.name}
                        onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                        className="form-input"
                        placeholder="VICTORIA STERLING"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="text-[11px] tracking-widest text-white/50 uppercase block mb-2 font-semibold">Expiry Date</label>
                        <input
                          type="text"
                          required
                          maxLength={5}
                          value={cardDetails.expiry}
                          onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                          className="form-input"
                          placeholder="MM/YY"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] tracking-widest text-white/50 uppercase block mb-2 font-semibold">Secure CVV</label>
                        <input
                          type="password"
                          required
                          maxLength={3}
                          value={cardDetails.cvv}
                          onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value.replace(/\D/g, '') })}
                          className="form-input"
                          placeholder="***"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'upi' && (
                  <div className="space-y-6 animate-fade">
                    <div>
                      <label className="text-[11px] tracking-widest text-white/50 uppercase block mb-2 font-semibold">UPI Virtual ID</label>
                      <input
                        type="text"
                        required
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        className="form-input"
                        placeholder="client@okhdfcbank"
                      />
                    </div>
                  </div>
                )}

                {paymentMethod === 'paypal' && (
                  <div className="p-8 text-center bg-white/[0.01] border border-white/5 rounded-lg text-white/50 animate-fade">
                    <Wallet className="mx-auto text-[#D4AF37] mb-3" size={24} />
                    <p className="text-[13px]">Proceeding will redirect securely to your PayPal ledger.</p>
                  </div>
                )}

                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setActiveStep('shipping')} className="btn btn-secondary flex-1 py-4 text-[12px]">
                    Back
                  </button>
                  <button type="submit" className="btn btn-gold flex-1 py-4 text-[13px] font-bold tracking-widest">
                    <span>Continue to Review</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </form>
            )}

            {/* Step 4: Review Order */}
            {activeStep === 'review' && (
              <div className="space-y-8 animate-fade">
                <h2 className="font-serif text-xl text-white uppercase tracking-wider border-b border-white/5 pb-3">
                  4. Review Registry Details
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-[13px]">
                  {/* Address Summary */}
                  <div className="p-5 bg-white/[0.01] border border-white/5 rounded-lg">
                    <span className="text-[11px] text-white/45 uppercase tracking-widest font-semibold block mb-3">Delivery Dispatch</span>
                    <p className="font-medium text-white">{currentUser.firstName} {currentUser.lastName}</p>
                    <p className="text-white/60 mt-1 leading-relaxed">
                      {shippingAddress.street}, {shippingAddress.city}, {shippingAddress.state}, {shippingAddress.zipCode}, {shippingAddress.country}
                    </p>
                  </div>

                  {/* Payment Summary */}
                  <div className="p-5 bg-white/[0.01] border border-white/5 rounded-lg">
                    <span className="text-[11px] text-white/45 uppercase tracking-widest font-semibold block mb-3">Billing Instrument</span>
                    <p className="font-medium text-white">
                      {paymentMethod === 'card'
                        ? `Credit Card (Ending in ****)`
                        : paymentMethod === 'upi'
                        ? `UPI Virtual Address: ${upiId}`
                        : `PayPal Digital Ledger`}
                    </p>
                  </div>
                </div>

                <div className="pt-4 flex gap-4">
                  <button type="button" onClick={() => setActiveStep('payment')} className="btn btn-secondary flex-1 py-4 text-[12px]">
                    Back
                  </button>
                  <button onClick={handlePlaceOrder} className="btn btn-gold flex-1 py-4 text-[13px] font-bold tracking-widest">
                    Place Collection Order
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Mini pricing column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#1E1E1E] p-6 rounded-[16px] border border-white/5">
              <h3 className="font-serif text-base text-white uppercase tracking-wider pb-4 border-b border-white/5 mb-4">
                Curated Bag
              </h3>
              <div className="max-h-64 overflow-y-auto space-y-4 pr-2 border-b border-white/5 pb-6 mb-6">
                {cart.items.map((item) => (
                  <div key={`${item.productId}-${item.size}-${item.color}`} className="flex gap-4 text-[12px]">
                    <div className="w-12 aspect-[3/4] rounded bg-[#151515] border border-white/5 overflow-hidden flex-shrink-0">
                      <img src={item.image} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow min-w-0">
                      <h4 className="font-serif text-white truncate">{item.title}</h4>
                      <span className="text-[10px] text-white/40 block mt-0.5">
                        Qty: {item.quantity} | Size: {item.size}
                      </span>
                    </div>
                    <span className="font-semibold text-white ml-2">${item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3.5 text-[12px] text-white/60">
                <div className="flex justify-between">
                  <span>Bag Subtotal</span>
                  <span className="text-white font-semibold">${pricingBreakdown.subtotal}</span>
                </div>
                {pricingBreakdown.discount > 0 && (
                  <div className="flex justify-between text-[#D4AF37]">
                    <span>Promo Discount</span>
                    <span>-${pricingBreakdown.discount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Courier Shipping</span>
                  <span className="text-white font-semibold">
                    {pricingBreakdown.shipping === 0 ? 'Complimentary' : `$${pricingBreakdown.shipping}`}
                  </span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-4">
                  <span>Luxury Sales Tax</span>
                  <span className="text-white font-semibold">${pricingBreakdown.tax}</span>
                </div>
                <div className="flex justify-between items-center text-white pt-2 text-[14px]">
                  <span className="font-serif uppercase tracking-wider">Estimated Total</span>
                  <span className="text-base font-bold">${pricingBreakdown.total}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 text-white/40 text-[11px] border border-white/5 p-4 rounded-lg bg-white/[0.01]">
              <ShieldCheck size={20} className="text-[#D4AF37] flex-shrink-0" />
              <span>
                SSL Encrypted Registry. Maison Luxe secure checkouts guarantee compliance with elite financial protocols.
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default CheckoutPage;
