import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChefHat, 
  Clock, 
  Calendar, 
  ArrowRight, 
  Sparkles, 
  Search,
  BookOpen,
  FileText
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function Recipes() {
  const { recipes } = useShop();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchFilter, setSearchFilter] = useState('');

  const categories = [
    { id: 'All', name: 'All Recipes', icon: '🧁' },
    { id: 'Cakes', name: 'Cakes', icon: '🍰' },
    { id: 'Cupcakes', name: 'Cupcakes', icon: '🧁' },
    { id: 'Cookies', name: 'Cookies', icon: '🍪' },
    { id: 'Brownies', name: 'Brownies', icon: '🍫' },
    { id: 'Macarons', name: 'Macarons', icon: '🍥' },
    { id: 'Baking Tips', name: 'Baking Tips', icon: '👩‍🍳' },
    { id: 'Beginner Guides', name: 'Beginner Guides', icon: '📖' },
  ];

  const filteredRecipes = recipes.filter(recipe => {
    const matchesCategory = selectedCategory === 'All' || recipe.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch = !searchFilter.trim() || 
      recipe.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
      recipe.summary.toLowerCase().includes(searchFilter.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-12 pb-20">
      
      {/* 1. TOP BANNER (Matching Mockup Image 8) */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#FCE7ED] via-[#FFFDF9] to-[#FAF4ED] border-b border-[#FCE7ED] py-12 md:py-16 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 relative z-10">
          <div className="inline-block">
            <div className="ribbon-banner px-10 py-3 rounded-full inline-flex items-center gap-3 shadow-md">
              <span className="text-white text-xl">🤍</span>
              <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide text-white">
                Baking Blog & Recipes
              </h1>
              <span className="text-white text-xl">🤍</span>
            </div>
          </div>
          <p className="text-sm sm:text-base text-[#8B6258] font-medium tracking-wide">
            Delicious Recipes • Baking Guides • Tips & Inspiration
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* 2. CATEGORY PILL TABS (Matching Mockup Image 8) */}
        <div className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map(cat => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all shrink-0 border ${
                  isActive
                    ? 'bg-[#FCE7ED] border-[#E8A6B8] text-[#D94D7D] shadow-sm'
                    : 'bg-white border-[#FCE7ED] text-[#4A322C] hover:bg-[#FAF4ED]'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Search bar inside blog */}
        <div className="max-w-md mx-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Search recipes, ingredients or baking guides..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-full bg-white border border-[#E8A6B8]/50 focus:outline-none focus:border-[#D94D7D] text-[#4A322C] shadow-xs"
            />
            <Search className="w-4 h-4 text-[#A7837A] absolute left-3.5 top-3" />
          </div>
        </div>

        {/* 3. RECIPE CARDS GRID (Matching Mockup Image 8) */}
        {filteredRecipes.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-[#FCE7ED] space-y-3">
            <p className="text-[#4A322C] font-semibold">No recipes found for "{searchFilter}".</p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchFilter(''); }}
              className="btn-pink-gradient px-6 py-2 rounded-full text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredRecipes.map(recipe => (
              <div
                key={recipe.id}
                className="bg-white rounded-3xl border border-[#FCE7ED] overflow-hidden shadow-card hover:shadow-luxury transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Image container */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#FAF4ED]">
                    {recipe.featured && (
                      <div className="absolute top-3 left-3 z-10 bg-[#D94D7D] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-sm">
                        Featured
                      </div>
                    )}
                    {recipe.pdfUrl && (
                      <span className="absolute top-3 right-3 z-10 bg-white/95 backdrop-blur-xs text-[#D94D7D] border border-[#E8A6B8] text-[10px] font-bold px-2.5 py-1 rounded-full shadow-xs flex items-center gap-1">
                        <FileText className="w-3 h-3" /> Free PDF
                      </span>
                    )}
                    <span className="absolute bottom-3 right-3 z-10 bg-white/90 text-[#4A322C] text-[10px] font-bold px-2.5 py-1 rounded-full shadow-xs">
                      {recipe.category}
                    </span>
                    <img
                      src={recipe.image || ''}
                      alt={recipe.title || 'Recipe'}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-2">
                    <h3 className="font-playfair text-xl font-bold text-[#4A322C] group-hover:text-[#D94D7D] transition-colors line-clamp-1">
                      {recipe.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#8B6258] line-clamp-2 leading-relaxed">
                      {recipe.summary}
                    </p>
                  </div>
                </div>

                {/* Footer with Date, Read Time, Button (Matching Mockup Image 8) */}
                <div className="p-6 pt-0 border-t border-[#FAF4ED] mt-2 flex items-center justify-between text-xs text-[#A7837A]">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#D94D7D]" />
                      {recipe.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#D94D7D]" />
                      Read: {recipe.readTime}
                    </span>
                  </div>

                  <Link
                    to={`/recipe/${recipe.id}`}
                    className="btn-pink-gradient px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1 group/btn"
                  >
                    <span>Read Recipe</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                  </Link>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>

    </div>
  );
}
