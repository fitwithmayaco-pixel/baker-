import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, HelpCircle, Mail, Sparkles, ShoppingBag } from 'lucide-react';
import { faqList } from '../data/mockData';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="space-y-12 pb-20">
      
      {/* Top Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#FCE7ED] via-[#FFFDF9] to-[#FAF4ED] border-b border-[#FCE7ED] py-12 md:py-16 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 relative z-10">
          <div className="inline-block">
            <div className="ribbon-banner px-10 py-3 rounded-full inline-flex items-center gap-3 shadow-md">
              <span className="text-white text-xl">🤍</span>
              <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide text-white">
                Frequently Asked Questions
              </h1>
              <span className="text-white text-xl">🤍</span>
            </div>
          </div>
          <p className="text-sm sm:text-base text-[#8B6258] font-medium tracking-wide">
            Everything you need to know about our digital cookbooks, instant downloads & Gumroad orders.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqList.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#FCE7ED] shadow-card overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-playfair font-bold text-base sm:text-lg text-[#4A322C] hover:text-[#D94D7D] transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-base text-[#D94D7D]">🧁</span>
                    <span>{item.q}</span>
                  </span>
                  <ChevronDown className={`w-5 h-5 text-[#8B6258] transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 text-[#D94D7D]' : ''}`} />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#8B6258] leading-relaxed border-t border-[#FAF4ED] bg-[#FFFDF9] animate-fadeIn">
                    <p>{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions Box */}
        <div className="bg-[#FAF4ED] rounded-3xl p-8 border border-[#F5EADB] text-center space-y-4 shadow-sm">
          <HelpCircle className="w-10 h-10 text-[#D94D7D] mx-auto" />
          <h3 className="font-playfair text-2xl font-bold text-[#4A322C]">Still have questions?</h3>
          <p className="text-xs sm:text-sm text-[#8B6258] max-w-md mx-auto">
            We are always here to help ensure your baking experience is flawless. Send our studio support team a note and we'll reply within 24 hours.
          </p>
          <div className="pt-2 flex items-center justify-center gap-4">
            <Link
              to="/contact"
              className="btn-pink-gradient px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Support</span>
            </Link>
            <Link
              to="/shop"
              className="btn-pink-outline px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Browse Shop</span>
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
}
