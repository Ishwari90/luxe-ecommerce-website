import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Product, OrderStatus } from '../../types';
import { db } from '../../services/db';
import {
  ShieldAlert,
  Plus,
  Edit2,
  Trash2,
  AlertTriangle,
  Logs,
  BarChart3,
  PackageCheck,
  PackageOpen,
  ArrowRight,
  X,
  Star,
  CheckCircle,
  Truck,
  DollarSign,
  TrendingUp,
  UserCheck,
  Sparkles
} from 'lucide-react';
import { orderService } from '../../services/orders/orderService';

export const AdminPage: React.FC = () => {
  const {
    currentUser,
    products,
    logs,
    analytics,
    adminAddProduct,
    adminEditProduct,
    adminDeleteProduct,
    adminUpdateOrderStatus,
    adminUpdateStock
  } = useApp();

  const [activeTab, setActiveTab] = useState<'products' | 'stock' | 'orders' | 'logs' | 'analytics'>('products');
  const [allOrders, setAllOrders] = useState<any[]>([]);

  // Product Modal/Form State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState({
    title: '',
    brand: '',
    category: 'Haute Couture',
    gender: 'Women' as 'Women' | 'Men' | 'Unisex',
    description: '',
    price: 0,
    discountPrice: 0,
    stock: 5,
    images: ['', ''],
    sizes: '',
    colors: '',
    material: '',
  });

  // Initial load of all client orders
  const loadAdminOrders = async () => {
    try {
      const ords = await orderService.getAllOrders();
      setAllOrders(ords);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadAdminOrders();
  }, [logs]); // Reload orders when order logs change

  if (!currentUser || currentUser.email !== 'admin@luxury.com') {
    return (
      <div className="container pt-32 pb-24 text-center min-h-[60vh] flex flex-col justify-center items-center">
        <h2 className="font-serif text-2xl text-white mb-4 uppercase flex items-center gap-3">
          <ShieldAlert size={28} className="text-red-500" />
          <span>Access Restricted</span>
        </h2>
        <p className="text-[12px] text-white/45 uppercase tracking-widest max-w-sm mb-8">
          This module is reserved for verified design house administrators.
        </p>
        <button onClick={() => window.history.back()} className="btn btn-gold px-10 py-3.5 text-[12px] tracking-widest">
          Return Back
        </button>
      </div>
    );
  }

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setProductForm({
      title: '',
      brand: '',
      category: 'Haute Couture',
      gender: 'Women',
      description: '',
      price: 0,
      discountPrice: 0,
      stock: 5,
      images: ['', ''],
      sizes: 'FR 36, FR 38, FR 40, FR 42',
      colors: 'Midnight Black, Snow White',
      material: '100% Cashmere',
    });
    setIsFormOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setEditingProduct(product);
    setProductForm({
      title: product.title,
      brand: product.brand,
      category: product.category,
      gender: product.gender,
      description: product.description,
      price: product.price,
      discountPrice: product.discountPrice || 0,
      stock: product.stock,
      images: [product.images[0] || '', product.images[1] || ''],
      sizes: product.sizes.join(', '),
      colors: product.colors.join(', '),
      material: product.material,
    });
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const dataToSend = {
      title: productForm.title,
      brand: productForm.brand,
      category: productForm.category,
      gender: productForm.gender,
      description: productForm.description,
      price: Number(productForm.price),
      discountPrice: productForm.discountPrice ? Number(productForm.discountPrice) : undefined,
      stock: Number(productForm.stock),
      images: productForm.images.filter((img) => img.trim() !== ''),
      sizes: productForm.sizes.split(',').map((s) => s.trim()).filter((s) => s !== ''),
      colors: productForm.colors.split(',').map((s) => s.trim()).filter((c) => c !== ''),
      material: productForm.material,
      featured: true,
      newArrival: true,
    };

    if (editingProduct) {
      await adminEditProduct(editingProduct.productId, dataToSend);
    } else {
      await adminAddProduct(dataToSend);
    }
    setIsFormOpen(false);
  };

  const handleDeleteClick = async (productId: string) => {
    if (window.confirm('Are you sure you want to remove this piece from registry?')) {
      await adminDeleteProduct(productId);
    }
  };

  const getLogColor = (type: string) => {
    switch (type) {
      case 'Auth': return 'text-purple-400';
      case 'Payment': return 'text-green-400';
      case 'API': return 'text-blue-400';
      case 'Cart': return 'text-orange-400';
      case 'Order': return 'text-yellow-400';
      default: return 'text-white/70';
    }
  };

  // Analytics helper metrics
  const productViews = analytics.filter((e) => e.type === 'Product View').length;
  const cartAdds = analytics.filter((e) => e.type === 'Cart Add').length;
  const wishlistAdds = analytics.filter((e) => e.type === 'Wishlist Add').length;
  const purchases = analytics.filter((e) => e.type === 'Purchase').length;
  
  // Calculate total revenue from orders
  const revenue = allOrders
    .filter((o) => o.status !== 'Processing') // Exclude unfulfilled or compute all confirmed orders
    .reduce((sum, o) => sum + o.total, 0);

  const conversionRate = productViews > 0 ? ((purchases / productViews) * 100).toFixed(1) : '0';

  return (
    <div className="container pt-32 pb-24 animate-fade">
      {/* Title */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-white/5 pb-6 mb-10 gap-4">
        <div>
          <div className="flex items-center gap-2.5 text-[#D4AF37]">
            <ShieldAlert size={20} />
            <span className="text-[11px] tracking-[0.3em] uppercase font-bold">Atelier Administration</span>
          </div>
          <h1 className="font-serif text-3xl md:text-4xl text-white uppercase mt-1">Control Dashboard</h1>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap gap-2 text-[12px] uppercase tracking-wider font-semibold">
          {[
            { key: 'products', label: 'Catalog', icon: <PackageOpen size={13} /> },
            { key: 'stock', label: 'Inventory', icon: <AlertTriangle size={13} /> },
            { key: 'orders', label: 'Orders', icon: <PackageCheck size={13} /> },
            { key: 'logs', label: 'System Logs', icon: <Logs size={13} /> },
            { key: 'analytics', label: 'Metrics', icon: <BarChart3 size={13} /> },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`px-4 py-2 border rounded-full flex items-center gap-2 transition-all ${
                activeTab === tab.key
                  ? 'border-[#D4AF37] text-[#0D0D0D] bg-[#D4AF37]'
                  : 'border-white/5 text-white/50 hover:border-white/10 hover:text-white'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Tab Panels */}
      <div className="bg-[#1E1E1E] rounded-[16px] border border-white/5 p-8 shadow-md">
        
        {/* TAB 1: Product Management */}
        {activeTab === 'products' && (
          <div className="space-y-6 animate-fade">
            <div className="flex justify-between items-center pb-4 border-b border-white/5">
              <span className="text-[13px] text-white/50 uppercase font-semibold">Designer Registry catalog</span>
              <button onClick={handleOpenAdd} className="btn btn-gold py-2 px-5 text-[11px] font-semibold tracking-wider flex items-center gap-1.5">
                <Plus size={14} />
                <span>Add Designer Piece</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-[13px] font-light">
                <thead>
                  <tr className="border-b border-white/5 text-white/45 uppercase tracking-wider text-[11px] font-semibold">
                    <th className="pb-3">Image</th>
                    <th className="pb-3">Brand</th>
                    <th className="pb-3">Piece Details</th>
                    <th className="pb-3">Category</th>
                    <th className="pb-3">Price</th>
                    <th className="pb-3">Stock</th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.03]">
                  {products.map((p) => (
                    <tr key={p.productId} className="hover:bg-white/[0.01] transition-all">
                      <td className="py-4 pr-4">
                        <img src={p.images[0]} alt="" className="w-10 h-12 object-cover rounded border border-white/5" />
                      </td>
                      <td className="py-4 font-serif font-bold text-[#D4AF37]">{p.brand}</td>
                      <td className="py-4 font-medium text-white max-w-xs truncate">{p.title}</td>
                      <td className="py-4 text-white/60">{p.category}</td>
                      <td className="py-4 font-semibold text-white">${p.price}</td>
                      <td className={`py-4 ${p.stock <= 2 ? 'text-red-400 font-bold' : 'text-white/60'}`}>{p.stock} units</td>
                      <td className="py-4 text-right space-x-2">
                        <button onClick={() => handleOpenEdit(p)} className="p-2 text-white/50 hover:text-white rounded hover:bg-white/5 transition-all">
                          <Edit2 size={13} />
                        </button>
                        <button onClick={() => handleDeleteClick(p.productId)} className="p-2 text-white/50 hover:text-red-400 rounded hover:bg-white/5 transition-all">
                          <Trash2 size={13} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: Inventory Stock Adjust */}
        {activeTab === 'stock' && (
          <div className="space-y-6 animate-fade">
            <span className="text-[13px] text-white/50 uppercase font-semibold block pb-4 border-b border-white/5">Atelier Stock Vault</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {products.map((p) => (
                <div key={p.productId} className="flex gap-4 p-5 bg-white/[0.01] border border-white/5 rounded-lg items-center justify-between hover:border-white/10 transition-all">
                  <div className="flex gap-4 items-center min-w-0">
                    <img src={p.images[0]} alt="" className="w-10 h-12 object-cover rounded border border-white/5 flex-shrink-0" />
                    <div className="min-w-0">
                      <span className="text-[10px] text-[#D4AF37] uppercase font-bold tracking-wider">{p.brand}</span>
                      <h4 className="font-serif text-[14px] text-white truncate">{p.title}</h4>
                      {p.stock <= 2 ? (
                        <span className="text-[10px] text-red-400 flex items-center gap-1 font-semibold mt-1">
                          <AlertTriangle size={10} /> Low Stock alert ({p.stock} left)
                        </span>
                      ) : (
                        <span className="text-[10px] text-white/40 block mt-1">Status: Stable ({p.stock} left)</span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={0}
                      defaultValue={p.stock}
                      onBlur={(e) => adminUpdateStock(p.productId, Number(e.target.value))}
                      className="form-input w-20 text-center py-2 px-1"
                    />
                    <span className="text-[11px] text-white/40 font-semibold uppercase">qty</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: Order Shipping Fulfillment */}
        {activeTab === 'orders' && (
          <div className="space-y-6 animate-fade">
            <span className="text-[13px] text-white/50 uppercase font-semibold block pb-4 border-b border-white/5">Fulfillment Pipeline</span>
            {allOrders.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[13px] font-light">
                  <thead>
                    <tr className="border-b border-white/5 text-white/45 uppercase tracking-wider text-[11px] font-semibold">
                      <th className="pb-3">Date</th>
                      <th className="pb-3">Reference</th>
                      <th className="pb-3">Recipient address</th>
                      <th className="pb-3">Price Charged</th>
                      <th className="pb-3">Stage Status</th>
                      <th className="pb-3 text-right">Update Phase</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.03]">
                    {allOrders.map((o) => (
                      <tr key={o.orderId} className="hover:bg-white/[0.01] transition-all">
                        <td className="py-4">
                          {new Date(o.orderDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                        </td>
                        <td className="py-4 font-medium text-white">{o.orderId}</td>
                        <td className="py-4 text-white/70 max-w-xs truncate">
                          {o.shippingAddress.street}, {o.shippingAddress.city}
                        </td>
                        <td className="py-4 font-semibold text-white">${o.total}</td>
                        <td className="py-4">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border bg-white/5 text-[#D4AF37] border-[#D4AF37]/25">
                            {o.status}
                          </span>
                        </td>
                        <td className="py-4 text-right">
                          <select
                            value={o.status}
                            onChange={(e) => adminUpdateOrderStatus(o.orderId, e.target.value as OrderStatus)}
                            className="bg-[#1E1E1E] text-white border border-white/10 px-3 py-1.5 rounded focus:border-[#D4AF37] outline-none text-[11px] tracking-wide"
                          >
                            <option value="Processing">Processing</option>
                            <option value="Packed">Packed</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Out for Delivery">Out for Delivery</option>
                            <option value="Delivered">Delivered</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-12 text-white/40">
                <span>No checkout transactions completed yet.</span>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: Console Audit Logs */}
        {activeTab === 'logs' && (
          <div className="space-y-6 animate-fade">
            <span className="text-[13px] text-white/50 uppercase font-semibold block pb-4 border-b border-white/5">Console Audit Logs Terminal</span>
            
            <div className="bg-[#0D0D0D] border border-white/5 p-6 rounded-[12px] font-mono text-[11.5px] leading-relaxed max-h-[60vh] overflow-y-auto space-y-3">
              {logs.length > 0 ? (
                logs.map((log) => (
                  <div key={log.logId} className="flex flex-col md:flex-row gap-2 border-b border-white/5 pb-2">
                    <span className="text-white/30 flex-shrink-0">
                      [{new Date(log.timestamp).toLocaleTimeString()}]
                    </span>
                    <span className={`font-bold uppercase flex-shrink-0 w-20 ${getLogColor(log.type)}`}>
                      {log.type}
                    </span>
                    <span className="text-white/80 font-light flex-grow">{log.message}</span>
                    {log.details && (
                      <span className="text-white/40 text-[10px] break-all max-w-xs">
                        {JSON.stringify(log.details)}
                      </span>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-white/30">
                  <span>Terminal buffer empty. No audits recorded.</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 5: Metrics Conversions */}
        {activeTab === 'analytics' && (
          <div className="space-y-8 animate-fade">
            <span className="text-[13px] text-white/50 uppercase font-semibold block pb-4 border-b border-white/5">Atelier conversions Analytics</span>
            
            {/* KPI Cards Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white/[0.01] border border-white/5 rounded-lg p-5">
                <div className="flex justify-between items-start text-white/40">
                  <span className="text-[11px] tracking-wider uppercase font-semibold">Gross Revenue</span>
                  <DollarSign size={16} className="text-[#D4AF37]" />
                </div>
                <h3 className="font-serif text-2xl text-white mt-2">${revenue}</h3>
                <span className="text-[10px] text-green-400 flex items-center gap-1 font-medium mt-1">
                  <TrendingUp size={10} /> +12% vs last cycle
                </span>
              </div>
              <div className="bg-white/[0.01] border border-white/5 rounded-lg p-5">
                <div className="flex justify-between items-start text-white/40">
                  <span className="text-[11px] tracking-wider uppercase font-semibold">Editorial Clicks</span>
                  <BarChart3 size={16} className="text-blue-400" />
                </div>
                <h3 className="font-serif text-2xl text-white mt-2">{productViews} views</h3>
                <span className="text-[10px] text-white/40 block mt-1">Real-time catalog sessions</span>
              </div>
              <div className="bg-white/[0.01] border border-white/5 rounded-lg p-5">
                <div className="flex justify-between items-start text-white/40">
                  <span className="text-[11px] tracking-wider uppercase font-semibold">Order Conversions</span>
                  <UserCheck size={16} className="text-purple-400" />
                </div>
                <h3 className="font-serif text-2xl text-white mt-2">{conversionRate}%</h3>
                <span className="text-[10px] text-white/40 block mt-1">{purchases} completed acquisitions</span>
              </div>
              <div className="bg-white/[0.01] border border-white/5 rounded-lg p-5">
                <div className="flex justify-between items-start text-white/40">
                  <span className="text-[11px] tracking-wider uppercase font-semibold">Atelier Curation Adds</span>
                  <Sparkles size={16} className="text-orange-400" />
                </div>
                <h3 className="font-serif text-2xl text-white mt-2">{cartAdds + wishlistAdds} adds</h3>
                <span className="text-[10px] text-white/40 block mt-1">{cartAdds} bag | {wishlistAdds} wishlist</span>
              </div>
            </div>

            {/* Performance charts explanation */}
            <div className="p-6 bg-white/[0.01] border border-white/5 rounded-lg text-[13px] leading-relaxed text-white/60 font-light flex items-start gap-4">
              <Sparkles size={20} className="text-[#D4AF37] flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-white font-medium block mb-1">Curation Conversion Diagnostics</span>
                <p>This panel displays live clicks-to-purchase ratios compiled directly from user interactions. Conversion ratios are updated dynamically as clients place products in bags and curations, offering immediate feedback on designer catalog performance.</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add/Edit Product Modal Form */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black/85 z-[150] flex items-center justify-center p-4 md:p-6 animate-fade">
          <div className="absolute inset-0" onClick={() => setIsFormOpen(false)} />
          
          <div className="bg-[#1E1E1E] rounded-[16px] w-full max-w-2xl overflow-hidden shadow-2xl border border-white/5 relative z-10 p-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsFormOpen(false)}
              className="absolute right-4 top-4 p-2 text-white/60 hover:text-white"
            >
              <X size={20} />
            </button>

            <h3 className="font-serif text-2xl text-white mb-6 uppercase tracking-wider">
              {editingProduct ? 'Edit Designer Piece' : 'Add Designer Piece'}
            </h3>

            <form onSubmit={handleFormSubmit} className="space-y-4 text-[13px]">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] tracking-widest text-white/50 uppercase block mb-1.5 font-bold">Product Title</label>
                  <input
                    type="text"
                    required
                    value={productForm.title}
                    onChange={(e) => setProductForm({ ...productForm, title: e.target.value })}
                    className="form-input"
                    placeholder="E.g. Silk-Blend Gown"
                  />
                </div>
                <div>
                  <label className="text-[10px] tracking-widest text-white/50 uppercase block mb-1.5 font-bold">Brand House</label>
                  <input
                    type="text"
                    required
                    value={productForm.brand}
                    onChange={(e) => setProductForm({ ...productForm, brand: e.target.value })}
                    className="form-input"
                    placeholder="E.g. MAISON NOIR"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] tracking-widest text-white/50 uppercase block mb-1.5 font-bold">Category</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    className="form-input"
                  >
                    <option value="Haute Couture">Haute Couture</option>
                    <option value="Timepieces">Timepieces</option>
                    <option value="Leather Goods">Leather Goods</option>
                    <option value="Fine Jewelry">Fine Jewelry</option>
                    <option value="Footwear">Footwear</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] tracking-widest text-white/50 uppercase block mb-1.5 font-bold">Gender Division</label>
                  <select
                    value={productForm.gender}
                    onChange={(e) => setProductForm({ ...productForm, gender: e.target.value as any })}
                    className="form-input"
                  >
                    <option value="Women">Women</option>
                    <option value="Men">Men</option>
                    <option value="Unisex">Unisex</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[10px] tracking-widest text-white/50 uppercase block mb-1.5 font-bold">Editorial Description</label>
                <textarea
                  required
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className="form-input min-h-[80px]"
                  placeholder="Composition details, fitting guides, craftsmanship background..."
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-[10px] tracking-widest text-white/50 uppercase block mb-1.5 font-bold">Base Price ($)</label>
                  <input
                    type="number"
                    required
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: Number(e.target.value) })}
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="text-[10px] tracking-widest text-white/50 uppercase block mb-1.5 font-bold">Offer Discount Price ($)</label>
                  <input
                    type="number"
                    value={productForm.discountPrice}
                    onChange={(e) => setProductForm({ ...productForm, discountPrice: Number(e.target.value) })}
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="text-[10px] tracking-widest text-white/50 uppercase block mb-1.5 font-bold">Atelier Stock</label>
                  <input
                    type="number"
                    required
                    value={productForm.stock}
                    onChange={(e) => setProductForm({ ...productForm, stock: Number(e.target.value) })}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] tracking-widest text-white/50 uppercase block mb-1.5 font-bold">Primary Image URL</label>
                  <input
                    type="url"
                    required
                    value={productForm.images[0]}
                    onChange={(e) => {
                      const newImages = [...productForm.images];
                      newImages[0] = e.target.value;
                      setProductForm({ ...productForm, images: newImages });
                    }}
                    className="form-input"
                    placeholder="https://..."
                  />
                </div>
                <div>
                  <label className="text-[10px] tracking-widest text-white/50 uppercase block mb-1.5 font-bold">Secondary Image URL (Hover)</label>
                  <input
                    type="url"
                    value={productForm.images[1]}
                    onChange={(e) => {
                      const newImages = [...productForm.images];
                      newImages[1] = e.target.value;
                      setProductForm({ ...productForm, images: newImages });
                    }}
                    className="form-input"
                    placeholder="https://..."
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] tracking-widest text-white/50 uppercase block mb-1.5 font-bold">Sizes (Comma separated)</label>
                  <input
                    type="text"
                    value={productForm.sizes}
                    onChange={(e) => setProductForm({ ...productForm, sizes: e.target.value })}
                    className="form-input"
                    placeholder="E.g. S, M, L or FR 36, FR 38"
                  />
                </div>
                <div>
                  <label className="text-[10px] tracking-widest text-white/50 uppercase block mb-1.5 font-bold">Colors (Comma separated)</label>
                  <input
                    type="text"
                    value={productForm.colors}
                    onChange={(e) => setProductForm({ ...productForm, colors: e.target.value })}
                    className="form-input"
                    placeholder="E.g. Onyx Black, Cream Ivory"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] tracking-widest text-white/50 uppercase block mb-1.5 font-bold">Material Composition</label>
                <input
                  type="text"
                  required
                  value={productForm.material}
                  onChange={(e) => setProductForm({ ...productForm, material: e.target.value })}
                  className="form-input"
                  placeholder="E.g. 70% Silk, 30% Fine Cotton"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="btn btn-secondary flex-grow py-3 text-[11px]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-gold flex-grow py-3 text-[11px] font-bold tracking-widest"
                >
                  Record Registry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default AdminPage;
