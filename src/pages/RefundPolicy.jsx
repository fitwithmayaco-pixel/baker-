import React from 'react';
import { RefreshCw, ShieldAlert, CheckCircle2, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function RefundPolicy() {
  return (
    <div className="space-y-12 pb-20">
      <div className="bg-gradient-to-r from-[#FCE7ED] via-[#FFFDF9] to-[#FAF4ED] border-b border-[#FCE7ED] py-12 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-3">
          <div className="inline-block ribbon-banner px-8 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-white">
            Customer Guarantee
          </div>
          <h1 className="font-playfair text-3xl sm:text-4xl font-bold text-[#4A322C]">
            Refund & Cancellation Policy
          </h1>
          <p className="text-xs text-[#8B6258]">Transparent guidelines for our digital downloads</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm text-[#4A322C] leading-relaxed">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#FCE7ED] shadow-card space-y-6">
          
          <div className="bg-[#FAF4ED] rounded-2xl p-5 border border-[#F5EADB] flex items-start gap-3">
            <ShieldAlert className="w-6 h-6 text-[#D94D7D] shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-[#8B6258] space-y-1">
              <span className="font-bold text-[#4A322C] block">Instant Digital Delivery Notice</span>
              <p>
                Due to the immediate digital delivery and nature of downloadable PDF cookbooks, all sales are considered final once the files have been delivered and accessed.
              </p>
            </div>
          </div>

          <section className="space-y-2">
            <h2 className="font-playfair text-xl font-bold text-[#4A322C]">1. Why Digital Products Differ from Physical Goods</h2>
            <p className="text-[#8B6258]">
              Unlike a physical product that can be returned to a warehouse, a digital PDF file cannot be returned once downloaded onto your device. For this reason, industry standards do not accommodate discretionary returns (e.g. changing your mind after reading the recipe).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-playfair text-xl font-bold text-[#4A322C]">2. Situations Where We Gladly Issue Full Refunds or Replacements</h2>
            <ul className="list-disc pl-5 space-y-2 text-[#8B6258]">
              <li><strong>Duplicate Purchases:</strong> If you accidentally purchased the same cookbook or recipe guide twice on Gumroad, contact us with your receipt numbers and we will immediately refund the duplicate order within 24 hours.</li>
              <li><strong>Corrupted or Inaccessible Files:</strong> If a downloaded file is corrupted or cannot open on your device, our technical support team will manually provide alternate high-resolution formats. If we are unable to provide a functional file, a full refund will be granted.</li>
              <li><strong>Incorrect Product Delivered:</strong> If there was an error in the Gumroad delivery link resulting in the wrong file, we will promptly replace it or refund you.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-playfair text-xl font-bold text-[#4A322C]">3. How to Request Support or a Refund</h2>
            <p className="text-[#8B6258]">
              Please email our friendly customer team at <a href="mailto:hello@sweetovenstudio.com" className="text-[#D94D7D] underline font-bold">hello@sweetovenstudio.com</a> with:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-[#8B6258]">
              <li>Your Gumroad order / invoice number</li>
              <li>The email address used at checkout</li>
              <li>A brief description of the issue encountered</li>
            </ul>
            <p className="text-[#8B6258] pt-2">
              We respond to all inquiries within 24 hours (Monday through Sunday).
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
