import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, ArrowRight, Trash2, Download } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';

export default function Wishlist() {
  const { wishlist, products, toggleWishlist, buyOnGumroad } = useShop();

  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="space-y-12 pb-20">
      
      {/* Top Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#FCE7ED] via-[#FFFDF9] to-[#FAF4ED] border-b border-[#FCE7ED] py-12 md:py-16 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 relative z-10">
          <div className="inline-block">
            <div className="ribbon-banner px-10 py-3 rounded-full inline-flex items-center gap-3 shadow-md">
              <span className="text-white text-xl">🤍</span>
              <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide text-white">
                My Saved Wishlist
              </h1>
              <span className="text-white text-xl">🤍</span>
            </div>
          </div>
          <p className="text-sm sm:text-base text-[#8B6258] font-medium tracking-wide">
            Your favorite digital cookbooks, recipe cards & baking guides saved for later.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {wishlistedProducts.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-[#FCE7ED] max-w-md mx-auto space-y-4 shadow-card">
            <div className="w-16 h-16 rounded-full bg-[#FAF4ED] text-[#D94D7D] flex items-center justify-center mx-auto">
              <Heart className="w-8 h-8 stroke-[1.5]" />
            </div>
            <h3 className="font-playfair text-2xl font-bold text-[#4A322C]">Your Wishlist is Empty</h3>
            <p className="text-xs sm:text-sm text-[#8B6258] leading-relaxed">
              Explore our luxury collection of digital cookbooks and tap the heart icon on any product to save it here!
            </p>
            <div className="pt-2">
              <Link
                to="/shop"
                className="btn-pink-gradient px-8 py-3 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Explore Shop Collection</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-[#FAF4ED] pb-3">
              <p className="text-sm font-bold text-[#4A322C]">
                Saved Items ({wishlistedProducts.length})
              </p>
              <Link to="/shop" className="text-xs font-semibold text-[#D94D7D] hover:underline flex items-center gap-1">
                Continue Shopping <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {wishlistedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
