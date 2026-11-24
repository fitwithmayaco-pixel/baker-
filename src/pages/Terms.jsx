import React from 'react';
import { FileText, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Terms() {
  return (
    <div className="space-y-12 pb-20">
      <div className="bg-gradient-to-r from-[#FCE7ED] via-[#FFFDF9] to-[#FAF4ED] border-b border-[#FCE7ED] py-12 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-3">
          <div className="inline-block ribbon-banner px-8 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-white">
            Agreement & Policies
          </div>
          <h1 className="font-playfair text-3xl sm:text-4xl font-bold text-[#4A322C]">
            Terms & Conditions
          </h1>
          <p className="text-xs text-[#8B6258]">Last updated: November 2026</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm text-[#4A322C] leading-relaxed">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#FCE7ED] shadow-card space-y-6">
          
          <section className="space-y-2">
            <h2 className="font-playfair text-xl font-bold text-[#4A322C]">1. Acceptance of Terms</h2>
            <p className="text-[#8B6258]">
              By accessing and using the Sweet Oven Studio website, downloading recipes, or purchasing our digital cookbooks, you acknowledge that you have read, understood, and agreed to be bound by these Terms & Conditions.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-playfair text-xl font-bold text-[#4A322C]">2. Nature of Digital Products</h2>
            <p className="text-[#8B6258]">
              All items sold through Sweet Oven Studio are intangible digital goods (PDF cookbooks, recipe cards, and baking master guides). No physical book, utensil, or baked good will be shipped to your postal address.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-playfair text-xl font-bold text-[#4A322C]">3. Intellectual Property & Permitted Use</h2>
            <p className="text-[#8B6258]">
              All photography, text, recipe formulations, graphic layout, and digital files are the exclusive intellectual property of Sweet Oven Studio:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#8B6258]">
              <li><strong>Personal Use:</strong> You are granted a single-user, non-transferable license to view, store, and print copies of the digital cookbooks for personal baking.</li>
              <li><strong>Commercial Baking:</strong> You ARE permitted to bake and sell the physical desserts created from our recipes in your home bakery, farmers market stall, or cafe.</li>
              <li><strong>Prohibited Actions:</strong> You may NOT resell, redistribute, upload to file-sharing websites, photocopy for resale, or claim ownership of the digital PDF files, photos, or text.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-playfair text-xl font-bold text-[#4A322C]">4. Pricing and Currency</h2>
            <p className="text-[#8B6258]">
              Prices are displayed in USD ($) and are subject to change without prior notice. Gumroad automatically converts prices to your local currency at checkout if applicable.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-playfair text-xl font-bold text-[#4A322C]">5. Contact Us</h2>
            <p className="text-[#8B6258]">
              If you have any questions regarding these terms, please contact us at <a href="mailto:hello@sweetovenstudio.com" className="text-[#D94D7D] underline">hello@sweetovenstudio.com</a>.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
