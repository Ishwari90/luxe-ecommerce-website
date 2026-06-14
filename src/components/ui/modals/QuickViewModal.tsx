import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { Product } from '../../../types';
import { X, ShoppingBag, Eye, Heart, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

interface QuickViewModalProps {
  product: Product;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
  const { addToCart, wishlist, toggleWishlist } = useApp();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '');
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(product.images[0]);

  const isInWishlist = wishlist.includes(product.productId);
  const activePrice = product.discountPrice || product.price;

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/85 z-[150] flex items-center justify-center p-4 md:p-6 animate-fade">
      {/* Click outside to close */}
      <div className="absolute inset-0" onClick={onClose} />

      <div className="bg-[#1E1E1E] rounded-[16px] w-full max-w-4xl overflow-hidden shadow-2xl border border-white/5 relative z-10 flex flex-col md:flex-row max-h-[90vh] md:max-h-[85vh]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 p-2 rounded-full bg-black/40 text-white/80 hover:text-[#D4AF37] transition-all"
        >
          <X size={20} />
        </button>

        {/* Left: Product Images */}
        <div className="w-full md:w-1/2 p-6 flex flex-col justify-between border-r border-white/5 bg-[#151515]">
          <div className="aspect-[3/4] rounded-lg overflow-hidden relative">
            <img src={activeImage} alt={product.title} className="w-full h-full object-cover" />
          </div>
          {/* Thumbnails */}
          <div className="flex gap-3 mt-4 overflow-x-auto pb-1">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`w-16 h-16 rounded-md overflow-hidden border-2 transition-all flex-shrink-0 ${
                  activeImage === img ? 'border-[#D4AF37]' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Product details */}
        <div className="w-full md:w-1/2 p-8 flex flex-col overflow-y-auto">
          <span className="text-[12px] tracking-widest text-[#D4AF37] uppercase font-semibold mb-1">
            {product.brand}
          </span>
          <h2 className="font-serif text-xl md:text-2xl text-white mb-3 tracking-wide leading-snug">
            {product.title}
          </h2>

          {/* Pricing */}
          <div className="flex items-center gap-3 mb-6">
            {product.discountPrice ? (
              <>
                <span className="text-xl font-bold text-[#D4AF37]">${product.discountPrice}</span>
                <span className="text-sm text-white/40 line-through">${product.price}</span>
              </>
            ) : (
              <span className="text-xl font-semibold text-white">${product.price}</span>
            )}
          </div>

          <p className="text-white/60 text-[13px] leading-relaxed mb-6 font-light">
            {product.description}
          </p>

          <div className="border-t border-b border-white/5 py-4 my-2 space-y-4">
            {/* Color selection */}
            {product.colors.length > 0 && (
              <div>
                <span className="text-[11px] tracking-wider text-white/50 uppercase block mb-2">Color</span>
                <div className="flex gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-3 py-1.5 rounded-full text-[12px] border transition-all ${
                        selectedColor === color
                          ? 'border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/5'
                          : 'border-white/10 text-white/70 hover:border-white/30'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size selection */}
            {product.sizes.length > 0 && (
              <div>
                <span className="text-[11px] tracking-wider text-white/50 uppercase block mb-2">Size</span>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1.5 rounded-md text-[12px] border transition-all ${
                        selectedSize === size
                          ? 'border-white text-white bg-white/10'
                          : 'border-white/10 text-white/60 hover:border-white/30'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity selection */}
            {product.stock > 0 && (
              <div>
                <span className="text-[11px] tracking-wider text-white/50 uppercase block mb-2">Quantity</span>
                <div className="flex items-center border border-white/10 rounded-md w-28 overflow-hidden bg-white/[0.02]">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-9 h-9 flex items-center justify-center text-white/60 hover:text-white"
                  >
                    -
                  </button>
                  <span className="w-10 text-center text-sm text-white">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                    className="w-9 h-9 flex items-center justify-center text-white/60 hover:text-white"
                  >
                    +
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="mt-6 space-y-3">
            {product.stock > 0 ? (
              <button
                onClick={handleAddToCart}
                className="w-full btn btn-gold py-3.5 flex items-center justify-center gap-2"
              >
                <ShoppingBag size={16} />
                <span>Add to Shopping Bag</span>
              </button>
            ) : (
              <button className="w-full btn btn-secondary py-3.5 opacity-50 cursor-not-allowed" disabled>
                Out of Stock
              </button>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => toggleWishlist(product.productId)}
                className="flex-1 btn btn-secondary py-3.5 text-[12px] flex items-center justify-center gap-2"
              >
                <Heart size={15} className={isInWishlist ? 'heart-active' : ''} />
                <span>{isInWishlist ? 'Wishlisted' : 'Add to Wishlist'}</span>
              </button>

              <Link
                to={`/product/${product.productId}`}
                onClick={onClose}
                className="flex-1 btn btn-primary py-3.5 text-[12px] flex items-center justify-center gap-2"
              >
                <Eye size={15} />
                <span>Editorial View</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default QuickViewModal;
