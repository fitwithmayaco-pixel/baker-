import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ShoppingBag, 
  BookOpen, 
  Download, 
  ChefHat, 
  Heart, 
  Star, 
  ArrowRight, 
  CheckCircle2, 
  Printer, 
  ShieldCheck, 
  Flame
} from 'lucide-react';
import { InstagramIcon } from '../components/SocialIcons';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const { products = [], categories = [], recipes = [], buyOnGumroad } = useShop();

  const bestsellerProducts = (products || []).filter(p => p && (p.isBestseller || p.badge === 'Bestseller' || p.badge === 'Popular')).slice(0, 4);
  const featuredCookbook = (products || []).find(p => p && p.id === 'ultimate-dessert-cookbook') || (products && products[0]) || null;
  const recentRecipes = (recipes || []).slice(0, 3);

  return (
    <div className="space-y-20 pb-16">
      
      {/* 1. HERO SECTION (Matching User Mockup Image 2) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FAF4ED] to-[#FFFDF9] py-12 md:py-20 border-b border-[#FCE7ED]">
        {/* Subtle decorative background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-r from-[#FCE7ED]/60 via-[#FDF5F7]/80 to-[#FAF4ED] rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FCE7ED] border border-[#E8A6B8]/50 text-[#D94D7D] text-xs font-semibold tracking-wide">
                <Sparkles className="w-4 h-4 fill-[#D94D7D]" />
                <span>Luxury Digital Cookbooks & Tested Pastry Guides</span>
              </div>

              <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#4A322C] leading-[1.15] tracking-tight">
                Every Recipe Has a <br className="hidden sm:inline" />
                <span className="text-[#D94D7D] italic font-normal">Little Magic.</span> <span className="text-[#D94D7D]">🤍</span>
              </h1>

              <p className="text-base sm:text-lg text-[#8B6258] leading-relaxed max-w-xl mx-auto lg:mx-0 font-normal">
                Discover beautiful desserts, easy step-by-step recipes, and professional baking inspiration for every sweet occasion. Instant digital PDF access after checkout.
              </p>

              {/* CTAs matching mockup */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/shop"
                  className="w-full sm:w-auto btn-pink-gradient px-8 py-3.5 rounded-full text-base font-semibold flex items-center justify-center gap-2.5 shadow-soft-pink"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>Shop Now</span>
                </Link>

                <Link
                  to="/recipes"
                  className="w-full sm:w-auto btn-pink-outline px-8 py-3.5 rounded-full text-base font-semibold flex items-center justify-center gap-2.5"
                >
                  <BookOpen className="w-5 h-5" />
                  <span>Explore Recipes</span>
                </Link>
              </div>

              {/* 3 Trust Badges matching image */}
              <div className="grid grid-cols-3 gap-3 pt-6 border-t border-[#FCE7ED]/80 max-w-md mx-auto lg:mx-0">
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                  <div className="w-10 h-10 rounded-full bg-[#FCE7ED] text-[#D94D7D] flex items-center justify-center mb-1.5">
                    <Download className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold text-[#4A322C]">Instant</span>
                  <span className="text-[11px] text-[#8B6258]">Download</span>
                </div>

                <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                  <div className="w-10 h-10 rounded-full bg-[#FCE7ED] text-[#D94D7D] flex items-center justify-center mb-1.5">
                    <ChefHat className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold text-[#4A322C]">Beginner</span>
                  <span className="text-[11px] text-[#8B6258]">Friendly</span>
                </div>

                <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                  <div className="w-10 h-10 rounded-full bg-[#FCE7ED] text-[#D94D7D] flex items-center justify-center mb-1.5">
                    <Heart className="w-5 h-5 fill-[#D94D7D]" />
                  </div>
                  <span className="text-xs font-bold text-[#4A322C]">Premium</span>
                  <span className="text-[11px] text-[#8B6258]">Recipes</span>
                </div>
              </div>

            </div>

            {/* Right Hero Visual (Real Image from Mockup) */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                {/* Decorative border frame */}
                <div className="absolute -inset-3 bg-gradient-to-tr from-[#E8A6B8]/40 to-[#FCE7ED]/60 rounded-3xl blur-md -z-10"></div>
                
                <div className="rounded-3xl overflow-hidden border-4 border-white shadow-luxury relative bg-[#FFFDF9]">
                  <img
                    src="/images/hero_banner.jpg"
                    alt="Sweet Oven Studio Strawberry Cake & Desserts"
                    className="w-full h-auto object-cover rounded-2xl hover:scale-102 transition-transform duration-700"
                  />
                  
                  {/* Floating Highlight Pill */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-soft-pink border border-[#FCE7ED] flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#D94D7D] text-white flex items-center justify-center font-bold text-sm">
                        ★
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#4A322C]">Signature Strawberry Drip Cake</p>
                        <p className="text-[11px] text-[#8B6258]">Over 10,000+ happy home bakers</p>
                      </div>
                    </div>
                    <Link
                      to="/product/strawberry-cream-cake-recipe"
                      className="text-xs font-semibold text-[#D94D7D] hover:underline flex items-center gap-1"
                    >
                      Get Recipe <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* 2. FEATURED CATEGORIES (Matching User Mockup Image 1) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Ribbon Header matching mockup */}
        <div className="text-center space-y-3 mb-10">
          <div className="inline-block relative">
            <div className="ribbon-banner px-8 py-2.5 rounded-full inline-flex items-center gap-3 shadow-md">
              <Heart className="w-4 h-4 fill-white" />
              <h2 className="font-playfair text-2xl sm:text-3xl font-bold tracking-wide text-white">
                Featured Categories
              </h2>
              <Heart className="w-4 h-4 fill-white" />
            </div>
          </div>
          <p className="text-sm sm:text-base text-[#8B6258] font-medium">
            Explore our delicious collection of desserts, recipes and baking guides.
          </p>
        </div>

        {/* 6 Arched Luxury Category Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.id}`}
              className="luxury-arch-card bg-white border border-[#FCE7ED] p-3 text-center flex flex-col items-center group shadow-card hover:border-[#D94D7D]"
            >
              {/* Arched Photo Window */}
              <div className="w-full aspect-[4/5] rounded-t-full overflow-hidden bg-[#FAF4ED] mb-3 relative border-2 border-[#FAF4ED] group-hover:border-[#E8A6B8] transition-colors">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <span className="absolute bottom-2 right-2 text-lg bg-white/90 w-8 h-8 rounded-full flex items-center justify-center shadow-xs">
                  {cat.icon}
                </span>
              </div>

              {/* Category Pill Tag */}
              <div className="w-full py-1.5 px-2 rounded-xl bg-[#FAF4ED] group-hover:bg-[#FCE7ED] transition-colors">
                <h3 className="font-playfair text-sm sm:text-base font-bold text-[#4A322C] group-hover:text-[#D94D7D] transition-colors">
                  {cat.name}
                </h3>
                <span className="text-[10px] text-[#A7837A] group-hover:text-[#8B6258]">
                  {cat.count} Guides
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Decorative Ribbon Bow Divider matching mockup bottom */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#E8A6B8]/50 to-transparent"></div>
          <div className="w-12 h-8 rounded-full bg-[#FCE7ED] flex items-center justify-center text-[#D94D7D] shadow-xs">
            🎀
          </div>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#E8A6B8]/50 to-transparent"></div>
        </div>

      </section>


      {/* 3. OUR BEST SELLERS SECTION (Matching User Mockup Image 4) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Ribbon Header matching mockup */}
        <div className="text-center space-y-2 mb-10">
          <div className="inline-block">
            <div className="ribbon-banner px-8 py-2.5 rounded-full inline-flex items-center gap-3 shadow-md">
              <span className="text-white text-lg">🤍</span>
              <h2 className="font-playfair text-2xl sm:text-3xl font-bold tracking-wide text-white">
                Our Best Sellers
              </h2>
              <span className="text-white text-lg">🤍</span>
            </div>
          </div>
          <p className="text-sm sm:text-base text-[#8B6258] font-medium">
            Most Loved Recipes & Digital Cookbooks
          </p>
        </div>

        {/* 4 Best-Selling Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellerProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Bottom Feature Pill Bar matching Mockup Image 4 */}
        <div className="mt-12 bg-white rounded-2xl border border-[#FCE7ED] p-4 shadow-card grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 text-center">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#4A322C]">
            <Download className="w-4 h-4 text-[#D94D7D]" />
            <span>Instant Download</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#4A322C]">
            <ChefHat className="w-4 h-4 text-[#D94D7D]" />
            <span>Easy Step-by-Step</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#4A322C]">
            <Printer className="w-4 h-4 text-[#D94D7D]" />
            <span>Printable PDF</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#4A322C]">
            <Heart className="w-4 h-4 text-[#D94D7D] fill-[#D94D7D]" />
            <span>Beginner Friendly</span>
          </div>
          <div className="col-span-2 sm:col-span-1 flex items-center justify-center gap-2 text-xs font-semibold text-[#4A322C]">
            <CheckCircle2 className="w-4 h-4 text-[#D94D7D]" />
            <span>Tried & Tested Recipes</span>
          </div>
        </div>

      </section>


      {/* 4. FEATURED COOKBOOK MASTER SHOWCASE (Spotlight on 40-Page Master Guide) */}
      {featuredCookbook && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#FAF4ED] via-white to-[#FAF4ED] rounded-3xl border border-[#FCE7ED] p-8 sm:p-12 shadow-luxury relative overflow-hidden">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              {/* Visual Preview Left */}
              <div className="lg:col-span-5 relative">
                <div className="relative mx-auto max-w-sm">
                  <div className="absolute -top-4 -left-4 z-20 gold-ribbon-tag text-xs font-bold px-3.5 py-1.5 rounded-full shadow-md">
                    ★ Flagship Edition
                  </div>
                  <div className="absolute top-4 -right-2 z-20 bg-[#D94D7D] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                    {featuredCookbook.pages || 40} Pages
                  </div>

                  <div className="rounded-2xl overflow-hidden shadow-2xl border-2 border-[#FAF4ED]">
                    <img
                      src={featuredCookbook.image || ''}
                      alt={featuredCookbook.title || 'Cookbook'}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Content Right */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#D94D7D]">
                    Spotlight Release
                  </span>
                  <h3 className="font-playfair text-3xl sm:text-4xl font-bold text-[#4A322C]">
                    {featuredCookbook.title}
                  </h3>
                  <div className="flex items-center gap-3 pt-1">
                    <div className="flex items-center text-[#E5B869]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#E5B869]" />
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-[#4A322C]">5.0 / 5.0 ({featuredCookbook.reviewCount || 128} verified baker reviews)</span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#8B6258] leading-relaxed">
                  {featuredCookbook.description}
                </p>

                {/* Feature Checklist */}
                {Array.isArray(featuredCookbook.whatsIncluded) && featuredCookbook.whatsIncluded.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#4A322C] font-medium">
                    {featuredCookbook.whatsIncluded.slice(0, 4).map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#D94D7D] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Price & Purchase CTA */}
                <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                  <div className="flex items-baseline gap-2">
                    <span className="font-playfair text-3xl font-bold text-[#D94D7D]">
                      ${(featuredCookbook.price || 0).toFixed(2)}
                    </span>
                    {featuredCookbook.originalPrice && (
                      <span className="text-sm text-[#A7837A] line-through">
                        ${featuredCookbook.originalPrice.toFixed(2)}
                      </span>
                    )}
                    <span className="text-xs font-bold text-[#D94D7D] bg-[#FCE7ED] px-2 py-0.5 rounded-full">
                      Save 50%
                    </span>
                  </div>

                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button
                      onClick={() => buyOnGumroad(featuredCookbook)}
                      className="flex-1 sm:flex-none btn-pink-gradient px-8 py-3 rounded-full text-sm font-semibold flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Instant Download on Gumroad</span>
                    </button>

                    <Link
                      to={`/product/${featuredCookbook.id}`}
                      className="btn-pink-outline px-5 py-3 rounded-full text-sm font-semibold flex items-center justify-center"
                    >
                      Details
                    </Link>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </section>
      )}


      {/* 5. ABOUT SWEET OVEN STUDIO (Matching User Mockup Image 3) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-[#FCE7ED] p-6 sm:p-10 shadow-card">
          
          {/* Header Ribbon */}
          <div className="text-center space-y-3 mb-8">
            <div className="inline-block">
              <div className="ribbon-banner px-6 sm:px-8 py-2 rounded-full inline-flex items-center gap-2 shadow-sm">
                <span className="font-playfair text-lg sm:text-2xl font-bold text-white whitespace-nowrap">
                  About Sweet Oven Studio
                </span>
              </div>
            </div>
            <p className="font-playfair italic text-base sm:text-lg text-[#4A322C] max-w-3xl mx-auto leading-relaxed">
              "At Sweet Oven Studio, we believe that baking is more than just a recipe — it's a way to create happiness, share love, and make everyday moments a little more special. 🤍"
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Visual Photo from User Mockup Image 3 */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border-2 border-[#FAF4ED] shadow-md">
                <img
                  src="/images/about_banner.jpg"
                  alt="Baker whisking pink cake batter"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            {/* 3 Pillars & Mission Statement */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* 3 Icons matching Mockup 3 */}
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="bg-[#FAF4ED] p-4 rounded-2xl border border-[#F5EADB] space-y-1">
                  <div className="w-10 h-10 mx-auto rounded-full bg-[#FCE7ED] text-[#D94D7D] flex items-center justify-center mb-1">
                    🧁
                  </div>
                  <p className="text-xs font-bold text-[#4A322C]">Easy & Delicious</p>
                  <p className="text-[11px] text-[#8B6258]">Recipes</p>
                </div>

                <div className="bg-[#FAF4ED] p-4 rounded-2xl border border-[#F5EADB] space-y-1">
                  <div className="w-10 h-10 mx-auto rounded-full bg-[#FCE7ED] text-[#D94D7D] flex items-center justify-center mb-1">
                    📖
                  </div>
                  <p className="text-xs font-bold text-[#4A322C]">Beautiful Digital</p>
                  <p className="text-[11px] text-[#8B6258]">Cookbooks</p>
                </div>

                <div className="bg-[#FAF4ED] p-4 rounded-2xl border border-[#F5EADB] space-y-1">
                  <div className="w-10 h-10 mx-auto rounded-full bg-[#FCE7ED] text-[#D94D7D] flex items-center justify-center mb-1">
                    🤍
                  </div>
                  <p className="text-xs font-bold text-[#4A322C]">For Beginners</p>
                  <p className="text-[11px] text-[#8B6258]">& Everyone</p>
                </div>
              </div>

              {/* Our Mission Banner */}
              <div className="space-y-2 pt-2">
                <div className="inline-block ribbon-banner px-5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Our Mission
                </div>
                <p className="text-sm text-[#8B6258] leading-relaxed">
                  To make baking simple, joyful and achievable for everyone with easy-to-follow recipes, practical troubleshooting tips, and beautifully designed digital cookbooks.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#D94D7D] hover:underline"
                >
                  <span>Read our full bakery studio story</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* 6. LATEST RECIPES & BAKING TIPS (Matching User Mockup Image 8) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Ribbon */}
        <div className="text-center space-y-2 mb-10">
          <div className="inline-block">
            <div className="ribbon-banner px-8 py-2.5 rounded-full inline-flex items-center gap-3 shadow-md">
              <span className="text-white text-lg">🤍</span>
              <h2 className="font-playfair text-2xl sm:text-3xl font-bold tracking-wide text-white">
                Baking Blog & Free Recipes
              </h2>
              <span className="text-white text-lg">🤍</span>
            </div>
          </div>
          <p className="text-sm sm:text-base text-[#8B6258] font-medium">
            Delicious Recipes • Baking Guides • Tips & Inspiration
          </p>
        </div>

        {/* 3 Recipe Cards matching Mockup Image 8 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentRecipes.map(recipe => (
            <div
              key={recipe.id}
              className="bg-white rounded-3xl border border-[#FCE7ED] overflow-hidden shadow-card hover:shadow-luxury transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-[#FAF4ED]">
                  {recipe.featured && (
                    <div className="absolute top-3 left-3 z-10 bg-[#D94D7D] text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm">
                      Featured
                    </div>
                  )}
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-5 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#D94D7D]">
                    {recipe.category}
                  </span>
                  <h3 className="font-playfair text-lg font-bold text-[#4A322C] group-hover:text-[#D94D7D] transition-colors line-clamp-1">
                    {recipe.title}
                  </h3>
                  <p className="text-xs text-[#8B6258] line-clamp-2 leading-relaxed">
                    {recipe.summary}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0 border-t border-[#FAF4ED] mt-2 flex items-center justify-between text-xs text-[#A7837A]">
                <div className="flex items-center gap-3">
                  <span>📅 {recipe.date}</span>
                  <span>⏱️ {recipe.readTime}</span>
                </div>
                <Link
                  to={`/recipe/${recipe.id}`}
                  className="btn-pink-gradient px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1"
                >
                  <span>Read</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link
            to="/recipes"
            className="btn-pink-outline px-7 py-2.5 rounded-full text-sm font-semibold inline-flex items-center gap-2"
          >
            <span>View All Recipes & Baking Guides</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </section>


      {/* 7. CUSTOMER TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#FFFDF9] via-[#FAF4ED] to-[#FFFDF9] rounded-3xl border border-[#FCE7ED] p-8 sm:p-12 text-center space-y-8">
          
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#D94D7D]">
              Loved by 45,000+ Home Bakers
            </span>
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-[#4A322C]">
              What Our Community Says
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {[
              {
                name: "Clara M.",
                city: "London, UK",
                quote: "The Ultimate Dessert Cookbook is pure luxury! The strawberry cream cake came out bakery-perfect on my first attempt. The instructions are so precise and the styling is breathtaking.",
                cookbook: "Ultimate Dessert Cookbook"
              },
              {
                name: "Sophie L.",
                city: "Paris, France",
                quote: "I was always terrified of making macarons, but the troubleshooting guide in the Raspberry Pistachio recipe saved me. Feet on every single shell! Thank you Sweet Oven Studio!",
                cookbook: "Raspberry Pistachio Macarons"
              },
              {
                name: "Elena R.",
                city: "New York, USA",
                quote: "The Dubai pistachio brownies are mind-blowing. My family devoured the whole pan in one evening. Purchasing through Gumroad was instant and effortless.",
                cookbook: "Dubai Pistachio Brownies"
              }
            ].map((review, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-[#FCE7ED] shadow-card flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center text-[#E5B869] gap-0.5">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-[#E5B869]" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-[#4A322C] italic leading-relaxed">
                    "{review.quote}"
                  </p>
                </div>
                <div className="pt-3 border-t border-[#FAF4ED] flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-[#4A322C]">{review.name}</span>
                    <span className="text-[#A7837A] block">{review.city}</span>
                  </div>
                  <span className="text-[11px] font-medium text-[#D94D7D] bg-[#FCE7ED] px-2.5 py-1 rounded-full">
                    Verified Buyer
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* 8. INSTAGRAM & SOCIAL COMMUNITY GALLERY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D94D7D]">
            <InstagramIcon className="w-4 h-4" /> Follow @SweetOvenStudio
          </div>
          <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-[#4A322C]">
            Sweet Moments from Our Kitchen & Yours
          </h2>
          <p className="text-xs sm:text-sm text-[#8B6258]">
            Tag <strong>#SweetOvenStudio</strong> on Instagram to be featured on our official gallery!
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80"
          ].map((imgUrl, idx) => (
            <a
              key={idx}
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="group aspect-square rounded-2xl overflow-hidden relative shadow-xs border border-[#FCE7ED]"
            >
              <img
                src={imgUrl}
                alt="Sweet Oven Studio Instagram dessert"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-[#D94D7D]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                <InstagramIcon className="w-6 h-6" />
              </div>
            </a>
          ))}
        </div>
      </section>

    </div>
  );
}
