import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Clock, 
  ChefHat, 
  Calendar, 
  Users, 
  ArrowLeft, 
  Printer, 
  Heart, 
  CheckCircle2, 
  Sparkles,
  ShoppingBag,
  ExternalLink
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { recipes = [], products = [], buyOnGumroad } = useShop();

  const recipe = (recipes && recipes.length > 0)
    ? (recipes.find(r => r && r.id === id) || recipes[0])
    : null;
  const featuredCookbook = (products && products.length > 0)
    ? (products.find(p => p && p.id === 'ultimate-dessert-cookbook') || products[0])
    : null;

  // Interactive checked ingredients state
  const [checkedIngredients, setCheckedIngredients] = useState({});

  if (!recipe) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center space-y-5">
        <div className="w-16 h-16 mx-auto rounded-full bg-[#FCE7ED] flex items-center justify-center text-3xl">
          🍓
        </div>
        <h2 className="font-playfair text-3xl font-bold text-[#4A322C]">Recipe Not Found</h2>
        <p className="text-[#8B6258] text-sm max-w-md mx-auto">
          The requested studio recipe does not exist or has been removed.
        </p>
        <Link to="/recipes" className="inline-block btn-pink-gradient px-8 py-3 rounded-full text-xs font-semibold shadow-soft-pink">
          Browse All Recipes
        </Link>
      </div>
    );
  }

  const toggleIngredient = (idx) => {
    setCheckedIngredients(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-12 pb-20">
      
      {/* 1. BREADCRUMBS */}
      <div className="bg-[#FAF4ED] border-b border-[#FCE7ED] py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs text-[#8B6258]">
          <nav className="flex items-center gap-2">
            <Link to="/" className="hover:text-[#D94D7D]">Home</Link>
            <span>/</span>
            <Link to="/recipes" className="hover:text-[#D94D7D]">Recipes</Link>
            <span>/</span>
            <span className="font-semibold text-[#4A322C] truncate max-w-[200px] sm:max-w-xs">
              {recipe.title}
            </span>
          </nav>
          
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1 text-xs text-[#D94D7D] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Recipes
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* 2. RECIPE HEADER */}
        <div className="text-center space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-[#FCE7ED] text-[#D94D7D] text-xs font-bold uppercase tracking-wider">
            {recipe.category}
          </span>
          <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#4A322C] leading-tight">
            {recipe.title}
          </h1>
          <p className="text-base text-[#8B6258] max-w-2xl mx-auto leading-relaxed">
            {recipe.summary}
          </p>

          {/* Quick Metrics Bar */}
          <div className="bg-white rounded-2xl border border-[#FCE7ED] p-4 shadow-card grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div className="space-y-0.5">
              <span className="text-[11px] text-[#A7837A] uppercase font-bold block">Prep Time</span>
              <span className="text-sm font-bold text-[#4A322C] flex items-center justify-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#D94D7D]" /> {recipe.prepTime || '25 mins'}
              </span>
            </div>
            <div className="space-y-0.5">
              <span className="text-[11px] text-[#A7837A] uppercase font-bold block">Bake Time</span>
              <span className="text-sm font-bold text-[#4A322C] flex items-center justify-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#D94D7D]" /> {recipe.bakeTime || '30 mins'}
              </span>
            </div>
            <div className="space-y-0.5">
              <span className="text-[11px] text-[#A7837A] uppercase font-bold block">Servings</span>
              <span className="text-sm font-bold text-[#4A322C] flex items-center justify-center gap-1">
                <Users className="w-3.5 h-3.5 text-[#D94D7D]" /> {recipe.servings || '8 slices'}
              </span>
            </div>
            <div className="space-y-0.5">
              <span className="text-[11px] text-[#A7837A] uppercase font-bold block">Skill Level</span>
              <span className="text-sm font-bold text-[#D94D7D] flex items-center justify-center gap-1">
                <ChefHat className="w-3.5 h-3.5" /> {recipe.difficulty || 'Easy'}
              </span>
            </div>
          </div>
        </div>

        {/* 3. HERO IMAGE & PRINT ACTION */}
        <div className="relative rounded-3xl overflow-hidden border-2 border-[#FCE7ED] shadow-luxury aspect-[16/9] bg-[#FAF4ED]">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-full h-full object-cover"
          />
          <button
            onClick={handlePrint}
            className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md px-4 py-2 rounded-full text-xs font-semibold text-[#4A322C] hover:text-[#D94D7D] shadow-md flex items-center gap-1.5 transition-colors"
          >
            <Printer className="w-3.5 h-3.5 text-[#D94D7D]" /> Print Recipe
          </button>
        </div>

        {/* 4. STORY / CHEF NOTE */}
        {recipe.story && (
          <div className="bg-[#FAF4ED] rounded-3xl p-6 sm:p-8 border border-[#F5EADB] space-y-2">
            <h3 className="font-playfair text-lg font-bold text-[#4A322C] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#D94D7D]" /> A Little Note from the Studio Kitchen
            </h3>
            <p className="text-sm text-[#8B6258] italic leading-relaxed">
              "{recipe.story}"
            </p>
          </div>
        )}

        {/* 5. INGREDIENTS WITH INTERACTIVE CHECKLIST */}
        <div className="bg-white rounded-3xl border border-[#FCE7ED] p-6 sm:p-10 shadow-card space-y-6">
          <div className="flex items-center justify-between border-b border-[#FAF4ED] pb-3">
            <h2 className="font-playfair text-2xl font-bold text-[#4A322C] flex items-center gap-2">
              <span>🥣</span> Ingredients Checklist
            </h2>
            <span className="text-xs text-[#A7837A]">Tap ingredient to check off</span>
          </div>

          <div className="space-y-6">
            {recipe.ingredients && recipe.ingredients.map((group, groupIdx) => (
              <div key={groupIdx} className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#D94D7D]">
                  {group.section}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {group.items.map((item, itemIdx) => {
                    const key = `${groupIdx}-${itemIdx}`;
                    const isChecked = !!checkedIngredients[key];
                    return (
                      <div
                        key={itemIdx}
                        onClick={() => toggleIngredient(key)}
                        className={`flex items-start gap-3 p-2.5 rounded-xl cursor-pointer transition-all border ${
                          isChecked
                            ? 'bg-[#FAF4ED] border-[#F5EADB] opacity-50 line-through text-[#A7837A]'
                            : 'bg-white border-[#FCE7ED] hover:border-[#E8A6B8] text-[#4A322C]'
                        }`}
                      >
                        <div className={`w-4 h-4 rounded-md border mt-0.5 shrink-0 flex items-center justify-center ${
                          isChecked ? 'bg-[#D94D7D] border-[#D94D7D] text-white' : 'border-[#E8A6B8]'
                        }`}>
                          {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                        </div>
                        <span className="text-xs sm:text-sm font-medium">{item}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 6. STEP-BY-STEP INSTRUCTIONS */}
        <div className="bg-white rounded-3xl border border-[#FCE7ED] p-6 sm:p-10 shadow-card space-y-6">
          <h2 className="font-playfair text-2xl font-bold text-[#4A322C] flex items-center gap-2 border-b border-[#FAF4ED] pb-3">
            <span>👩‍🍳</span> Step-by-Step Instructions
          </h2>

          <div className="space-y-6">
            {recipe.instructions && recipe.instructions.map((step, idx) => (
              <div key={idx} className="flex gap-4 items-start group">
                <div className="w-8 h-8 rounded-full bg-[#FCE7ED] text-[#D94D7D] font-bold text-sm flex items-center justify-center shrink-0 border border-[#E8A6B8] group-hover:bg-[#D94D7D] group-hover:text-white transition-colors">
                  {step.step}
                </div>
                <div className="space-y-1 flex-1">
                  <h4 className="font-playfair text-base font-bold text-[#4A322C]">
                    {step.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#8B6258] leading-relaxed">
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 7. PRO TIPS ALERT BOX */}
        {recipe.proTips && recipe.proTips.length > 0 && (
          <div className="bg-[#FAF4ED] rounded-3xl p-6 sm:p-8 border border-[#F5EADB] space-y-4">
            <h3 className="font-playfair text-lg font-bold text-[#4A322C] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#D94D7D]" /> Pastry Chef Secrets for Success
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#8B6258]">
              {recipe.proTips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#D94D7D] font-bold">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* 8. GUMROAD DIGITAL COOKBOOK PROMO CARD */}
        {featuredCookbook && (
          <div className="bg-gradient-to-r from-[#FCE7ED] to-[#FFFDF9] rounded-3xl p-6 sm:p-8 border border-[#E8A6B8] shadow-soft-pink flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center sm:text-left">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#D94D7D] bg-white px-3 py-1 rounded-full shadow-2xs">
                Complete Digital Masterclass
              </span>
              <h3 className="font-playfair text-xl sm:text-2xl font-bold text-[#4A322C]">
                Love this recipe? Get the Full 40-Page Dessert Cookbook
              </h3>
              <p className="text-xs text-[#8B6258] max-w-md">
                Unlock 15 signature bakery master recipes, printable templates, and lifetime free updates on Gumroad for only $9.99!
              </p>
            </div>

            <button
              onClick={() => buyOnGumroad(featuredCookbook)}
              className="btn-pink-gradient px-8 py-3.5 rounded-full text-xs sm:text-sm font-semibold shrink-0 flex items-center gap-2 shadow-md"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Buy on Gumroad (${(featuredCookbook.price || 9.99).toFixed(2)})</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </button>
          </div>
        )}

      </div>

    </div>
  );
}
