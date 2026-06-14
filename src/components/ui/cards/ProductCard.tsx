import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../../context/AppContext';
import { Product } from '../../../types';
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { wishlist, toggleWishlist, addToCart } = useApp();
  const [isHovered, setIsHovered] = useState(false);

  const isInWishlist = wishlist.includes(product.productId);
  const activePrice = product.discountPrice || product.price;
  const hasDiscount = !!product.discountPrice;

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.productId);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Use first size and first color as default for quick cart additions
    const size = product.sizes[0] || 'One Size';
    const color = product.colors[0] || 'Default';
    addToCart(product, 1, size, color);
  };

  return (
    <div
      className="group flex flex-col bg-[#1E1E1E] rounded-[16px] overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-white/5 relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top badges & Wishlist Heart */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {product.newArrival && (
          <span className="bg-[#D4AF37] text-[#0D0D0D] text-[10px] tracking-widest font-bold uppercase px-3 py-1 rounded-full">
            NEW
          </span>
        )}
        {hasDiscount && (
          <span className="bg-white text-[#0D0D0D] text-[10px] tracking-widest font-bold uppercase px-3 py-1 rounded-full">
            OFFER
          </span>
        )}
      </div>

      <button
        onClick={handleWishlistClick}
        className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/40 backdrop-blur-md text-white/80 hover:text-[#D4AF37] transition-all border border-white/5"
        aria-label="Toggle Wishlist"
      >
        <Heart
          size={16}
          className={`${isInWishlist ? 'heart-active' : ''}`}
        />
      </button>

      {/* Image Gallery Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#151515]">
        <Link to={`/product/${product.productId}`}>
          <img
            src={isHovered && product.images[1] ? product.images[1] : product.images[0]}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        {/* Hover Quick actions overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            onClick={() => onQuickView(product)}
            className="w-11 h-11 rounded-full bg-white text-[#0D0D0D] hover:bg-[#D4AF37] flex items-center justify-center transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 shadow-lg"
            title="Quick View"
          >
            <Eye size={18} />
          </button>
          {product.stock > 0 && (
            <button
              onClick={handleAddToCart}
              className="w-11 h-11 rounded-full bg-[#D4AF37] text-[#0D0D0D] hover:bg-white flex items-center justify-center transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 shadow-lg"
              title="Add to bag"
            >
              <ShoppingBag size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Product Details info */}
      <div className="p-5 flex flex-col flex-grow bg-[#1E1E1E]">
        <span className="text-[11px] tracking-widest text-[#D4AF37] uppercase font-medium mb-1">
          {product.brand}
        </span>
        <Link to={`/product/${product.productId}`}>
          <h4 className="font-serif text-[14px] text-white line-clamp-2 min-h-[40px] leading-tight mb-2 hover:text-[#D4AF37] transition-colors">
            {product.title}
          </h4>
        </Link>

        <div className="flex items-center justify-between mt-auto">
          {/* Price */}
          <div className="flex items-center gap-2">
            {hasDiscount ? (
              <>
                <span className="text-[14px] font-semibold text-white">${product.discountPrice}</span>
                <span className="text-[12px] text-white/40 line-through">${product.price}</span>
              </>
            ) : (
              <span className="text-[14px] font-semibold text-white">${product.price}</span>
            )}
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1 text-[12px] text-white/70">
            <Star size={13} className="text-[#D4AF37] fill-[#D4AF37]" />
            <span>{product.rating.toFixed(1)}</span>
            <span className="text-white/30 text-[10px]">({product.reviewCount})</span>
          </div>
        </div>

        {/* Low Stock Alert */}
        {product.stock <= 2 && product.stock > 0 && (
          <p className="text-[10px] text-orange-400 font-medium tracking-wide mt-3 text-center">
            ONLY {product.stock} REMAINING
          </p>
        )}
        {product.stock === 0 && (
          <p className="text-[10px] text-red-500 font-bold tracking-widest mt-3 text-center uppercase">
            SOLD OUT
          </p>
        )}
      </div>
    </div>
  );
};
export default ProductCard;
