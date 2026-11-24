import React from 'react';
import { AlertCircle, FileCheck, Sparkles, ChefHat } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Disclaimer() {
  return (
    <div className="space-y-12 pb-20">
      <div className="bg-gradient-to-r from-[#FCE7ED] via-[#FFFDF9] to-[#FAF4ED] border-b border-[#FCE7ED] py-12 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-3">
          <div className="inline-block ribbon-banner px-8 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-white">
            Customer Information
          </div>
          <h1 className="font-playfair text-3xl sm:text-4xl font-bold text-[#4A322C]">
            Digital Product & Recipe Disclaimer
          </h1>
          <p className="text-xs text-[#8B6258]">Please read before purchasing our digital cookbooks</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm text-[#4A322C] leading-relaxed">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#FCE7ED] shadow-card space-y-6">
          
          <section className="space-y-2">
            <h2 className="font-playfair text-xl font-bold text-[#4A322C] flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-[#D94D7D]" /> 1. Format & Delivery Disclaimer
            </h2>
            <p className="text-[#8B6258]">
              All cookbooks, guides, and single recipe cards sold on Sweet Oven Studio are <strong>100% digital electronic files in PDF format</strong>. You will not receive any physical print shipment or kitchen utensils. Immediately after your transaction completes on Gumroad, your download links are presented on-screen and emailed to the address provided during checkout.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-playfair text-xl font-bold text-[#4A322C] flex items-center gap-2">
              <ChefHat className="w-5 h-5 text-[#D94D7D]" /> 2. Baking Results & Oven Variations
            </h2>
            <p className="text-[#8B6258]">
              While our recipes have been tested meticulously to provide reliable results, individual baking outcomes may vary due to differences in kitchen altitude, ambient humidity, brand ingredients (such as butter fat content, cocoa acidity, or flour protein percentage), and oven temperature calibration. We strongly recommend using an inexpensive standalone oven thermometer and kitchen digital scale for optimal precision.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-playfair text-xl font-bold text-[#4A322C] flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-[#D94D7D]" /> 3. Food Allergens & Dietary Notice
            </h2>
            <p className="text-[#8B6258]">
              Our recipes frequently feature common food allergens including <strong>wheat/gluten, dairy (butter, heavy cream, milk, cheeses), eggs, tree nuts (pistachios, almonds, hazelnuts, pecans), and soy lecithin</strong> (found in chocolate). If you or those you are baking for suffer from food allergies, it is your responsibility to review all ingredient lists carefully and substitute safe alternative ingredients where necessary.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-playfair text-xl font-bold text-[#4A322C]">4. Software & Hardware Compatibility</h2>
            <p className="text-[#8B6258]">
              Our PDF documents are compatible with all modern operating systems (iOS, Android, macOS, Windows) and standard PDF readers (Adobe Acrobat, Apple Books, Google Drive, GoodNotes, Notability). High-resolution vector formatting allows you to print the pages onto standard A4 or US Letter paper for personal kitchen binders.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-playfair text-xl font-bold text-[#4A322C]">5. Need Assistance?</h2>
            <p className="text-[#8B6258]">
              If you experience any difficulties accessing your digital download or need baking guidance, our studio team is always happy to help at <a href="mailto:hello@sweetovenstudio.com" className="text-[#D94D7D] underline font-bold">hello@sweetovenstudio.com</a>.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
