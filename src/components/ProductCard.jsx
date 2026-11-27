import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Download, Star, ExternalLink, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function ProductCard({ product }) {
  const { isInWishlist, toggleWishlist, buyOnGumroad } = useShop();
  if (!product) return null;
  const wishlisted = isInWishlist(product.id);

  return (
    <div className="group bg-white rounded-3xl border border-[#FCE7ED] hover:border-[#E8A6B8] p-4 shadow-card hover:shadow-luxury transition-all duration-300 flex flex-col justify-between relative overflow-hidden">
      
      {/* Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5 items-start">
        {product.badge === 'Bestseller' && (
          <div className="gold-ribbon-tag text-[11px] font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
            <span>★ Bestseller</span>
          </div>
        )}
        {product.badge === 'New' && (
          <div className="bg-[#D94D7D] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-sm">
            New
          </div>
        )}
        {product.badge === 'Popular' && (
          <div className="bg-[#D94D7D] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-sm">
            Popular
          </div>
        )}
        {product.badge === 'Best Value' && (
          <div className="bg-[#8B6258] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-sm">
            Best Value
          </div>
        )}
        {product.badge === 'Bundle Deal' && (
          <div className="bg-[#D94D7D] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-sm">
            Bundle Deal
          </div>
        )}
      </div>

      {/* Pages pill (e.g. 40 Pages) */}
      {product.pages && (
        <div className="absolute top-4 right-14 z-10 bg-[#D94D7D] text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-xs">
          {product.pages} Pages
        </div>
      )}

      {/* Wishlist Button */}
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleWishlist(product.id);
        }}
        className={`absolute top-4 right-4 z-10 p-2 rounded-full backdrop-blur-md transition-all shadow-xs ${
          wishlisted
            ? 'bg-[#FCE7ED] text-[#D94D7D]'
            : 'bg-white/80 hover:bg-[#FCE7ED] text-[#8B6258] hover:text-[#D94D7D]'
        }`}
        title={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        aria-label="Wishlist"
      >
        <Heart className={`w-4 h-4 ${wishlisted ? 'fill-[#D94D7D]' : ''}`} />
      </button>

      {/* Card Image */}
      <Link to={`/product/${product.id}`} className="block relative overflow-hidden rounded-2xl mb-4 bg-[#FAF4ED] aspect-[4/3]">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-3">
          <span className="text-xs bg-white/95 text-[#D94D7D] font-semibold px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
            Quick Preview <ArrowRight className="w-3 h-3" />
          </span>
        </div>
      </Link>

      {/* Card Details */}
      <div className="space-y-2 flex-1 flex flex-col justify-between">
        <div>
          <Link to={`/product/${product.id}`}>
            <h3 className="font-playfair text-lg font-bold text-[#4A322C] group-hover:text-[#D94D7D] transition-colors line-clamp-1">
              {product.title}
            </h3>
          </Link>
          <p className="text-xs text-[#8B6258] line-clamp-1 mt-0.5">
            {product.subtitle || `${product.categoryName} • ${product.pages} Pages`}
          </p>
        </div>

        {/* Format & Download notice badge */}
        <div className="inline-flex items-center gap-1.5 text-[11px] text-[#D94D7D] bg-[#FCE7ED] px-2.5 py-1 rounded-lg font-medium self-start">
          <Download className="w-3 h-3" />
          <span>{product.fileFormat || 'Digital Recipe (PDF)'}</span>
        </div>

        {/* Price & Rating */}
        <div className="pt-2 flex items-baseline justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-playfair text-2xl font-bold text-[#D94D7D]">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#A7837A] line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1 text-xs text-[#E5B869] font-medium">
            <Star className="w-3.5 h-3.5 fill-[#E5B869]" />
            <span className="text-[#4A322C] font-semibold">{product.rating}</span>
            <span className="text-[#A7837A]">({product.reviewCount})</span>
          </div>
        </div>

        {/* Action Button: Styled like Add to Cart, but smoothly buys/redirects to Gumroad! */}
        <div className="pt-2">
          <button
            onClick={() => buyOnGumroad(product)}
            className="w-full btn-pink-gradient py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 group/btn"
          >
            <ShoppingBag className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
            <span>Buy on Gumroad</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </button>
        </div>
      </div>

    </div>
  );
}
