import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ProductCard } from '../../components/ui/cards/ProductCard';
import { QuickViewModal } from '../../components/ui/modals/QuickViewModal';
import { Product } from '../../types';
import { Heart } from 'lucide-react';

export const WishlistPage: React.FC = () => {
  const { wishlist, products } = useApp();
  const [selectedQuickViewProduct, setSelectedQuickViewProduct] = useState<Product | null>(null);

  // Filter products in wishlist
  const wishlistedItems = products.filter((p) => wishlist.includes(p.productId));

  return (
    <div className="container pt-32 pb-24 animate-fade">
      <div className="text-center mb-12">
        <h1 className="font-serif text-4xl uppercase tracking-wider text-white">Wishlist</h1>
        <p className="text-[11px] tracking-[0.2em] text-white/50 uppercase font-light mt-2">
          {wishlistedItems.length} designer pieces curated in your collection
        </p>
      </div>

      {wishlistedItems.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {wishlistedItems.map((product) => (
              <ProductCard
                key={product.productId}
                product={product}
                onQuickView={setSelectedQuickViewProduct}
              />
            ))}
          </div>

          {/* Quick View Modal */}
          {selectedQuickViewProduct && (
            <QuickViewModal
              product={selectedQuickViewProduct}
              onClose={() => setSelectedQuickViewProduct(null)}
            />
          )}
        </>
      ) : (
        // Empty State
        <div className="flex flex-col items-center justify-center text-center py-24 px-6 animate-fade">
          <Heart size={40} className="text-white/20 mb-4" />
          <span className="font-serif text-2xl text-white/50 mb-3 uppercase tracking-wide">
            No items in your wishlist.
          </span>
          <p className="text-[11px] text-white/35 uppercase tracking-widest max-w-sm mb-8">
            Begin curating your selection from our haute couture collections.
          </p>
          <Link to="/products" className="btn btn-gold px-8 py-3.5 text-[12px] tracking-widest">
            Explore Collection
          </Link>
        </div>
      )}
    </div>
  );
};
export default WishlistPage;
