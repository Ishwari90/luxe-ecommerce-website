import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../../context/AppContext';
import { ShoppingBag, Heart, User as UserIcon, Search, Menu, X, LogOut, ShieldAlert } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { currentUser, logout, cart, wishlist, products } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Scroll logic for navbar background transition
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleQuickSearch = (term: string) => {
    navigate(`/products?search=${encodeURIComponent(term)}`);
    setIsSearchOpen(false);
  };

  const activeCartCount = cart?.quantity || 0;
  const wishlistCount = wishlist.length;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0D0D0D]/90 backdrop-blur-md border-b border-white/5 py-4 shadow-md'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="container flex items-center justify-between">
          {/* Left: Navigation links */}
          <div className="hidden lg:flex items-center gap-8 text-[13px] font-medium tracking-widest uppercase">
            <Link to="/products?gender=Women" className="hover:text-[#D4AF37]">Women</Link>
            <Link to="/products?gender=Men" className="hover:text-[#D4AF37]">Men</Link>
            <Link to="/products?new=true" className="hover:text-[#D4AF37]">New Arrivals</Link>
            <Link to="/products" className="hover:text-[#D4AF37]">Brands</Link>
          </div>

          {/* Center: Brand logo */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-1 text-white hover:text-[#D4AF37]"
            >
              <Menu size={20} />
            </button>
            <Link to="/" className="text-xl md:text-2xl font-serif tracking-[0.2em] font-semibold text-white">
              MAISON LUXE
            </Link>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-4 md:gap-6 text-white">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-1 hover:text-[#D4AF37] transition-colors"
              aria-label="Search"
            >
              <Search size={19} />
            </button>

            {/* Wishlist Link */}
            <Link to="/wishlist" className="p-1 hover:text-[#D4AF37] transition-colors relative" aria-label="Wishlist">
              <Heart size={19} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-[#0D0D0D] text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center animate-fade">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Link */}
            <Link to="/cart" className="p-1 hover:text-[#D4AF37] transition-colors relative" aria-label="Shopping Bag">
              <ShoppingBag size={19} />
              {activeCartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-white text-[#0D0D0D] text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center animate-fade">
                  {activeCartCount}
                </span>
              )}
            </Link>

            {/* Account Icon / Dropdown */}
            <div className="relative" ref={dropdownRef}>
              {currentUser ? (
                <button
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="flex items-center gap-2 p-1 hover:text-[#D4AF37] transition-colors"
                >
                  <img
                    src={currentUser.profileImage}
                    alt={currentUser.firstName}
                    className="w-5 h-5 rounded-full object-cover border border-white/20"
                  />
                  <span className="hidden md:inline text-[12px] tracking-wider font-medium">
                    {currentUser.firstName}
                  </span>
                </button>
              ) : (
                <Link to="/profile" className="p-1 hover:text-[#D4AF37] transition-colors" aria-label="Profile">
                  <UserIcon size={19} />
                </Link>
              )}

              {/* Profile Dropdown */}
              {isProfileDropdownOpen && currentUser && (
                <div className="absolute right-0 mt-3 w-52 bg-[#1E1E1E] border border-white/5 rounded-lg shadow-xl py-2 z-50 animate-fade">
                  <div className="px-4 py-2 border-b border-white/5">
                    <p className="text-[12px] text-white/50">Signed in as</p>
                    <p className="text-[13px] font-medium text-white truncate">{currentUser.email}</p>
                  </div>
                  <Link
                    to="/profile"
                    onClick={() => setIsProfileDropdownOpen(false)}
                    className="block px-4 py-2 text-[13px] hover:bg-white/5 hover:text-[#D4AF37]"
                  >
                    My Profile
                  </Link>
                  <Link
                    to="/orders"
                    onClick={() => setIsProfileDropdownOpen(false)}
                    className="block px-4 py-2 text-[13px] hover:bg-white/5 hover:text-[#D4AF37]"
                  >
                    Track Orders
                  </Link>
                  {currentUser.email === 'admin@luxury.com' && (
                    <Link
                      to="/admin"
                      onClick={() => setIsProfileDropdownOpen(false)}
                      className="block px-4 py-2 text-[13px] text-[#D4AF37] hover:bg-white/5 flex items-center gap-2 font-medium"
                    >
                      <ShieldAlert size={14} />
                      Admin Control
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      logout();
                      setIsProfileDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-[13px] text-red-400 hover:bg-white/5 flex items-center gap-2 border-t border-white/5 mt-1"
                  >
                    <LogOut size={14} />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Slide-out Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] animate-fade flex flex-col justify-start">
          <div className="bg-[#0D0D0D] py-12 px-6 border-b border-white/5">
            <div className="container relative">
              <button
                onClick={() => setIsSearchOpen(false)}
                className="absolute right-0 top-0 p-2 text-white/60 hover:text-white"
              >
                <X size={24} />
              </button>

              <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto mt-6">
                <h2 className="font-serif text-2xl tracking-widest text-center mb-8">DISCOVER THE COLLECTION</h2>
                <div className="relative flex items-center border-b-2 border-white/20 focus-within:border-[#D4AF37] transition-all py-3">
                  <input
                    type="text"
                    placeholder="Search Haute Couture, Leather Goods, Timepieces..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent border-none text-white placeholder-white/30 text-lg outline-none pr-12 font-light"
                    autoFocus
                  />
                  <button type="submit" className="absolute right-0 text-white/50 hover:text-[#D4AF37]">
                    <Search size={22} />
                  </button>
                </div>
              </form>

              <div className="max-w-2xl mx-auto mt-10">
                <p className="text-[12px] tracking-widest text-white/40 uppercase mb-4">Suggested Searches</p>
                <div className="flex flex-wrap gap-3">
                  {['Trench Coat', 'Gown', 'Watch', 'Handbag', 'Loafers', 'Cashmere'].map((term) => (
                    <button
                      key={term}
                      onClick={() => handleQuickSearch(term)}
                      className="px-4 py-2 bg-[#1E1E1E] text-white/80 hover:text-[#0D0D0D] hover:bg-[#D4AF37] text-[13px] rounded-full transition-all border border-white/5"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="flex-grow" onClick={() => setIsSearchOpen(false)} />
        </div>
      )}

      {/* Mobile Drawer Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/90 z-[100] animate-fade lg:hidden flex flex-col">
          <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <span className="text-lg font-serif tracking-[0.2em] font-semibold text-white">MAISON LUXE</span>
            <button onClick={() => setIsMobileMenuOpen(false)} className="text-white hover:text-[#D4AF37]">
              <X size={24} />
            </button>
          </div>
          <div className="flex flex-col gap-6 p-8 text-lg font-serif tracking-widest uppercase flex-grow">
            <Link to="/products?gender=Women" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#D4AF37] border-b border-white/5 pb-3">Women</Link>
            <Link to="/products?gender=Men" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#D4AF37] border-b border-white/5 pb-3">Men</Link>
            <Link to="/products?new=true" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#D4AF37] border-b border-white/5 pb-3">New Arrivals</Link>
            <Link to="/products" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#D4AF37] border-b border-white/5 pb-3">Brands</Link>
            <Link to="/wishlist" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#D4AF37] border-b border-white/5 pb-3">My Wishlist</Link>
            <Link to="/cart" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#D4AF37] border-b border-white/5 pb-3">Shopping Bag</Link>
            <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#D4AF37]">Account Dashboard</Link>
          </div>
          <div className="p-8 border-t border-white/5 text-[11px] tracking-wider text-white/40 text-center">
            © 2026 MAISON LUXE. ALL RIGHTS RESERVED.
          </div>
        </div>
      )}
    </>
  );
};
export default Navbar;
