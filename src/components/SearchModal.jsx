import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, BookOpen, ChefHat, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function SearchModal() {
  const { searchOpen, setSearchOpen, products, recipes } = useShop();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  if (!searchOpen) return null;

  const filteredProducts = query.trim()
    ? products.filter(p =>
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.categoryName.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const filteredRecipes = query.trim()
    ? recipes.filter(r =>
        r.title.toLowerCase().includes(query.toLowerCase()) ||
        r.category.toLowerCase().includes(query.toLowerCase()) ||
        r.summary.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleSelectProduct = (id) => {
    setSearchOpen(false);
    navigate(`/product/${id}`);
  };

  const handleSelectRecipe = (id) => {
    setSearchOpen(false);
    navigate(`/recipe/${id}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/40 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-[#FCE7ED] overflow-hidden">
        
        {/* Search Input Bar */}
        <div className="p-4 sm:p-6 border-b border-[#FCE7ED] flex items-center gap-3 bg-[#FFFDF9]">
          <Search className="w-5 h-5 text-[#D94D7D]" />
          <input
            type="text"
            autoFocus
            placeholder="Search cookbooks, recipes, ingredients, brownies, cakes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 text-base text-[#4A322C] bg-transparent focus:outline-none placeholder:text-[#A7837A]"
          />
          <button
            onClick={() => setSearchOpen(false)}
            className="p-1.5 rounded-full text-[#8B6258] hover:bg-[#FCE7ED] hover:text-[#D94D7D]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-6 space-y-6">
          {query.trim() === '' ? (
            <div className="text-center py-8 text-sm text-[#8B6258]">
              <ChefHat className="w-10 h-10 mx-auto text-[#E8A6B8] mb-3 stroke-[1.5]" />
              <p>Type above to instantly search our cookbooks, PDF guides, and recipes.</p>
              <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
                <span className="text-xs text-[#A7837A]">Trending searches:</span>
                {['Strawberry Cake', 'Pistachio Brownies', 'Macarons', 'Cupcakes', 'Cookbook'].map((tag, i) => (
                  <button
                    key={i}
                    onClick={() => setQuery(tag)}
                    className="text-xs px-3 py-1 rounded-full bg-[#FAF4ED] text-[#D94D7D] hover:bg-[#FCE7ED] border border-[#F5EADB]"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : filteredProducts.length === 0 && filteredRecipes.length === 0 ? (
            <div className="text-center py-8 text-sm text-[#8B6258]">
              <p>No results found for "{query}". Try checking your spelling or search for "Cake", "Brownie", or "Cookbook".</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Products match */}
              {filteredProducts.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#D94D7D] mb-3 flex items-center gap-2">
                    <BookOpen className="w-4 h-4" /> Digital Cookbooks & Guides ({filteredProducts.length})
                  </h4>
                  <div className="space-y-2">
                    {filteredProducts.map(product => (
                      <div
                        key={product.id}
                        onClick={() => handleSelectProduct(product.id)}
                        className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-[#FAF4ED] cursor-pointer transition-colors border border-transparent hover:border-[#FCE7ED]"
                      >
                        <img
                          src={product.image || ''}
                          alt={product.title || 'Product'}
                          className="w-12 h-12 rounded-xl object-cover bg-[#FAF4ED]"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-[#4A322C] truncate">{product.title}</p>
                          <p className="text-xs text-[#8B6258]">{product.categoryName} • ${product.price}</p>
                        </div>
                        <span className="text-xs font-medium text-[#D94D7D] flex items-center gap-1">
                          View <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Recipes match */}
              {filteredRecipes.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#D94D7D] mb-3 flex items-center gap-2">
                    <ChefHat className="w-4 h-4" /> Free Recipes & Tutorials ({filteredRecipes.length})
                  </h4>
                  <div className="space-y-2">
                    {filteredRecipes.map(recipe => (
                      <div
                        key={recipe.id}
                        onClick={() => handleSelectRecipe(recipe.id)}
                        className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-[#FAF4ED] cursor-pointer transition-colors border border-transparent hover:border-[#FCE7ED]"
                      >
                        <img
                          src={recipe.image || ''}
                          alt={recipe.title || 'Recipe'}
                          className="w-12 h-12 rounded-xl object-cover bg-[#FAF4ED]"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-[#4A322C] truncate">{recipe.title}</p>
                          <p className="text-xs text-[#8B6258]">{recipe.category} • {recipe.readTime} read</p>
                        </div>
                        <span className="text-xs font-medium text-[#D94D7D] flex items-center gap-1">
                          Read <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
