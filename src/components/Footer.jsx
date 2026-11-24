import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChefHat, Heart, Mail, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';
import { InstagramIcon, YoutubeIcon, FacebookIcon, PinterestIcon, TikTokIcon } from './SocialIcons';
import confetti from 'canvas-confetti';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#E8A6B8', '#D94D7D', '#F7EBDD', '#FBE09A']
      });
      setEmail('');
    }
  };

  return (
    <footer className="bg-gradient-to-b from-[#FAF4ED] to-[#F5EADB] border-t border-[#FCE7ED] text-[#4A322C] pt-16 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Newsletter Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-soft-pink border border-[#FCE7ED] mb-16 relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-[#FCE7ED]/50 pointer-events-none blur-xl"></div>
          <div className="relative z-10 max-w-2xl mx-auto text-center space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCE7ED] text-[#D94D7D] text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Sweet Oven VIP Club
            </span>
            <h3 className="font-playfair text-2xl sm:text-3xl lg:text-4xl font-bold text-[#4A322C]">
              Get Delicious Recipes & 10% Off Your First Cookbook
            </h3>
            <p className="text-sm text-[#8B6258] leading-relaxed">
              Join 45,000+ passionate bakers! Receive exclusive weekend dessert recipes, chef secret tips, and early access to new digital releases.
            </p>

            {subscribed ? (
              <div className="bg-[#FCE7ED] text-[#D94D7D] font-medium p-4 rounded-2xl flex items-center justify-center gap-2 animate-fadeIn">
                <Heart className="w-5 h-5 fill-[#D94D7D]" />
                <span>Welcome to the Sweet Oven family! Check your inbox for your 10% code.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-5 py-3 rounded-full bg-[#FAF4ED] border border-[#E8A6B8]/50 text-sm focus:outline-none focus:border-[#D94D7D] focus:bg-white text-[#4A322C]"
                />
                <button
                  type="submit"
                  className="btn-pink-gradient px-7 py-3 rounded-full text-sm font-semibold flex items-center justify-center gap-2"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 4-Column Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-[#E8A6B8]/30">
          
          {/* Brand info (2 columns wide on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-[#FCE7ED] border border-[#E8A6B8] flex items-center justify-center text-[#D94D7D] shadow-xs">
                <ChefHat className="w-6 h-6 stroke-[1.8]" />
              </div>
              <div className="flex flex-col">
                <span className="font-script text-2xl font-bold text-[#D94D7D] leading-none">
                  Sweet Oven Studio
                </span>
                <span className="text-[9px] uppercase font-poppins tracking-[0.25em] text-[#8B6258] mt-0.5">
                  Every Recipe Has a Little Magic
                </span>
              </div>
            </Link>

            <p className="text-sm text-[#8B6258] leading-relaxed max-w-sm">
              Sweet Oven Studio creates luxury digital cookbooks, tested pastry guides, and mouthwatering dessert recipes for passionate home bakers worldwide.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white border border-[#E8A6B8] flex items-center justify-center text-[#D94D7D] hover:bg-[#D94D7D] hover:text-white transition-all shadow-xs"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white border border-[#E8A6B8] flex items-center justify-center text-[#D94D7D] hover:bg-[#D94D7D] hover:text-white transition-all shadow-xs"
                aria-label="YouTube"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white border border-[#E8A6B8] flex items-center justify-center text-[#D94D7D] hover:bg-[#D94D7D] hover:text-white transition-all shadow-xs"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white border border-[#E8A6B8] flex items-center justify-center text-[#D94D7D] hover:bg-[#D94D7D] hover:text-white transition-all shadow-xs"
                aria-label="Pinterest"
              >
                <PinterestIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white border border-[#E8A6B8] flex items-center justify-center text-[#D94D7D] hover:bg-[#D94D7D] hover:text-white transition-all shadow-xs"
                aria-label="TikTok"
              >
                <TikTokIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-playfair text-lg font-bold text-[#4A322C]">Explore</h4>
            <ul className="space-y-2 text-sm text-[#8B6258]">
              <li><Link to="/" className="hover:text-[#D94D7D] transition-colors">Home</Link></li>
              <li><Link to="/shop" className="hover:text-[#D94D7D] transition-colors">Shop Digital Cookbooks</Link></li>
              <li><Link to="/product/ultimate-dessert-cookbook" className="hover:text-[#D94D7D] transition-colors">Bestseller Cookbook (40 Pages)</Link></li>
              <li><Link to="/recipes" className="hover:text-[#D94D7D] transition-colors">Free Baking Blog & Recipes</Link></li>
              <li><Link to="/about" className="hover:text-[#D94D7D] transition-colors">About Sweet Oven Studio</Link></li>
              <li><Link to="/contact" className="hover:text-[#D94D7D] transition-colors">Contact & Support</Link></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="space-y-3">
            <h4 className="font-playfair text-lg font-bold text-[#4A322C]">Customer Care</h4>
            <ul className="space-y-2 text-sm text-[#8B6258]">
              <li><Link to="/faq" className="hover:text-[#D94D7D] transition-colors">Frequently Asked Questions</Link></li>
              <li><Link to="/disclaimer" className="hover:text-[#D94D7D] transition-colors">Instant Download Delivery</Link></li>
              <li><Link to="/refund-policy" className="hover:text-[#D94D7D] transition-colors">Refund & Exchange Policy</Link></li>
              <li><Link to="/contact" className="hover:text-[#D94D7D] transition-colors">hello@sweetovenstudio.com</Link></li>
              <li><Link to="/admin" className="hover:text-[#D94D7D] transition-colors font-medium text-[#D94D7D]">Store Admin Portal</Link></li>
            </ul>
          </div>

          {/* Legal Policies */}
          <div className="space-y-3">
            <h4 className="font-playfair text-lg font-bold text-[#4A322C]">Legal & Terms</h4>
            <ul className="space-y-2 text-sm text-[#8B6258]">
              <li><Link to="/privacy" className="hover:text-[#D94D7D] transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-[#D94D7D] transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/refund-policy" className="hover:text-[#D94D7D] transition-colors">Refund Policy</Link></li>
              <li><Link to="/disclaimer" className="hover:text-[#D94D7D] transition-colors">Digital Product Disclaimer</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar with Gumroad & Security Notice */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#8B6258]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#D94D7D]" />
            <span>Secure Digital Fulfillment powered by <strong>Gumroad</strong>. Bank-grade 256-bit encryption.</span>
          </div>

          <div className="flex items-center gap-6">
            <span>© {new Date().getFullYear()} Sweet Oven Studio. All Rights Reserved.</span>
            <span className="flex items-center gap-1 text-[#D94D7D]">
              Baked with <Heart className="w-3.5 h-3.5 fill-[#D94D7D]" /> for dessert lovers.
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
