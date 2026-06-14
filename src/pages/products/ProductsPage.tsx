import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ProductCard } from '../../components/ui/cards/ProductCard';
import { QuickViewModal } from '../../components/ui/modals/QuickViewModal';
import { Product } from '../../types';
import { SlidersHorizontal, ArrowUpDown, ChevronLeft, ChevronRight, X } from 'lucide-react';

export const ProductsPage: React.FC = () => {
  const { products, refreshProducts } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedQuickViewProduct, setSelectedQuickViewProduct] = useState<Product | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [localLoading, setLocalLoading] = useState(true);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Filter states
  const activeGender = searchParams.get('gender') || 'All';
  const activeCategory = searchParams.get('category') || 'All';
  const activeBrand = searchParams.get('brand') || 'All';
  const activeSize = searchParams.get('size') || 'All';
  const activeColor = searchParams.get('color') || 'All';
  const activeSort = searchParams.get('sort') || 'Newest';
  const searchQuery = searchParams.get('search') || '';
  const isNewOnly = searchParams.get('new') === 'true';

  // Available filter choices (compiled dynamically or static lists)
  const brands = ['All', 'MAISON NOIR', 'L\'ÉTOILE', 'VALOIS', 'AURÉLIA'];
  const categories = ['All', 'Haute Couture', 'Timepieces', 'Leather Goods', 'Fine Jewelry', 'Footwear'];
  const sizes = ['All', 'XS', 'S', 'M', 'L', 'XL', 'FR 34', 'FR 36', 'FR 38', 'FR 40', 'FR 42', 'IT 46', 'IT 48', 'IT 50', 'IT 52', 'IT 54', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45', 'One Size', 'Standard', '38 cm', '40 cm'];
  const colors = ['All', 'Desert Beige', 'Midnight Black', 'Royal Noir', 'Burgundy Gold', '18k Gold/Alligator Black', 'Rose Gold/Alligator Brown', 'Onyx Black', 'Cream Ivory', 'Emerald Green', '18k Yellow Gold', 'Platinum Silver', 'Mocha Brown', 'Imperial Black', 'Oatmeal Melange', 'Snow White', 'Slate Charcoal', 'Charcoal Gray', 'Navy Blue'];

  useEffect(() => {
    const fetchFilteredData = async () => {
      setLocalLoading(true);
      
      const filters: any = {
        gender: activeGender,
        category: activeCategory,
        brand: activeBrand,
        size: activeSize,
        color: activeColor,
        searchQuery: searchQuery,
      };

      // Handle query param updates
      await refreshProducts(filters, activeSort);
      
      // Simulate slow premium transition loading
      setTimeout(() => {
        setLocalLoading(false);
      }, 350);
    };

    fetchFilteredData();
    setCurrentPage(1); // Reset page on filter changes
  }, [activeGender, activeCategory, activeBrand, activeSize, activeColor, activeSort, searchQuery, isNewOnly]);

  const updateParam = (key: string, value: string) => {
    if (value === 'All' || value === '') {
      searchParams.delete(key);
    } else {
      searchParams.set(key, value);
    }
    setSearchParams(searchParams);
  };

  const clearAllFilters = () => {
    setSearchParams({});
  };

  // Filter new arrival items if true
  let finalProducts = products;
  if (isNewOnly) {
    finalProducts = products.filter((p) => p.newArrival);
  }

  // Pagination calculations
  const totalPages = Math.ceil(finalProducts.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = finalProducts.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <div className="container pt-32 pb-24">
      {/* Editorial Title */}
      <div className="text-center mb-12 animate-fade">
        <h1 className="font-serif text-4xl md:text-5xl font-semibold mb-3 uppercase tracking-wider">
          {isNewOnly ? 'New Arrivals' : activeCategory !== 'All' ? activeCategory : 'The Collection'}
        </h1>
        <p className="text-[12px] tracking-[0.2em] text-white/50 uppercase font-light">
          {finalProducts.length} Premium Luxury Pieces Curated For Distinction
        </p>
        {searchQuery && (
          <p className="text-[14px] text-[#D4AF37] font-light mt-3">
            Search results for: "{searchQuery}"
          </p>
        )}
      </div>

      {/* Toolbar */}
      <div className="flex justify-between items-center border-t border-b border-white/5 py-4 mb-8 text-[13px] tracking-wider uppercase font-medium">
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="flex items-center gap-2 text-white hover:text-[#D4AF37] transition-colors"
        >
          <SlidersHorizontal size={16} />
          <span>Filters</span>
        </button>

        <div className="flex items-center gap-3">
          <ArrowUpDown size={15} className="text-white/40" />
          <select
            value={activeSort}
            onChange={(e) => updateParam('sort', e.target.value)}
            className="bg-[#1E1E1E] text-white border border-white/10 px-4 py-2 rounded-[8px] focus:border-[#D4AF37] outline-none text-[12px] tracking-wide"
          >
            <option value="Newest">Newest Releases</option>
            <option value="Price Low to High">Price: Low to High</option>
            <option value="Price High to Low">Price: High to Low</option>
            <option value="Best Selling">Bestsellers</option>
            <option value="Highest Rated">Highest Rated</option>
          </select>
        </div>
      </div>

      <div className="flex gap-10 relative">
        {/* Filter Sidebar - Desktop & Slide-out for Mobile */}
        <div
          className={`fixed inset-y-0 left-0 w-80 bg-[#0D0D0D] border-r border-white/5 z-[120] p-8 overflow-y-auto transition-transform duration-300 transform lg:relative lg:translate-x-0 lg:z-0 lg:p-0 lg:w-64 ${
            isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex lg:hidden justify-between items-center pb-6 mb-6 border-b border-white/5">
            <h3 className="font-serif text-lg text-white uppercase tracking-wider">Refine Vault</h3>
            <button onClick={() => setIsSidebarOpen(false)} className="text-white/60 hover:text-white">
              <X size={20} />
            </button>
          </div>

          <div className="space-y-8 text-[13px]">
            {/* Gender Filter */}
            <div>
              <span className="text-[11px] tracking-widest text-[#D4AF37] uppercase block mb-3 font-semibold">Gender</span>
              <div className="flex flex-col gap-2.5">
                {['All', 'Women', 'Men', 'Unisex'].map((g) => (
                  <button
                    key={g}
                    onClick={() => updateParam('gender', g)}
                    className={`text-left hover:text-white transition-all ${
                      activeGender === g ? 'text-white font-bold pl-2 border-l-2 border-[#D4AF37]' : 'text-white/50 pl-0'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <span className="text-[11px] tracking-widest text-[#D4AF37] uppercase block mb-3 font-semibold">Category</span>
              <div className="flex flex-col gap-2.5">
                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => updateParam('category', c)}
                    className={`text-left hover:text-white transition-all ${
                      activeCategory === c ? 'text-white font-bold pl-2 border-l-2 border-[#D4AF37]' : 'text-white/50 pl-0'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Brand Filter */}
            <div>
              <span className="text-[11px] tracking-widest text-[#D4AF37] uppercase block mb-3 font-semibold">Designer House</span>
              <div className="flex flex-col gap-2.5">
                {brands.map((b) => (
                  <button
                    key={b}
                    onClick={() => updateParam('brand', b)}
                    className={`text-left hover:text-white transition-all ${
                      activeBrand === b ? 'text-white font-bold pl-2 border-l-2 border-[#D4AF37]' : 'text-white/50 pl-0'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes Filter */}
            <div>
              <span className="text-[11px] tracking-widest text-[#D4AF37] uppercase block mb-3 font-semibold">Size</span>
              <div className="flex flex-wrap gap-2">
                {sizes.slice(0, 10).map((sz) => (
                  <button
                    key={sz}
                    onClick={() => updateParam('size', sz)}
                    className={`px-3 py-1.5 border rounded-md text-[11px] tracking-wide transition-all ${
                      activeSize === sz
                        ? 'border-white text-white bg-white/10 font-medium'
                        : 'border-white/10 text-white/50 hover:border-white/30'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={clearAllFilters}
              className="w-full btn btn-secondary py-2.5 text-[11px] tracking-widest"
            >
              Clear All Filters
            </button>
          </div>
        </div>

        {/* Backdrop overlay for mobile menu */}
        {isSidebarOpen && (
          <div
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 z-[110] lg:hidden"
          />
        )}

        {/* Product Grid Area */}
        <div className="flex-grow">
          {localLoading ? (
            // Skeleton screens
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-[#1E1E1E] rounded-[16px] overflow-hidden border border-white/5 p-5 space-y-4">
                  <div className="aspect-[3/4] skeleton w-full" />
                  <div className="h-4 skeleton w-1/4" />
                  <div className="h-6 skeleton w-3/4" />
                  <div className="h-4 skeleton w-1/2 mt-4" />
                </div>
              ))}
            </div>
          ) : currentItems.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade">
                {currentItems.map((product) => (
                  <ProductCard
                    key={product.productId}
                    product={product}
                    onQuickView={setSelectedQuickViewProduct}
                  />
                ))}
              </div>

              {/* Pagination controls */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-6 mt-16 text-white text-[13px] tracking-widest uppercase">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="p-2 border border-white/10 rounded-full hover:border-[#D4AF37] hover:text-[#D4AF37] disabled:opacity-35 disabled:cursor-not-allowed transition-all"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <span>
                    PAGE {currentPage} OF {totalPages}
                  </span>
                  <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="p-2 border border-white/10 rounded-full hover:border-[#D4AF37] hover:text-[#D4AF37] disabled:opacity-35 disabled:cursor-not-allowed transition-all"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </>
          ) : (
            // Empty state
            <div className="flex flex-col items-center justify-center text-center py-24 px-6 animate-fade">
              <span className="font-serif text-2xl text-white/50 mb-3 uppercase tracking-wide">
                No items match your curation.
              </span>
              <p className="text-[12px] text-white/30 uppercase tracking-widest max-w-sm mb-8">
                Try clearing active filters or modifying search terms.
              </p>
              <button onClick={clearAllFilters} className="btn btn-gold px-8 py-3 text-[12px] tracking-widest">
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Quick View Modal Overlay */}
      {selectedQuickViewProduct && (
        <QuickViewModal
          product={selectedQuickViewProduct}
          onClose={() => setSelectedQuickViewProduct(null)}
        />
      )}
    </div>
  );
};
export default ProductsPage;
