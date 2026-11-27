import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Heart, 
  ShoppingBag, 
  Download, 
  Star, 
  CheckCircle2, 
  BookOpen, 
  Printer, 
  ChefHat, 
  ArrowLeft, 
  ExternalLink, 
  ShieldCheck, 
  Clock, 
  FileText,
  Share2
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products = [], buyOnGumroad, isInWishlist, toggleWishlist, showToast } = useShop();

  const product = (products && products.length > 0)
    ? (products.find(p => p && p.id === id) || products[0])
    : null;

  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState('description'); // 'description', 'download', 'reviews'

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center space-y-5">
        <div className="w-16 h-16 mx-auto rounded-full bg-[#FCE7ED] flex items-center justify-center text-3xl">
          🧁
        </div>
        <h2 className="font-playfair text-3xl font-bold text-[#4A322C]">Guide Not Found</h2>
        <p className="text-[#8B6258] text-sm max-w-md mx-auto">
          The requested baking master guide or digital cookbook is currently unavailable.
        </p>
        <Link to="/shop" className="inline-block btn-pink-gradient px-8 py-3 rounded-full text-xs font-semibold shadow-soft-pink">
          Browse All Products
        </Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);

  // Gallery items (Ensure cover image is first, followed by optional detail images)
  const additionalImages = Array.isArray(product.gallery)
    ? product.gallery.filter(Boolean)
    : [];

  const gallery = product.image
    ? [product.image, ...additionalImages.filter(img => img !== product.image)]
    : additionalImages;

  const currentImage = gallery[activeImage] || gallery[0] || product.image || '';

  const relatedProducts = (products || [])
    .filter(p => p && p.id !== product.id && (p.category === product.category || p.featured))
    .slice(0, 4);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.title,
        text: product.description,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Link copied to clipboard! 📋', 'success');
    }
  };

  return (
    <div className="space-y-12 pb-20">
      
      {/* 1. BREADCRUMBS & TOP BAR */}
      <div className="bg-[#FAF4ED] border-b border-[#FCE7ED] py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs text-[#8B6258]">
          <nav className="flex items-center gap-2">
            <Link to="/" className="hover:text-[#D94D7D]">Home</Link>
            <span>/</span>
            <Link to="/shop" className="hover:text-[#D94D7D]">Shop</Link>
            <span>/</span>
            <span className="font-semibold text-[#4A322C] truncate max-w-[200px] sm:max-w-xs">
              {product.title}
            </span>
          </nav>
          
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1 text-xs text-[#D94D7D] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 2. MAIN PRODUCT HERO LAYOUT (Matching Mockup Image 7) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: 3D Mockup & Image Gallery (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Main Stage */}
            <div className="relative rounded-3xl overflow-hidden border-2 border-[#FCE7ED] bg-[#FAF4ED] shadow-card aspect-[4/3] flex items-center justify-center p-4">
              
              {product.badge && (
                <div className="absolute top-4 left-4 z-10 gold-ribbon-tag text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  ★ {product.badge}
                </div>
              )}

              {product.pages && (
                <div className="absolute top-4 right-4 z-10 bg-[#D94D7D] text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  {product.pages} Pages
                </div>
              )}

              <img
                src={currentImage}
                alt={product.title}
                className="w-full h-full object-cover rounded-2xl shadow-md transition-all duration-300"
              />
            </div>

            {/* Thumbnail Strip */}
            {gallery.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`w-20 h-20 rounded-2xl overflow-hidden border-2 shrink-0 transition-all ${
                      activeImage === idx
                        ? 'border-[#D94D7D] shadow-md scale-105'
                        : 'border-[#FCE7ED] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Guarantee badge */}
            <div className="bg-[#FAF4ED] rounded-2xl p-4 border border-[#F5EADB] flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-[#D94D7D] shrink-0" />
              <div className="text-xs">
                <span className="font-bold text-[#4A322C] block">Instant Secure Delivery</span>
                <span className="text-[#8B6258]">Gumroad verified purchase with 256-bit SSL encryption.</span>
              </div>
            </div>

          </div>


          {/* CENTER: Title, Price, Description, Gumroad Button (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#D94D7D]">
                {product.categoryName}
              </span>
              <h1 className="font-playfair text-2xl sm:text-3xl font-extrabold text-[#4A322C] leading-snug">
                {product.title}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 pt-1">
                <div className="flex items-center text-[#E5B869]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#E5B869]" />
                  ))}
                </div>
                <span className="text-xs font-semibold text-[#4A322C]">({product.reviewCount} Reviews)</span>
              </div>
            </div>

            {/* Price & Format */}
            <div className="flex items-center justify-between p-3.5 bg-[#FAF4ED] rounded-2xl border border-[#F5EADB]">
              <div className="flex items-baseline gap-2">
                <span className="font-playfair text-3xl font-bold text-[#D94D7D]">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-[#A7837A] line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
              <div className="text-xs font-medium text-[#D94D7D] bg-[#FCE7ED] px-3 py-1 rounded-full flex items-center gap-1">
                <Download className="w-3.5 h-3.5" />
                <span>{product.fileFormat || 'Digital Download (PDF)'}</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-[#8B6258] leading-relaxed">
              {product.description}
            </p>

            {/* Gumroad Action Button & Wishlist matching Mockup */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => buyOnGumroad(product)}
                  className="flex-1 btn-pink-gradient py-3.5 px-6 rounded-2xl text-sm font-semibold flex items-center justify-center gap-2.5 shadow-soft-pink"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>Buy on Gumroad</span>
                  <ExternalLink className="w-4 h-4 opacity-80" />
                </button>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-3.5 rounded-2xl border transition-all ${
                    wishlisted
                      ? 'bg-[#FCE7ED] border-[#E8A6B8] text-[#D94D7D]'
                      : 'bg-white border-[#FCE7ED] text-[#8B6258] hover:text-[#D94D7D]'
                  }`}
                  title={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                >
                  <Heart className={`w-5 h-5 ${wishlisted ? 'fill-[#D94D7D]' : ''}`} />
                </button>

                <button
                  onClick={handleShare}
                  className="p-3.5 rounded-2xl border border-[#FCE7ED] bg-white text-[#8B6258] hover:text-[#D94D7D]"
                  title="Share"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>

              <p className="text-[11px] text-[#A7837A] text-center">
                ✨ Direct checkout on Gumroad. No account required. Instant PDF delivery.
              </p>
            </div>

            {/* 4 Feature Pills underneath button (Matching Mockup Image 7) */}
            <div className="grid grid-cols-2 gap-2 pt-2">
              <div className="bg-white p-2.5 rounded-xl border border-[#FCE7ED] text-center">
                <Download className="w-4 h-4 text-[#D94D7D] mx-auto mb-1" />
                <span className="text-[11px] font-bold text-[#4A322C] block">Instant Download</span>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-[#FCE7ED] text-center">
                <BookOpen className="w-4 h-4 text-[#D94D7D] mx-auto mb-1" />
                <span className="text-[11px] font-bold text-[#4A322C] block">{product.pages || 40} Pages</span>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-[#FCE7ED] text-center">
                <ChefHat className="w-4 h-4 text-[#D94D7D] mx-auto mb-1" />
                <span className="text-[11px] font-bold text-[#4A322C] block">{product.recipesCount || 15} Recipes</span>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-[#FCE7ED] text-center">
                <Printer className="w-4 h-4 text-[#D94D7D] mx-auto mb-1" />
                <span className="text-[11px] font-bold text-[#4A322C] block">Printable PDF</span>
              </div>
            </div>

          </div>


          {/* RIGHT: "What's Included?" & "Recipe List" (3 cols) */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Card 1: What's Included? (Matching Mockup Image 7) */}
            <div className="bg-white rounded-3xl border border-[#FCE7ED] p-5 shadow-card space-y-3">
              <div className="flex items-center gap-2 text-[#D94D7D] border-b border-[#FAF4ED] pb-2">
                <span className="text-base">🧁</span>
                <h3 className="font-playfair text-base font-bold text-[#4A322C]">What's Included?</h3>
              </div>
              <ul className="space-y-2 text-xs text-[#4A322C]">
                {product.whatsIncluded.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#D94D7D] shrink-0 mt-0.5" />
                    <span className="leading-tight">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Card 2: Recipe List (Matching Mockup Image 7) */}
            {product.recipeList && product.recipeList.length > 0 && (
              <div className="bg-white rounded-3xl border border-[#FCE7ED] p-5 shadow-card space-y-3">
                <div className="flex items-center gap-2 text-[#D94D7D] border-b border-[#FAF4ED] pb-2">
                  <span className="text-base">🧁</span>
                  <h3 className="font-playfair text-base font-bold text-[#4A322C]">
                    Recipe List ({product.recipeList.length} Recipes)
                  </h3>
                </div>
                <div className="max-h-64 overflow-y-auto space-y-1.5 pr-1">
                  {product.recipeList.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#4A322C]">
                      <span className="text-[#D94D7D]">🤍</span>
                      <span className="leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>


        {/* 3. TABS: Master Guide Details, Digital Delivery Notice, Customer Reviews */}
        <div className="mt-16 bg-white rounded-3xl border border-[#FCE7ED] p-6 sm:p-10 shadow-card">
          
          <div className="flex items-center border-b border-[#FAF4ED] gap-4 sm:gap-8 pb-4 mb-6 overflow-x-auto">
            <button
              onClick={() => setActiveTab('description')}
              className={`font-playfair text-base sm:text-lg font-bold pb-2 border-b-2 transition-all whitespace-nowrap ${
                activeTab === 'description'
                  ? 'border-[#D94D7D] text-[#D94D7D]'
                  : 'border-transparent text-[#8B6258] hover:text-[#4A322C]'
              }`}
            >
              Comprehensive Guide & Contents
            </button>
            <button
              onClick={() => setActiveTab('download')}
              className={`font-playfair text-base sm:text-lg font-bold pb-2 border-b-2 transition-all whitespace-nowrap ${
                activeTab === 'download'
                  ? 'border-[#D94D7D] text-[#D94D7D]'
                  : 'border-transparent text-[#8B6258] hover:text-[#4A322C]'
              }`}
            >
              Digital Download & Delivery Terms
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`font-playfair text-base sm:text-lg font-bold pb-2 border-b-2 transition-all whitespace-nowrap ${
                activeTab === 'reviews'
                  ? 'border-[#D94D7D] text-[#D94D7D]'
                  : 'border-transparent text-[#8B6258] hover:text-[#4A322C]'
              }`}
            >
              Baker Reviews ({product.reviewCount})
            </button>
          </div>

          {activeTab === 'description' && (
            <div className="space-y-4 text-sm text-[#4A322C] leading-relaxed max-w-4xl">
              <h4 className="font-playfair text-xl font-bold text-[#4A322C]">
                Crafted for Perfection in Every Home Kitchen
              </h4>
              <p>
                Every single recipe in <strong>{product.title}</strong> has been tested across 12 different home ovens (gas, convection, countertop, and electric) to guarantee dependable, bakery-worthy results.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                <div className="bg-[#FAF4ED] p-4 rounded-2xl border border-[#F5EADB]">
                  <p className="font-bold text-[#D94D7D] mb-1">Dual Measurements</p>
                  <p className="text-xs text-[#8B6258]">Precise grams for perfectionists, plus US cup and spoon measurements for quick everyday bakes.</p>
                </div>
                <div className="bg-[#FAF4ED] p-4 rounded-2xl border border-[#F5EADB]">
                  <p className="font-bold text-[#D94D7D] mb-1">Troubleshooting Notes</p>
                  <p className="text-xs text-[#8B6258]">Learn why a cake sinks, how to revive split buttercream, and how to calibrate your oven thermometer.</p>
                </div>
                <div className="bg-[#FAF4ED] p-4 rounded-2xl border border-[#F5EADB]">
                  <p className="font-bold text-[#D94D7D] mb-1">Multi-Device Ready</p>
                  <p className="text-xs text-[#8B6258]">Hyperlinked table of contents designed to look gorgeous on iPad, tablet, iPhone, Android, or printed.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'download' && (
            <div className="space-y-4 text-sm text-[#4A322C] leading-relaxed max-w-4xl">
              <h4 className="font-playfair text-xl font-bold text-[#4A322C]">
                How Digital Download Works on Gumroad
              </h4>
              <div className="space-y-3 text-xs sm:text-sm text-[#8B6258]">
                <p>
                  1. Click <strong>"Buy on Gumroad"</strong> to open the secure checkout.
                </p>
                <p>
                  2. Enter your email and choose credit card, PayPal, Apple Pay, or Google Pay.
                </p>
                <p>
                  3. Upon instant approval, you are presented with an on-screen <strong>"Download"</strong> button and Gumroad immediately emails your permanent PDF download link.
                </p>
                <p>
                  4. Save the file to your computer, tablet, or smartphone files app. You can also print physical copies for personal use!
                </p>
              </div>
              <div className="p-4 bg-[#FCE7ED] rounded-2xl text-xs text-[#D94D7D] font-medium">
                ⚠️ <strong>Digital Product Notice:</strong> As this is an instant digital download PDF file, all sales are final once downloaded. If you encounter any technical difficulty opening your file, our friendly team is on standby at <a href="mailto:hello@sweetovenstudio.com" className="underline font-bold">hello@sweetovenstudio.com</a> to ensure you receive your file instantly.
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-6 max-w-4xl">
              <div className="flex items-center justify-between border-b border-[#FAF4ED] pb-4">
                <div>
                  <h4 className="font-playfair text-2xl font-bold text-[#4A322C]">Customer Ratings</h4>
                  <p className="text-xs text-[#8B6258]">5.0 average based on {product.reviewCount} verified purchases</p>
                </div>
                <div className="flex items-center gap-1 text-[#E5B869]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#E5B869]" />
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { name: "Amelia K.", rating: 5, date: "2 days ago", comment: "The detailed crumb troubleshooting saved my sponge cake. It baked so flat and even! Worth ten times the price." },
                  { name: "Rachel B.", rating: 5, date: "1 week ago", comment: "Purchased through Gumroad in 10 seconds on Apple Pay. Opened right away in GoodNotes on my iPad. Best digital cookbook layout I've ever seen." },
                  { name: "Jessica T.", rating: 5, date: "2 weeks ago", comment: "The Dubai pistachio brownie recipe alone is worth buying this whole book. My bakery customers went crazy for it!" }
                ].map((rev, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-[#FAF4ED] space-y-1.5 border border-[#F5EADB]">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#4A322C]">{rev.name}</span>
                      <span className="text-[#A7837A]">{rev.date}</span>
                    </div>
                    <div className="flex text-[#E5B869]">
                      {[...Array(rev.rating)].map((_, idx) => (
                        <Star key={idx} className="w-3 h-3 fill-[#E5B869]" />
                      ))}
                    </div>
                    <p className="text-xs text-[#4A322C] leading-relaxed">{rev.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>


        {/* 4. RELATED PRODUCTS */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 space-y-6">
            <div className="text-center space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#D94D7D]">
                Complete Your Collection
              </span>
              <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-[#4A322C]">
                You May Also Love
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(rel => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
