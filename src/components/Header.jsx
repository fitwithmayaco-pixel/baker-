import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Search, 
  Heart, 
  User, 
  ShoppingBag, 
  Menu, 
  X, 
  Sparkles, 
  ChefHat, 
  LogOut, 
  ShieldCheck, 
  ChevronDown 
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const { wishlist, setSearchOpen, setSearchQuery, products } = useShop();
  const { user, profile, isAdmin, signOut } = useAuth();
  const [localSearch, setLocalSearch] = useState('');

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Recipes', path: '/recipes' },
    { name: 'About Us', path: '/about' },
    { name: 'Blog', path: '/recipes' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (localSearch.trim()) {
      setSearchQuery(localSearch.trim());
      navigate(`/shop?search=${encodeURIComponent(localSearch.trim())}`);
      setLocalSearch('');
    }
  };

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const handleLogout = async () => {
    setUserDropdownOpen(false);
    await signOut();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#FCE7ED] shadow-xs transition-all">
      {/* Announcement Bar */}
      <div className="bg-gradient-to-r from-[#D94D7D] via-[#E85B88] to-[#C03668] text-white text-xs md:text-sm font-medium py-2 px-4 text-center tracking-wide flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-pink-200 animate-pulse" />
        <span>✨ Instant Download | Step-by-Step Recipes | Beginner Friendly | Digital Cookbooks 🤍</span>
        <Sparkles className="w-3.5 h-3.5 text-pink-200 animate-pulse" />
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-2.5 group shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FCE7ED] border border-[#E8A6B8] flex items-center justify-center text-[#D94D7D] group-hover:scale-105 transition-transform shadow-xs shrink-0">
              <ChefHat className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.8]" />
            </div>
            <div className="flex flex-col">
              <span className="font-script text-2xl sm:text-3xl font-bold text-[#D94D7D] leading-none tracking-wide whitespace-nowrap">
                Sweet Oven Studio
              </span>
              <span className="text-[9px] sm:text-[10px] uppercase font-poppins tracking-[0.15em] sm:tracking-[0.25em] text-[#8B6258] mt-0.5 whitespace-nowrap hidden sm:block">
                Every Recipe Has a Little Magic
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-0.5 lg:space-x-1.5 xl:space-x-2 shrink-0">
            {navLinks.map((link, idx) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={idx}
                  to={link.path}
                  className={`whitespace-nowrap px-2.5 lg:px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-medium transition-all shrink-0 ${
                    active
                      ? 'bg-[#FCE7ED] text-[#D94D7D] font-semibold shadow-xs'
                      : 'text-[#4A322C] hover:text-[#D94D7D] hover:bg-[#FAF4ED]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            {/* Quick Admin Navigation Badge if logged in as Admin */}
            {isAdmin && (
              <Link
                to="/admin"
                className="whitespace-nowrap btn-pink-gradient px-3.5 lg:px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 ml-1 lg:ml-2 shadow-soft-pink hover:scale-105 transition-all text-white border border-pink-200/40 shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5 text-pink-100" />
                <span>Admin Studio</span>
              </Link>
            )}
          </nav>

          {/* Search bar & Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Inline search box */}
            <form onSubmit={handleSearchSubmit} className="hidden lg:flex items-center relative">
              <input
                type="text"
                placeholder="Search recipes, cookbooks..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                className="w-48 xl:w-56 pl-9 pr-4 py-1.5 text-xs rounded-full bg-[#FAF4ED] border border-[#F5EADB] focus:outline-none focus:border-[#D94D7D] focus:bg-white text-[#4A322C] transition-all placeholder:text-[#A7837A]"
              />
              <Search className="w-4 h-4 text-[#A7837A] absolute left-3 pointer-events-none" />
            </form>

            {/* Mobile search button */}
            <button
              onClick={() => setSearchOpen(true)}
              className="lg:hidden p-2 rounded-full text-[#4A322C] hover:text-[#D94D7D] hover:bg-[#FCE7ED] transition-colors"
              title="Search"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist Link with Badge */}
            <Link
              to="/wishlist"
              className="p-2 rounded-full text-[#4A322C] hover:text-[#D94D7D] hover:bg-[#FCE7ED] transition-colors relative"
              title="Wishlist"
              aria-label="Wishlist"
            >
              <Heart className={`w-5 h-5 ${wishlist.length > 0 ? 'fill-[#D94D7D] text-[#D94D7D]' : ''}`} />
              {wishlist.length > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-[#D94D7D] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Direct Shop Link with item count */}
            <Link
              to="/shop"
              className="p-2 rounded-full text-[#4A322C] hover:text-[#D94D7D] hover:bg-[#FCE7ED] transition-colors relative"
              title="Shop Collection"
              aria-label="Shop"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute top-0.5 right-0.5 bg-[#D94D7D] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                {products.length}
              </span>
            </Link>

            {/* User Account / Auth Dropdown */}
            <div className="relative">
              {user ? (
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-1.5 p-1.5 rounded-full border border-[#E8A6B8] bg-[#FAF4ED] text-[#D94D7D] hover:border-[#D94D7D] hover:bg-[#FCE7ED] transition-all relative shadow-2xs"
                  title={user.email}
                >
                  <div className="relative">
                    <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center font-bold text-xs text-[#D94D7D] shadow-2xs border border-[#FCE7ED]">
                      {user.email ? user.email.charAt(0).toUpperCase() : 'U'}
                    </div>
                    {isAdmin && (
                      <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#D94D7D] text-white rounded-full flex items-center justify-center text-[8px] font-bold shadow-xs">
                        ★
                      </span>
                    )}
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 mr-0.5 text-[#8B6258]" />
                </button>
              ) : (
                <Link
                  to="/login"
                  className="p-2 rounded-full text-[#4A322C] hover:text-[#D94D7D] hover:bg-[#FCE7ED] transition-colors flex items-center gap-1"
                  title="Sign In / Register"
                  aria-label="Sign In"
                >
                  <User className="w-5 h-5" />
                </Link>
              )}

              {/* User Dropdown Menu */}
              {userDropdownOpen && user && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-3xl shadow-xl border border-[#FCE7ED] py-2.5 z-50 animate-fadeIn text-xs">
                  <div className="px-4 py-2.5 border-b border-[#FAF4ED]">
                    <p className="font-bold text-[#4A322C] truncate">
                      {profile?.full_name || user.email?.split('@')[0]}
                    </p>
                    <p className="text-[#A7837A] truncate">{user.email}</p>
                    <div className="mt-1.5 flex items-center gap-1">
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider bg-[#FCE7ED] text-[#D94D7D] border border-[#E8A6B8]/50">
                        Role: {profile?.role || 'customer'}
                      </span>
                    </div>
                  </div>

                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center justify-between mx-2 my-1 px-3.5 py-2.5 rounded-2xl bg-gradient-to-r from-[#FCE7ED] to-[#FFFDF9] text-[#D94D7D] font-bold border border-[#E8A6B8]/60 hover:bg-[#FCE7ED] transition-all group"
                    >
                      <div className="flex items-center gap-2">
                        <ChefHat className="w-4 h-4 text-[#D94D7D] group-hover:scale-110 transition-transform" />
                        <span>Admin Dashboard</span>
                      </div>
                      <span className="text-[10px] bg-[#D94D7D] text-white px-2 py-0.5 rounded-full font-semibold shadow-xs">
                        Studio
                      </span>
                    </Link>
                  )}

                  <Link
                    to="/wishlist"
                    onClick={() => setUserDropdownOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-[#4A322C] hover:bg-[#FAF4ED]"
                  >
                    <Heart className="w-4 h-4 text-[#D94D7D]" />
                    <span>My Wishlist ({wishlist.length})</span>
                  </Link>

                  <div className="border-t border-[#FAF4ED] pt-1 mt-1">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2 text-rose-600 hover:bg-rose-50 text-left font-medium"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-full text-[#4A322C] hover:text-[#D94D7D] hover:bg-[#FCE7ED] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#FCE7ED] px-4 pt-3 pb-6 space-y-3 shadow-lg animate-fadeIn">
          <form onSubmit={handleSearchSubmit} className="flex items-center relative mb-3">
            <input
              type="text"
              placeholder="Search recipes, cookbooks..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm rounded-full bg-[#FAF4ED] border border-[#F5EADB] focus:outline-none focus:border-[#D94D7D] text-[#4A322C]"
            />
            <Search className="w-4 h-4 text-[#A7837A] absolute left-3 pointer-events-none" />
          </form>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {navLinks.map((link, idx) => (
              <Link
                key={idx}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`whitespace-nowrap px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors text-center ${
                  isActive(link.path)
                    ? 'bg-[#FCE7ED] text-[#D94D7D] font-semibold shadow-2xs'
                    : 'text-[#4A322C] hover:bg-[#FAF4ED]'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="pt-2 border-t border-[#FCE7ED] flex justify-around">
            <Link
              to="/wishlist"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-1.5 text-xs text-[#4A322C] font-medium py-2 px-3 rounded-lg hover:bg-[#FCE7ED]"
            >
              <Heart className="w-4 h-4 text-[#D94D7D]" />
              Wishlist ({wishlist.length})
            </Link>

            {user ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-xs text-rose-600 font-medium py-2 px-3 rounded-lg hover:bg-rose-50"
              >
                <LogOut className="w-4 h-4" />
                Sign Out ({profile?.role || 'user'})
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-1.5 text-xs text-[#D94D7D] font-semibold py-2 px-3 rounded-lg hover:bg-[#FCE7ED]"
              >
                <User className="w-4 h-4" />
                Sign In
              </Link>
            )}

            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-1.5 text-xs text-[#D94D7D] font-bold py-2 px-3 rounded-xl bg-[#FCE7ED] border border-[#E8A6B8] hover:bg-[#FCE7ED]/80 transition-colors shadow-2xs"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D94D7D]" />
                <span>Admin Studio</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
