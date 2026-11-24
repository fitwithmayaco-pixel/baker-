import React from 'react';
import { ShieldCheck, Lock, Eye, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Privacy() {
  return (
    <div className="space-y-12 pb-20">
      <div className="bg-gradient-to-r from-[#FCE7ED] via-[#FFFDF9] to-[#FAF4ED] border-b border-[#FCE7ED] py-12 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-3">
          <div className="inline-block ribbon-banner px-8 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-white">
            Legal & Compliance
          </div>
          <h1 className="font-playfair text-3xl sm:text-4xl font-bold text-[#4A322C]">
            Privacy Policy
          </h1>
          <p className="text-xs text-[#8B6258]">Last updated: November 2026</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm text-[#4A322C] leading-relaxed">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#FCE7ED] shadow-card space-y-6">
          
          <section className="space-y-2">
            <h2 className="font-playfair text-xl font-bold text-[#4A322C]">1. Introduction</h2>
            <p className="text-[#8B6258]">
              Sweet Oven Studio ("we", "our", or "us") is dedicated to protecting your personal privacy. This Privacy Policy details how we handle information collected through our website and when purchasing our digital cookbooks, recipes, and baking guides.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-playfair text-xl font-bold text-[#4A322C]">2. Payment Processing & Gumroad</h2>
            <p className="text-[#8B6258]">
              All digital product orders and payments are processed directly through <strong>Gumroad</strong>. When you purchase an e-book or recipe, your payment details (credit card number, PayPal account, Apple Pay credentials) are collected and processed securely by Gumroad under their certified PCI-DSS compliant infrastructure with 256-bit SSL encryption. <strong>Sweet Oven Studio does not store or have access to your full credit card or bank details.</strong>
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-playfair text-xl font-bold text-[#4A322C]">3. Information We Collect</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-[#8B6258]">
              <li><strong>Contact Information:</strong> Your name and email address provided during Gumroad checkout (for delivering digital download links and receipts) or when using our Contact Us form.</li>
              <li><strong>Newsletter Subscription:</strong> If you voluntarily subscribe to our Sweet Oven VIP Club, we store your email address to send recipe updates and promotional codes. You can unsubscribe at any time with one click.</li>
              <li><strong>Technical Data:</strong> Anonymized site analytics (browser type, device type, general geographic region) through Google Analytics to improve website speed and accessibility.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-playfair text-xl font-bold text-[#4A322C]">4. How We Use Your Information</h2>
            <p className="text-[#8B6258]">
              We use your data solely to fulfill digital orders, email PDF access links, respond to support inquiries, and send optional newsletter recipes. We never sell, rent, or trade your personal data to third-party marketers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-playfair text-xl font-bold text-[#4A322C]">5. Your Rights (GDPR & CCPA)</h2>
            <p className="text-[#8B6258]">
              Regardless of your location, you have the right to request access to the personal data we hold about you, request corrections, or request deletion of your information from our newsletter list. Contact us at <a href="mailto:privacy@sweetovenstudio.com" className="text-[#D94D7D] underline">privacy@sweetovenstudio.com</a> to exercise these rights.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-playfair text-xl font-bold text-[#4A322C]">6. Contact Information</h2>
            <p className="text-[#8B6258]">
              For privacy-related questions, please email <a href="mailto:hello@sweetovenstudio.com" className="text-[#D94D7D] underline">hello@sweetovenstudio.com</a> or visit our <Link to="/contact" className="text-[#D94D7D] underline">Contact page</Link>.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
