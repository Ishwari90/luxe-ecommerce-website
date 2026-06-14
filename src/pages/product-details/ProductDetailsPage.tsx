import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { reviewService } from '../../services/reviews/reviewService';
import { productService } from '../../services/products/productService';
import { Product, Review } from '../../types';
import { ProductCard } from '../../components/ui/cards/ProductCard';
import { Star, Heart, ShoppingBag, Truck, ShieldAlert, Award, FileText, ChevronRight, CornerDownRight } from 'lucide-react';

export const ProductDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, wishlist, toggleWishlist, submitReview, products } = useApp();

  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Selector states
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState('');
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });

  // Accordion/Tab states
  const [activeTab, setActiveTab] = useState<'details' | 'materials' | 'delivery'>('details');

  // Review submission states
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');

  const isInWishlist = product ? wishlist.includes(product.productId) : false;
  const activePrice = product ? (product.discountPrice || product.price) : 0;

  useEffect(() => {
    const loadProductData = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const prod = await productService.getProductById(id);
        if (prod) {
          setProduct(prod);
          setActiveImage(prod.images[0]);
          setSelectedSize(prod.sizes[0] || '');
          setSelectedColor(prod.colors[0] || '');
          setQuantity(1);

          // Get reviews
          const revs = await reviewService.getReviewsByProductId(id);
          setReviews(revs);

          // Get recommendations
          const allProds = await productService.getProducts({ category: prod.category });
          setRelatedProducts(allProds.filter((p) => p.productId !== id).slice(0, 4));
        } else {
          setProduct(null);
        }
      } catch (err) {
        console.error('Failed to load product page:', err);
      } finally {
        setLoading(false);
      }
    };
    loadProductData();
    window.scrollTo(0, 0);
  }, [id]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity, selectedSize, selectedColor);
  };

  const handleBuyNow = () => {
    if (!product) return;
    addToCart(product, quantity, selectedSize, selectedColor);
    navigate('/checkout');
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product) return;
    if (!newComment.trim()) return;

    await submitReview(product.productId, newRating, newComment);
    setNewComment('');
    setNewRating(5);

    // Refresh reviews list
    const freshRevs = await reviewService.getReviewsByProductId(product.productId);
    setReviews(freshRevs);

    // Refresh product details
    const refreshedProduct = await productService.getProductById(product.productId);
    if (refreshedProduct) setProduct(refreshedProduct);
  };

  if (loading) {
    return (
      <div className="container pt-32 pb-24 text-center min-h-[60vh] flex flex-col justify-center items-center">
        <div className="w-12 h-12 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-[12px] tracking-widest text-white/50 uppercase font-light">
          ENTERING EDITORIAL VAULT...
        </p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container pt-32 pb-24 text-center min-h-[60vh] flex flex-col justify-center items-center">
        <h2 className="font-serif text-2xl text-white mb-4 uppercase">Product Not Found</h2>
        <p className="text-[12px] text-white/40 uppercase tracking-wider mb-8">
          The requested luxury piece could not be located in our registry.
        </p>
        <Link to="/products" className="btn btn-gold px-8 py-3 text-[12px] tracking-widest">
          View Vault Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="container pt-32 pb-24 animate-fade">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[11px] tracking-widest uppercase text-white/40 mb-10">
        <Link to="/" className="hover:text-white">Home</Link>
        <ChevronRight size={10} />
        <Link to="/products" className="hover:text-white">Collection</Link>
        <ChevronRight size={10} />
        <Link to={`/products?category=${product.category}`} className="hover:text-white">{product.category}</Link>
        <ChevronRight size={10} />
        <span className="text-white/80 truncate">{product.title}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Left Column: Image Gallery with Hover Zoom */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div
            className="relative aspect-[3/4] rounded-[18px] overflow-hidden bg-[#151515] border border-white/5 cursor-zoom-in"
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={() => setIsZoomed(false)}
            onMouseMove={handleMouseMove}
          >
            <img
              src={activeImage}
              alt={product.title}
              className={`w-full h-full object-cover transition-transform duration-200 ${
                isZoomed ? 'scale-[2.2]' : 'scale-100'
              }`}
              style={
                isZoomed
                  ? { transformOrigin: `${zoomPos.x}% ${zoomPos.y}%` }
                  : undefined
              }
            />
          </div>

          {/* Thumbnails */}
          <div className="flex gap-4 overflow-x-auto pb-2">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                  activeImage === img ? 'border-[#D4AF37]' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Editorial details */}
        <div className="lg:col-span-5 flex flex-col">
          <span className="text-[12px] tracking-[0.3em] text-[#D4AF37] uppercase font-semibold mb-2">
            {product.brand}
          </span>
          <h1 className="font-serif text-3xl md:text-4xl text-white mb-4 tracking-wide leading-tight">
            {product.title}
          </h1>

          {/* Review badge link */}
          <div className="flex items-center gap-3 mb-6 text-[13px] text-white/70">
            <div className="flex gap-0.5 text-[#D4AF37]">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={14}
                  className={s <= Math.round(product.rating) ? 'fill-[#D4AF37]' : 'text-white/20'}
                />
              ))}
            </div>
            <span>{product.rating.toFixed(1)} / 5</span>
            <span className="text-white/30">|</span>
            <a href="#reviews" className="underline hover:text-[#D4AF37]">{reviews.length} Client Reviews</a>
          </div>

          {/* Pricing */}
          <div className="flex items-center gap-4 mb-8">
            {product.discountPrice ? (
              <>
                <span className="text-2xl md:text-3xl font-bold text-[#D4AF37]">${product.discountPrice}</span>
                <span className="text-lg text-white/40 line-through">${product.price}</span>
              </>
            ) : (
              <span className="text-2xl md:text-3xl font-semibold text-white">${product.price}</span>
            )}
          </div>

          {/* Selections */}
          <div className="space-y-6 pb-8 border-b border-white/5 mb-8">
            {/* Color */}
            {product.colors.length > 0 && (
              <div>
                <span className="text-[11px] tracking-widest text-white/50 uppercase block mb-3 font-semibold">Color Selection</span>
                <div className="flex gap-2.5">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 rounded-full text-[12px] border transition-all ${
                        selectedColor === color
                          ? 'border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/5 font-medium'
                          : 'border-white/10 text-white/60 hover:border-white/30'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size */}
            {product.sizes.length > 0 && (
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[11px] tracking-widest text-white/50 uppercase font-semibold">Size Selection</span>
                  <a href="#size-guide" className="text-[11px] text-[#D4AF37] underline hover:text-white">Size Guide</a>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border rounded-md text-[12px] transition-all ${
                        selectedSize === size
                          ? 'border-white text-white bg-white/10 font-medium'
                          : 'border-white/10 text-white/55 hover:border-white/30'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            {product.stock > 0 && (
              <div>
                <span className="text-[11px] tracking-widest text-white/50 uppercase block mb-3 font-semibold">Quantity</span>
                <div className="flex items-center border border-white/10 rounded-md w-32 overflow-hidden bg-white/[0.02]">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-10 flex items-center justify-center text-white/60 hover:text-white"
                  >
                    -
                  </button>
                  <span className="w-12 text-center text-sm text-white font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                    className="w-10 h-10 flex items-center justify-center text-white/60 hover:text-white"
                  >
                    +
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="space-y-4 mb-8">
            {product.stock > 0 ? (
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleAddToCart}
                  className="flex-grow btn btn-gold py-4 flex items-center justify-center gap-2.5 font-semibold text-[13px]"
                >
                  <ShoppingBag size={18} />
                  <span>Add to Bag</span>
                </button>
                <button
                  onClick={handleBuyNow}
                  className="flex-grow btn btn-primary py-4 text-[13px] font-semibold"
                >
                  Buy Now
                </button>
              </div>
            ) : (
              <button className="w-full btn btn-secondary py-4 opacity-50 cursor-not-allowed text-[13px] font-semibold" disabled>
                Out of Stock
              </button>
            )}

            <button
              onClick={() => toggleWishlist(product.productId)}
              className="w-full btn btn-secondary py-3.5 text-[12px] flex items-center justify-center gap-2"
            >
              <Heart size={16} className={isInWishlist ? 'heart-active' : ''} />
              <span>{isInWishlist ? 'Curated inside Wishlist' : 'Add to Curated Wishlist'}</span>
            </button>
          </div>

          {/* Editorial Specs Tabs */}
          <div className="border border-white/5 rounded-[16px] bg-[#121212] overflow-hidden text-[13px] font-light">
            <div className="flex border-b border-white/5 uppercase tracking-wider text-[11px] font-semibold">
              <button
                onClick={() => setActiveTab('details')}
                className={`flex-1 py-3 text-center transition-all ${
                  activeTab === 'details' ? 'bg-[#1E1E1E] text-[#D4AF37]' : 'text-white/50 hover:text-white'
                }`}
              >
                Details
              </button>
              <button
                onClick={() => setActiveTab('materials')}
                className={`flex-1 py-3 text-center transition-all ${
                  activeTab === 'materials' ? 'bg-[#1E1E1E] text-[#D4AF37]' : 'text-white/50 hover:text-white'
                }`}
              >
                Materials
              </button>
              <button
                onClick={() => setActiveTab('delivery')}
                className={`flex-1 py-3 text-center transition-all ${
                  activeTab === 'delivery' ? 'bg-[#1E1E1E] text-[#D4AF37]' : 'text-white/50 hover:text-white'
                }`}
              >
                Shipping
              </button>
            </div>
            <div className="p-6 text-white/70 leading-relaxed text-[13px]">
              {activeTab === 'details' && (
                <div className="space-y-2">
                  <p>{product.description}</p>
                  <p className="flex items-center gap-2 mt-4 text-[12px] font-medium text-[#D4AF37]">
                    <Award size={14} /> Fictional Brand registry guarantee.
                  </p>
                </div>
              )}
              {activeTab === 'materials' && (
                <div className="space-y-3">
                  <p><span className="text-white font-medium">Composition:</span> {product.material}</p>
                  <p>Hand-crafted under certified conditions in Florence and Milan, following century-old fashion traditions using only high-grade premium materials.</p>
                </div>
              )}
              {activeTab === 'delivery' && (
                <div className="space-y-3">
                  <p className="flex items-center gap-2"><Truck size={14} className="text-[#D4AF37]" /> Complimentary Global express courier on transactions over $2,000.</p>
                  <p className="flex items-center gap-2"><CornerDownRight size={14} className="text-[#D4AF37]" /> White-glove return pickups available inside 14 days.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Review Section */}
      <section id="reviews" className="mt-32 pt-16 border-t border-white/5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left Column: Reviews aggregate & Write reviews */}
          <div className="lg:col-span-5">
            <h3 className="font-serif text-2xl mb-2 text-white uppercase tracking-wider">Client Reviews</h3>
            <p className="text-[12px] text-white/50 uppercase tracking-widest mb-8">
              Share your personal experience with this curated piece.
            </p>

            <form onSubmit={handleReviewSubmit} className="bg-[#1E1E1E] p-6 rounded-[16px] border border-white/5 space-y-4">
              <span className="text-[11px] tracking-wider text-white/50 uppercase block font-semibold">Post Review</span>
              
              {/* Star selector */}
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setNewRating(s)}
                    className="text-white/40 hover:text-[#D4AF37] transition-all"
                  >
                    <Star
                      size={20}
                      className={s <= newRating ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-white/20'}
                    />
                  </button>
                ))}
              </div>

              <textarea
                placeholder="Write your review here. Discuss craftsmanship, sizing, and details..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="w-full bg-white/[0.02] border border-white/10 rounded-lg p-4 text-[13px] text-white placeholder-white/30 min-h-[120px] outline-none focus:border-[#D4AF37]"
                required
              />

              <button type="submit" className="w-full btn btn-gold py-3 text-[12px] tracking-widest font-semibold">
                Submit Review
              </button>
            </form>
          </div>

          {/* Right Column: Reviews List */}
          <div className="lg:col-span-7 space-y-8">
            {reviews.length > 0 ? (
              reviews.map((rev) => (
                <div key={rev.reviewId} className="border-b border-white/5 pb-6">
                  <div className="flex justify-between items-center mb-3">
                    <div>
                      <span className="text-[13px] font-medium text-white block">
                        {rev.userFirstName} {rev.userLastName}
                      </span>
                      <span className="text-[11px] text-white/40">
                        {new Date(rev.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                      </span>
                    </div>
                    <div className="flex gap-0.5 text-[#D4AF37]">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          size={12}
                          className={s <= rev.rating ? 'fill-[#D4AF37]' : 'text-white/20'}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-white/70 text-[13px] leading-relaxed font-light">
                    {rev.reviewText}
                  </p>
                </div>
              ))
            ) : (
              <div className="text-center py-12 bg-[#121212] rounded-[16px] border border-white/5">
                <span className="font-serif text-lg text-white/50 block mb-2">No reviews yet</span>
                <p className="text-[11px] text-white/30 uppercase tracking-widest">Be the first to share your thoughts on this designer piece.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Recommended Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-32 pt-16 border-t border-white/5">
          <h3 className="font-serif text-2xl text-center mb-16 text-white uppercase tracking-wider">
            Curated Recommendations
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((p) => (
              <ProductCard
                key={p.productId}
                product={p}
                onQuickView={() => {
                  setProduct(p);
                  setActiveImage(p.images[0]);
                  setSelectedSize(p.sizes[0] || '');
                  setSelectedColor(p.colors[0] || '');
                  setQuantity(1);
                  window.scrollTo(0, 0);
                }}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
export default ProductDetailsPage;
