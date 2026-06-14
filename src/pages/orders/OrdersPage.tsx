import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Order, OrderStatus } from '../../types';
import { Truck, CheckCircle2, Package, MapPin, ClipboardList, ChevronRight, HelpCircle } from 'lucide-react';

export const OrdersPage: React.FC = () => {
  const { currentUser, orders } = useApp();
  const [searchParams] = useSearchParams();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    // If orderId is passed in search query, auto-select it
    const orderId = searchParams.get('id');
    if (orderId && orders.length > 0) {
      const order = orders.find((o) => o.orderId === orderId);
      if (order) setSelectedOrder(order);
    } else if (orders.length > 0 && !selectedOrder) {
      // Auto-select latest order
      setSelectedOrder(orders[0]);
    }
  }, [searchParams, orders]);

  if (!currentUser) {
    return (
      <div className="container pt-32 pb-24 text-center min-h-[60vh] flex flex-col justify-center items-center">
        <h2 className="font-serif text-2xl text-white mb-4 uppercase">My Orders</h2>
        <p className="text-[12px] text-white/45 uppercase tracking-widest max-w-sm mb-8">
          Please register or sign in to view your custom purchase history.
        </p>
        <Link to="/profile" className="btn btn-gold px-10 py-3.5 text-[12px] tracking-widest font-semibold">
          Access My Profile
        </Link>
      </div>
    );
  }

  const milestones: { status: OrderStatus; label: string; desc: string }[] = [
    { status: 'Processing', label: 'Order Confirmed', desc: 'Registry has authenticated details and payment.' },
    { status: 'Packed', label: 'Assembled in Atelier', desc: 'Garments wrapped inside custom dust covers.' },
    { status: 'Shipped', label: 'Handed to Courier', desc: 'Dispatched via premium global express courier.' },
    { status: 'Out for Delivery', label: 'Out for Courier Delivery', desc: 'Local valet dispatch is in route.' },
    { status: 'Delivered', label: 'Delivered', desc: 'Curation successfully reached recipient.' },
  ];

  const getStatusStepIndex = (status: OrderStatus) => {
    switch (status) {
      case 'Processing': return 0;
      case 'Packed': return 1;
      case 'Shipped': return 2;
      case 'Out for Delivery': return 3;
      case 'Delivered': return 4;
      default: return 0;
    }
  };

  const currentStepIdx = selectedOrder ? getStatusStepIndex(selectedOrder.status) : 0;

  return (
    <div className="container pt-32 pb-24 animate-fade">
      <div className="text-center mb-12">
        <h1 className="font-serif text-4xl uppercase tracking-wider text-white">Track Orders</h1>
        <p className="text-[11px] tracking-[0.2em] text-white/50 uppercase font-light mt-2">
          Your personal design house dispatch registry
        </p>
      </div>

      {orders.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left Column: Orders History List */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-serif text-lg text-white uppercase tracking-wider border-b border-white/5 pb-3 mb-6">
              Purchase History ({orders.length})
            </h3>
            
            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
              {orders.map((order) => (
                <button
                  key={order.orderId}
                  onClick={() => setSelectedOrder(order)}
                  className={`w-full text-left p-5 rounded-[12px] border transition-all flex justify-between items-center ${
                    selectedOrder?.orderId === order.orderId
                      ? 'border-[#D4AF37] bg-white/[0.02]'
                      : 'border-white/5 bg-[#1E1E1E] hover:border-white/10'
                  }`}
                >
                  <div className="min-w-0">
                    <span className="text-[11px] text-white/40 block mb-1">
                      {new Date(order.orderDate).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                    </span>
                    <span className="font-serif text-[14px] text-white block truncate">
                      Ref: {order.orderId}
                    </span>
                    <span className="text-[11px] tracking-wide mt-1.5 inline-block px-2.5 py-0.5 rounded-full uppercase bg-white/5 text-[#D4AF37] border border-[#D4AF37]/25 font-bold">
                      {order.status}
                    </span>
                  </div>
                  <div className="text-right flex-shrink-0 ml-4">
                    <span className="text-sm font-semibold text-white block">${order.total}</span>
                    <span className="text-[10px] text-white/40 block mt-1">
                      {order.products.reduce((acc, p) => acc + p.quantity, 0)} items
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Tracking Milestones Timeline */}
          {selectedOrder && (
            <div className="lg:col-span-7 bg-[#1E1E1E] p-8 rounded-[16px] border border-white/5 shadow-md space-y-8">
              {/* Order Info Bar */}
              <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-white/5 pb-6 gap-4">
                <div>
                  <span className="text-[10px] text-white/40 uppercase tracking-widest">Selected Curation Registry</span>
                  <h3 className="font-serif text-lg text-white mt-1">Ref: {selectedOrder.orderId}</h3>
                </div>
                <div>
                  <span className="text-[10px] text-white/40 uppercase tracking-widest block text-left sm:text-right">DHL Express Tracking</span>
                  <span className="text-[13px] font-medium text-[#D4AF37] block mt-1">{selectedOrder.trackingId}</span>
                </div>
              </div>

              {/* Milestones Vertical Tracker */}
              <div className="space-y-6">
                <h4 className="text-[11px] tracking-widest text-[#D4AF37] uppercase font-bold">Courier Timeline status</h4>
                
                <div className="relative pl-8 space-y-8">
                  {/* Vertical bar */}
                  <div className="absolute left-[13px] top-2 bottom-2 w-[2px] bg-white/5" />
                  
                  {milestones.map((m, idx) => {
                    const isCompleted = idx <= currentStepIdx;
                    const isCurrent = idx === currentStepIdx;

                    return (
                      <div key={m.status} className="relative text-[13px] animate-fade">
                        {/* Bullet circle */}
                        <div className={`absolute -left-[30px] top-0.5 w-7 h-7 rounded-full border flex items-center justify-center transition-all ${
                          isCompleted
                            ? 'bg-[#D4AF37] border-[#D4AF37] text-[#0D0D0D]'
                            : 'bg-[#1E1E1E] border-white/10 text-white/30'
                        }`}>
                          {isCompleted ? <CheckCircle2 size={14} className="fill-[#0D0D0D] text-[#D4AF37]" /> : <Package size={12} />}
                        </div>

                        <div>
                          <span className={`font-semibold block ${isCurrent ? 'text-[#D4AF37]' : isCompleted ? 'text-white' : 'text-white/40'}`}>
                            {m.label}
                          </span>
                          <span className="text-[12px] text-white/50 leading-relaxed font-light mt-1 block">
                            {m.desc}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Package contents summary list */}
              <div className="border-t border-white/5 pt-8">
                <h4 className="text-[11px] tracking-widest text-white/50 uppercase font-bold mb-4">Registry Items Package</h4>
                <div className="space-y-4">
                  {selectedOrder.products.map((item) => (
                    <div key={`${item.productId}-${item.size}-${item.color}`} className="flex gap-4 items-center justify-between text-[13px]">
                      <div className="flex gap-4 items-center min-w-0">
                        <div className="w-10 aspect-[3/4] bg-[#151515] border border-white/5 rounded overflow-hidden flex-shrink-0">
                          <img src={item.image} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div className="min-w-0">
                          <span className="font-serif text-white block truncate">{item.title}</span>
                          <span className="text-[11px] text-white/40 block mt-0.5">
                            Size: {item.size} | Color: {item.color} | Qty: {item.quantity}
                          </span>
                        </div>
                      </div>
                      <span className="font-semibold text-white ml-4">${item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        // Empty registry state
        <div className="flex flex-col items-center justify-center text-center py-24 px-6 animate-fade">
          <ClipboardList size={40} className="text-white/20 mb-4" />
          <span className="font-serif text-2xl text-white/50 mb-3 uppercase tracking-wide">
            Registry holds no records.
          </span>
          <p className="text-[11px] text-white/35 uppercase tracking-widest max-w-sm mb-8">
            You have not initialized any transactions with this profile.
          </p>
          <Link to="/products" className="btn btn-gold px-8 py-3.5 text-[12px] tracking-widest">
            Explore Collection
          </Link>
        </div>
      )}
    </div>
  );
};
export default OrdersPage;
