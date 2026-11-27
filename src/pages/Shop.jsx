import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Filter, 
  Grid3X3, 
  List, 
  Search, 
  X, 
  Check, 
  SlidersHorizontal,
  Sparkles,
  ShoppingBag,
  Heart,
  Download
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const { products, buyOnGumroad, isInWishlist, toggleWishlist } = useShop();
  const [searchParams, setSearchParams] = useSearchParams();

  // URL query params
  const categoryParam = searchParams.get('category') || 'all';
  const searchParam = searchParams.get('search') || '';

  // Local filter states
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [maxPrice, setMaxPrice] = useState(25);
  const [sortBy, setSortBy] = useState('bestselling');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(searchParam);

  const categoryOptions = [
    { id: 'all', label: 'All Products', count: products.length },
    { id: 'cookbooks', label: 'Cookbooks', count: products.filter(p => p.category === 'cookbooks').length },
    { id: 'cake-recipes', label: 'Cake Recipes', count: products.filter(p => p.category === 'cake-recipes').length },
    { id: 'dessert-recipes', label: 'Dessert Recipes', count: products.filter(p => p.category === 'dessert-recipes').length },
    { id: 'cookies-brownies', label: 'Cookies & Brownies', count: products.filter(p => p.category === 'cookies-brownies').length },
    { id: 'baking-guides', label: 'Baking Guides', count: 2 },
    { id: 'bundle-deals', label: 'Bundle Deals', count: products.filter(p => p.category === 'bundle-deals').length },
  ];

  // Filtering and sorting logic
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Category filter
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }
      // Price filter
      if (product.price > maxPrice) {
        return false;
      }
      // Search term
      if (searchTerm.trim()) {
        const term = searchTerm.toLowerCase();
        const matchesTitle = product.title.toLowerCase().includes(term);
        const matchesCat = product.categoryName.toLowerCase().includes(term);
        const matchesDesc = product.description.toLowerCase().includes(term);
        if (!matchesTitle && !matchesCat && !matchesDesc) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'bestselling') return (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0);
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [products, selectedCategory, maxPrice, sortBy, searchTerm]);

  const handleCategorySelect = (id) => {
    setSelectedCategory(id);
    if (id === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', id);
    }
    setSearchParams(searchParams);
  };

  const handleClearFilters = () => {
    setSelectedCategory('all');
    setMaxPrice(25);
    setSearchTerm('');
    setSortBy('bestselling');
    setSearchParams({});
  };

  return (
    <div className="space-y-10 pb-16">
      
      {/* 1. TOP BANNER (Matching Mockup Image 5) */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#FCE7ED] via-[#FFFDF9] to-[#FAF4ED] border-b border-[#FCE7ED] py-10 md:py-14 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 relative z-10">
          <div className="inline-block">
            <div className="ribbon-banner px-10 py-3 rounded-full inline-flex items-center gap-3 shadow-md">
              <span className="text-white text-xl">🤍</span>
              <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide text-white">
                Shop Our Collection
              </h1>
              <span className="text-white text-xl">🤍</span>
            </div>
          </div>
          <p className="text-sm sm:text-base text-[#8B6258] font-medium tracking-wide">
            Digital Cookbooks • Recipe Guides • Baking Inspiration
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* 2. LEFT SIDEBAR FILTER (Matching Mockup Image 5) */}
          <div className="hidden lg:block lg:col-span-1 space-y-6">
            
            {/* Category Card */}
            <div className="bg-white rounded-3xl border border-[#FCE7ED] p-6 shadow-card space-y-5">
              <div className="flex items-center gap-2 border-b border-[#FAF4ED] pb-3 text-[#4A322C]">
                <span className="text-lg">🧁</span>
                <h3 className="font-playfair text-lg font-bold">Shop by Category</h3>
              </div>

              <div className="space-y-2">
                {categoryOptions.map(cat => {
                  const isChecked = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => handleCategorySelect(cat.id)}
                      className={`w-full flex items-center justify-between p-2 rounded-xl text-xs font-medium transition-colors ${
                        isChecked
                          ? 'bg-[#FCE7ED] text-[#D94D7D] font-bold'
                          : 'text-[#4A322C] hover:bg-[#FAF4ED]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                          isChecked ? 'bg-[#D94D7D] border-[#D94D7D] text-white' : 'border-[#E8A6B8] bg-white'
                        }`}>
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span>{cat.label}</span>
                      </div>
                      <span className="text-[11px] text-[#A7837A]">({cat.count})</span>
                    </button>
                  );
                })}
              </div>

              {/* Price Range */}
              <div className="pt-4 border-t border-[#FAF4ED] space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-[#4A322C]">
                  <span className="flex items-center gap-1.5">
                    🏷️ Price Range
                  </span>
                  <span className="text-[#D94D7D] font-bold">Up to ${maxPrice.toFixed(2)}</span>
                </div>
                
                <input
                  type="range"
                  min="4.99"
                  max="25"
                  step="0.5"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(parseFloat(e.target.value))}
                  className="w-full accent-[#D94D7D] cursor-pointer"
                />

                <div className="flex justify-between text-[11px] text-[#A7837A]">
                  <span>$4.99</span>
                  <span>$19.99+</span>
                </div>
              </div>

              {/* Reset filter button */}
              {(selectedCategory !== 'all' || maxPrice < 25 || searchTerm) && (
                <button
                  onClick={handleClearFilters}
                  className="w-full py-2 text-xs font-semibold text-[#D94D7D] hover:underline flex items-center justify-center gap-1"
                >
                  <X className="w-3.5 h-3.5" /> Clear All Filters
                </button>
              )}
            </div>

            {/* Instant Download Trust Banner */}
            <div className="bg-[#FAF4ED] rounded-3xl p-5 border border-[#F5EADB] space-y-2 text-center">
              <Download className="w-6 h-6 text-[#D94D7D] mx-auto" />
              <p className="text-xs font-bold text-[#4A322C]">Instant PDF Download</p>
              <p className="text-[11px] text-[#8B6258] leading-relaxed">
                All recipes and cookbooks are delivered immediately to your email after Gumroad checkout.
              </p>
            </div>

          </div>

          {/* 3. MAIN PRODUCT GRID (Matching Mockup Image 5) */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Top Toolbar */}
            <div className="bg-white rounded-2xl border border-[#FCE7ED] p-4 shadow-card flex flex-col sm:flex-row items-center justify-between gap-4">
              
              <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
                <h2 className="font-playfair text-xl font-bold text-[#4A322C]">
                  All Products <span className="text-sm font-normal text-[#8B6258]">({filteredProducts.length})</span>
                </h2>

                {/* Mobile Filter Toggle */}
                <button
                  onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
                  className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF4ED] text-xs font-semibold text-[#D94D7D] border border-[#FCE7ED]"
                >
                  <Filter className="w-3.5 h-3.5" />
                  <span>Filters</span>
                </button>
              </div>

              {/* Right tools: Sorting & View toggles */}
              <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-[#8B6258] hidden sm:inline">Sort By:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-[#FAF4ED] border border-[#F5EADB] text-[#4A322C] text-xs font-medium rounded-xl px-3 py-1.5 focus:outline-none focus:border-[#D94D7D]"
                  >
                    <option value="bestselling">Best Selling</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>

                {/* Grid / List view toggle */}
                <div className="flex items-center border border-[#F5EADB] rounded-xl overflow-hidden bg-[#FAF4ED]">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-1.5 ${viewMode === 'grid' ? 'bg-[#D94D7D] text-white' : 'text-[#8B6258]'}`}
                    title="Grid View"
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-1.5 ${viewMode === 'list' ? 'bg-[#D94D7D] text-white' : 'text-[#8B6258]'}`}
                    title="List View"
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>

              </div>

            </div>

            {/* Mobile Filter Drawer */}
            {mobileFilterOpen && (
              <div className="lg:hidden bg-white p-5 rounded-2xl border border-[#FCE7ED] shadow-md space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between border-b border-[#FAF4ED] pb-2">
                  <span className="font-bold text-sm text-[#4A322C]">Filter Categories</span>
                  <button onClick={() => setMobileFilterOpen(false)}>
                    <X className="w-4 h-4 text-[#8B6258]" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {categoryOptions.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        handleCategorySelect(cat.id);
                        setMobileFilterOpen(false);
                      }}
                      className={`text-left text-xs p-2 rounded-xl ${
                        selectedCategory === cat.id
                          ? 'bg-[#FCE7ED] text-[#D94D7D] font-bold'
                          : 'bg-[#FAF4ED] text-[#4A322C]'
                      }`}
                    >
                      {cat.label} ({cat.count})
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Product Grid / List */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-[#FCE7ED] space-y-4">
                <p className="text-base text-[#4A322C] font-semibold">No products match your current filters.</p>
                <button
                  onClick={handleClearFilters}
                  className="btn-pink-gradient px-6 py-2 rounded-full text-xs font-semibold"
                >
                  Reset All Filters
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              /* List View Mode */
              <div className="space-y-4">
                {filteredProducts.map(product => (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl border border-[#FCE7ED] p-4 shadow-card hover:shadow-luxury transition-all flex flex-col sm:flex-row items-center gap-6"
                  >
                    <img
                      src={product.image || ''}
                      alt={product.title || 'Product'}
                      className="w-full sm:w-44 h-44 object-cover rounded-xl bg-[#FAF4ED]"
                    />
                    <div className="flex-1 space-y-2 text-center sm:text-left">
                      <div className="flex items-center gap-2 justify-center sm:justify-start">
                        <span className="text-xs font-bold text-[#D94D7D] uppercase tracking-wider">
                          {product.categoryName}
                        </span>
                        {product.badge && (
                          <span className="text-[10px] bg-[#FCE7ED] text-[#D94D7D] font-bold px-2 py-0.5 rounded-full">
                            {product.badge}
                          </span>
                        )}
                      </div>
                      <h3 className="font-playfair text-xl font-bold text-[#4A322C]">
                        {product.title}
                      </h3>
                      <p className="text-xs text-[#8B6258] line-clamp-2">
                        {product.description}
                      </p>
                      <div className="text-xs text-[#D94D7D] font-medium flex items-center gap-1 justify-center sm:justify-start">
                        <Download className="w-3.5 h-3.5" />
                        <span>{product.fileFormat} • {product.pages} Pages</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-center sm:items-end gap-2 shrink-0">
                      <span className="font-playfair text-2xl font-bold text-[#D94D7D]">
                        ${product.price.toFixed(2)}
                      </span>
                      <button
                        onClick={() => buyOnGumroad(product)}
                        className="btn-pink-gradient px-6 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>Buy on Gumroad</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

        </div>
      </div>

    </div>
  );
}
