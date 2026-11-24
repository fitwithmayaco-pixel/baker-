import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  ChefHat, 
  Sparkles, 
  BookOpen, 
  CheckCircle2, 
  ShoppingBag, 
  ArrowRight,
  ShieldCheck,
  Award
} from 'lucide-react';

export default function About() {
  return (
    <div className="space-y-16 pb-20">
      
      {/* 1. TOP BANNER (Matching Mockup Image 3) */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#FCE7ED] via-[#FFFDF9] to-[#FAF4ED] border-b border-[#FCE7ED] py-12 md:py-16 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
          <div className="inline-block">
            <div className="ribbon-banner px-6 sm:px-10 py-2.5 sm:py-3 rounded-full inline-flex items-center gap-2 sm:gap-3 shadow-md">
              <span className="text-white text-lg sm:text-xl">🤍</span>
              <h1 className="font-playfair text-2xl sm:text-4xl md:text-5xl font-bold tracking-wide text-white whitespace-nowrap">
                About Sweet Oven Studio
              </h1>
              <span className="text-white text-lg sm:text-xl">🤍</span>
            </div>
          </div>
          <p className="font-playfair italic text-lg sm:text-xl text-[#4A322C] max-w-2xl mx-auto leading-relaxed">
            "At Sweet Oven Studio, we believe that baking is more than just a recipe — it's a way to create happiness, share love, and make everyday moments a little more special. 🤍"
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* 2. THE STORY SECTION (Matching Mockup Image 3) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Real Photo from User Mockup Image 3 */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md">
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#E8A6B8]/30 to-[#FCE7ED]/50 rounded-3xl blur-xl -z-10"></div>
              <div className="rounded-3xl overflow-hidden border-4 border-white shadow-luxury bg-[#FAF4ED]">
                <img
                  src="/images/about_banner.jpg"
                  alt="Baker whisking batter at Sweet Oven Studio"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>

          {/* Text Story */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#D94D7D]">
                Our Sweet Journey
              </span>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-[#4A322C]">
                From a Small Kitchen to a Worldwide Community of Bakers
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#8B6258] leading-relaxed">
              Sweet Oven Studio began with a simple frustration: countless online dessert recipes looked gorgeous on social media, but when tested at home with standard kitchen equipment, they collapsed, dried out, or lacked flavor.
            </p>

            <p className="text-sm sm:text-base text-[#8B6258] leading-relaxed">
              We set out to change that by blending fine French pastry discipline with accessible home techniques. Every single recipe in our digital cookbooks undergoes rigorous multiple-oven testing, weight-calibration in both grams and cups, and extensive troubleshooting notes so you succeed on your very first bake.
            </p>

            {/* 3 Pillars matching Mockup Image 3 */}
            <div className="grid grid-cols-3 gap-3 pt-4">
              <div className="bg-[#FAF4ED] p-4 rounded-2xl border border-[#F5EADB] text-center space-y-1">
                <div className="w-10 h-10 mx-auto rounded-full bg-[#FCE7ED] text-[#D94D7D] flex items-center justify-center text-lg">
                  🧁
                </div>
                <p className="text-xs font-bold text-[#4A322C]">Easy & Delicious</p>
                <p className="text-[10px] text-[#8B6258]">Recipes</p>
              </div>

              <div className="bg-[#FAF4ED] p-4 rounded-2xl border border-[#F5EADB] text-center space-y-1">
                <div className="w-10 h-10 mx-auto rounded-full bg-[#FCE7ED] text-[#D94D7D] flex items-center justify-center text-lg">
                  📖
                </div>
                <p className="text-xs font-bold text-[#4A322C]">Beautiful Digital</p>
                <p className="text-[10px] text-[#8B6258]">Cookbooks</p>
              </div>

              <div className="bg-[#FAF4ED] p-4 rounded-2xl border border-[#F5EADB] text-center space-y-1">
                <div className="w-10 h-10 mx-auto rounded-full bg-[#FCE7ED] text-[#D94D7D] flex items-center justify-center text-lg">
                  🤍
                </div>
                <p className="text-xs font-bold text-[#4A322C]">For Beginners</p>
                <p className="text-[10px] text-[#8B6258]">& Everyone</p>
              </div>
            </div>

          </div>

        </div>


        {/* 3. OUR MISSION RIBBON CARD (Matching Mockup 3) */}
        <div className="bg-gradient-to-r from-[#FAF4ED] via-white to-[#FAF4ED] rounded-3xl border border-[#FCE7ED] p-8 sm:p-12 shadow-card text-center space-y-6">
          <div className="inline-block ribbon-banner px-8 py-2 rounded-full text-sm font-bold uppercase tracking-wider">
            Our Mission
          </div>
          <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-[#4A322C] max-w-2xl mx-auto leading-relaxed">
            To make baking simple, joyful and achievable for everyone with easy-to-follow recipes, practical tips, and beautifully designed cookbooks.
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 text-left max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-2xl border border-[#FCE7ED] space-y-2">
              <Award className="w-6 h-6 text-[#D94D7D]" />
              <h4 className="font-playfair font-bold text-base text-[#4A322C]">Tested Accuracy</h4>
              <p className="text-xs text-[#8B6258] leading-relaxed">We test every ratio across gas and electric ovens so you never waste ingredients or time.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-[#FCE7ED] space-y-2">
              <Sparkles className="w-6 h-6 text-[#D94D7D]" />
              <h4 className="font-playfair font-bold text-base text-[#4A322C]">Visual Elegance</h4>
              <p className="text-xs text-[#8B6258] leading-relaxed">Our digital cookbooks are crafted like luxury art books, inspiring you every time you open them.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-[#FCE7ED] space-y-2">
              <ShieldCheck className="w-6 h-6 text-[#D94D7D]" />
              <h4 className="font-playfair font-bold text-base text-[#4A322C]">Lifetime Updates</h4>
              <p className="text-xs text-[#8B6258] leading-relaxed">When you purchase on Gumroad, your download link is permanent with all future recipe updates included.</p>
            </div>
          </div>
        </div>

        {/* 4. CALL TO ACTION TO SHOP */}
        <div className="bg-[#FAF4ED] rounded-3xl p-8 sm:p-12 border border-[#F5EADB] text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#D94D7D]">Ready to Bake?</span>
          <h3 className="font-playfair text-3xl font-bold text-[#4A322C]">
            Explore Our Digital Cookbooks & Master Guides
          </h3>
          <p className="text-sm text-[#8B6258] max-w-md mx-auto">
            Instant PDF download upon checkout on Gumroad. Compatible with all smartphones, tablets, and printable on paper.
          </p>
          <div className="pt-2">
            <Link
              to="/shop"
              className="btn-pink-gradient px-8 py-3.5 rounded-full text-sm font-semibold inline-flex items-center gap-2 shadow-soft-pink"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Browse All Cookbooks</span>
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
}
