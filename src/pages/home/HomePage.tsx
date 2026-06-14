import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ProductCard } from '../../components/ui/cards/ProductCard';
import { QuickViewModal } from '../../components/ui/modals/QuickViewModal';
import { Product } from '../../types';
import { ArrowRight, ShieldCheck, Truck, RotateCcw, Award, Star } from 'lucide-react';

export const HomePage: React.FC = () => {
  const { products } = useApp();
  const [selectedQuickViewProduct, setSelectedQuickViewProduct] = useState<Product | null>(null);
  const navigate = useNavigate();

  // Get featured products
  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  // Get new arrivals products
  const newArrivals = products.filter((p) => p.newArrival).slice(0, 4);

  return (
    <div className="animate-fade">
      {/* Hero Section */}
      <section className="relative h-[95vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-black">
          <img
            src="/luxury_hero.png"
            alt="Maison Luxe Hero Banner"
            className="w-full h-full object-cover opacity-65 scale-105"
            style={{
              animation: 'fadeIn 1.5s ease-out forwards',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-black/40" />
        </div>

        <div className="container relative z-10 text-center text-white px-6">
          <span className="text-[12px] tracking-[0.4em] uppercase text-[#D4AF37] font-semibold block mb-4 animate-slide-up">
            SUMMER/AUTUMN EDITORIAL 2026
          </span>
          <h1 className="font-serif text-4xl md:text-7xl font-bold tracking-wide leading-tight mb-6 max-w-4xl mx-auto animate-slide-up">
            Crafted for Modern Elegance
          </h1>
          <p className="text-[14px] md:text-[16px] tracking-widest text-white/70 max-w-xl mx-auto mb-10 font-light leading-relaxed animate-slide-up">
            Indulge in garments and timepieces designed for those who command distinction.
          </p>
          <button
            onClick={() => navigate('/products')}
            className="btn btn-gold px-10 py-4 text-[13px] tracking-widest hover:scale-105 transition-transform"
          >
            Explore Collection
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 text-[10px] tracking-[0.2em]">
          <span>SCROLL</span>
          <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-[#D4AF37] animate-pulse" />
          </div>
        </div>
      </section>

      {/* Brand Grid Section */}
      <section className="py-12 bg-[#121212] border-b border-white/5">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center items-center justify-center">
            {['MAISON NOIR', 'L\'ÉTOILE', 'VALOIS', 'AURÉLIA'].map((brand) => (
              <span
                key={brand}
                className="font-serif text-[16px] md:text-xl tracking-[0.3em] font-semibold text-white/40 hover:text-white transition-colors cursor-default"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collections Section */}
      <section className="py-24 bg-[#0D0D0D]">
        <div className="container">
          <div className="text-center mb-16">
            <span className="text-[11px] tracking-[0.3em] text-[#D4AF37] uppercase block mb-3">CURATED EDITIONS</span>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold">Featured Collections</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Haute Couture */}
            <div className="group relative aspect-[3/4] rounded-[18px] overflow-hidden border border-white/5 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop&q=80"
                alt="Haute Couture Collection"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="font-serif text-xl tracking-wider mb-2">Haute Couture</h3>
                <Link to="/products?category=Haute Couture" className="text-[12px] tracking-widest uppercase text-[#D4AF37] flex items-center gap-1.5 hover:text-white transition-colors">
                  <span>View pieces</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>

            {/* Timepieces */}
            <div className="group relative aspect-[3/4] rounded-[18px] overflow-hidden border border-white/5 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&auto=format&fit=crop&q=80"
                alt="Timepieces"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="font-serif text-xl tracking-wider mb-2">Horology & Timepieces</h3>
                <Link to="/products?category=Timepieces" className="text-[12px] tracking-widest uppercase text-[#D4AF37] flex items-center gap-1.5 hover:text-white transition-colors">
                  <span>Explore movements</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>

            {/* Leather Goods */}
            <div className="group relative aspect-[3/4] rounded-[18px] overflow-hidden border border-white/5 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop&q=80"
                alt="Leather Goods"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="font-serif text-xl tracking-wider mb-2">Leather Masterpieces</h3>
                <Link to="/products?category=Leather Goods" className="text-[12px] tracking-widest uppercase text-[#D4AF37] flex items-center gap-1.5 hover:text-white transition-colors">
                  <span>Browse bags</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Products Grid */}
      <section className="py-24 bg-[#121212] border-t border-b border-white/5">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <span className="text-[11px] tracking-[0.3em] text-[#D4AF37] uppercase block mb-3">CURATED SELECTION</span>
              <h2 className="font-serif text-3xl md:text-5xl font-semibold">Trending Products</h2>
            </div>
            <Link to="/products" className="text-[12px] tracking-widest text-[#D4AF37] uppercase flex items-center gap-2 hover:text-white pb-1 border-b border-[#D4AF37]/30 hover:border-white transition-colors">
              <span>View All Products</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.productId}
                product={product}
                onQuickView={setSelectedQuickViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Section */}
      <section className="py-32 bg-[#0D0D0D] container">
        <div className="editorial-grid">
          <div className="zoom-container aspect-[5/6] rounded-[18px]">
            <img
              src="https://images.unsplash.com/photo-1549298916-b41d501d3772?w=1000&auto=format&fit=crop&q=80"
              alt="Artisanal Handcrafting"
              className="zoom-image"
            />
          </div>
          <div className="flex flex-col justify-center max-w-lg">
            <span className="text-[11px] tracking-[0.3em] text-[#D4AF37] uppercase font-semibold block mb-4">
              ARTISANAL HERITAGE
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-wide leading-tight text-white mb-6">
              Details that Define You
            </h2>
            <p className="text-white/60 text-[14px] leading-relaxed mb-6 font-light">
              Every item inside our vault is sourced directly from workshops in Florence, Milan, and Geneva. We believe that true luxury lies in the unseen details—the double-stitched leather seams, the hand-painted lacquer dials, and the pure Mongolian cashmere threads woven together to form lasting statements.
            </p>
            <p className="text-white/60 text-[14px] leading-relaxed mb-8 font-light">
              We stand at the intersection of heritage craftsmanship and modern aesthetic minimalisms. Discover a wardrobe curated for those who realize elegance is not about being noticed, it is about being remembered.
            </p>
            <div>
              <Link to="/products" className="btn btn-primary px-8 py-3.5 text-[12px] tracking-widest">
                Read Our Manifesto
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="py-24 bg-[#121212] border-t border-white/5">
        <div className="container">
          <div className="text-center mb-16">
            <span className="text-[11px] tracking-[0.3em] text-[#D4AF37] uppercase block mb-3">LATEST ADDITIONS</span>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold">New Arrivals</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {newArrivals.map((product) => (
              <ProductCard
                key={product.productId}
                product={product}
                onQuickView={setSelectedQuickViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Luxury Value Indicators */}
      <section className="py-20 bg-[#0D0D0D] border-t border-white/5">
        <div className="container grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="flex flex-col items-center text-center p-6 bg-white/[0.01] border border-white/5 rounded-[16px] hover:border-[#D4AF37]/30 transition-all">
            <Truck className="text-[#D4AF37] mb-4" size={32} />
            <h3 className="font-serif text-lg text-white mb-2">Express Global Courier</h3>
            <p className="text-[12px] text-white/50 leading-relaxed font-light">
              Complimentary courier shipping and customs handling on all premium purchases over $2,000.
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-white/[0.01] border border-white/5 rounded-[16px] hover:border-[#D4AF37]/30 transition-all">
            <RotateCcw className="text-[#D4AF37] mb-4" size={32} />
            <h3 className="font-serif text-lg text-white mb-2">White-Glove Returns</h3>
            <p className="text-[12px] text-white/50 leading-relaxed font-light">
              Complimentary door-to-door courier pickups for returns and tailoring adjustments.
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-white/[0.01] border border-white/5 rounded-[16px] hover:border-[#D4AF37]/30 transition-all">
            <Award className="text-[#D4AF37] mb-4" size={32} />
            <h3 className="font-serif text-lg text-white mb-2">Original Authenticity</h3>
            <p className="text-[12px] text-white/50 leading-relaxed font-light">
              Every item is certified authentic and comes with serial registries and premium dust-bags.
            </p>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="py-24 bg-[#121212]">
        <div className="container">
          <div className="text-center mb-16">
            <span className="text-[11px] tracking-[0.3em] text-[#D4AF37] uppercase block mb-3">CLIENT TRIBUTE</span>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold">Our Client Testimonials</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-[#1E1E1E] p-8 rounded-[16px] border border-white/5">
              <div className="flex gap-1 mb-4 text-[#D4AF37]">
                <Star size={16} className="fill-[#D4AF37]" />
                <Star size={16} className="fill-[#D4AF37]" />
                <Star size={16} className="fill-[#D4AF37]" />
                <Star size={16} className="fill-[#D4AF37]" />
                <Star size={16} className="fill-[#D4AF37]" />
              </div>
              <p className="text-white/80 text-[14px] italic leading-relaxed mb-6 font-light">
                "Shopping with Maison Luxe is an experience in itself. The attention to detail, the white-glove packaging, and the speed of DHL Courier delivery was simply exceptional. The Velvet Evening Gown fits like a dream."
              </p>
              <span className="text-[12px] tracking-wider text-[#D4AF37] font-medium block">
                Lady Eleanor P. — Milan, Italy
              </span>
            </div>
            <div className="bg-[#1E1E1E] p-8 rounded-[16px] border border-white/5">
              <div className="flex gap-1 mb-4 text-[#D4AF37]">
                <Star size={16} className="fill-[#D4AF37]" />
                <Star size={16} className="fill-[#D4AF37]" />
                <Star size={16} className="fill-[#D4AF37]" />
                <Star size={16} className="fill-[#D4AF37]" />
                <Star size={16} className="fill-[#D4AF37]" />
              </div>
              <p className="text-white/80 text-[14px] italic leading-relaxed mb-6 font-light">
                "The Heritage Chronograph watch has become my signature timepiece. The weight of the 18k gold and the movement detail are breathtaking. The admin support answered all technical queries instantly."
              </p>
              <span className="text-[12px] tracking-wider text-[#D4AF37] font-medium block">
                Sir Robert K. — London, UK
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick View Modal */}
      {selectedQuickViewProduct && (
        <QuickViewModal
          product={selectedQuickViewProduct}
          onClose={() => setSelectedQuickViewProduct(null)}
        />
      )}
    </div>
  );
};
export default HomePage;
