import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialProducts, initialCategories, initialRecipes } from '../data/mockData';

const ShopContext = createContext();

export function ShopProvider({ children }) {
  // Products state backed by localStorage
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('sweetoven_products');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      } catch (e) {
        // Fallback to initial
      }
    }
    return initialProducts;
  });

  // Recipes state backed by localStorage
  const [recipes, setRecipes] = useState(() => {
    const saved = localStorage.getItem('sweetoven_recipes');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      } catch (e) {
        // Fallback to initial
      }
    }
    return initialRecipes;
  });

  // Categories
  const [categories] = useState(initialCategories);

  // Wishlist
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('sweetoven_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  // Global search modal open state
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Toast notifications
  const [toast, setToast] = useState(null);

  // Save changes
  useEffect(() => {
    localStorage.setItem('sweetoven_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('sweetoven_recipes', JSON.stringify(recipes));
  }, [recipes]);

  useEffect(() => {
    localStorage.setItem('sweetoven_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Toggle wishlist
  const toggleWishlist = (productId) => {
    setWishlist(prev => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from your wishlist ❤️', 'info');
        return prev.filter(id => id !== productId);
      } else {
        showToast('Added to your wishlist! 🧁', 'success');
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId) => wishlist.includes(productId);

  // Purchase redirect via Gumroad
  const buyOnGumroad = (product) => {
    if (!product) return;
    const url = product.gumroadUrl || `https://sweetovenstudio.gumroad.com/l/${product.id}`;
    showToast(`Redirecting to Gumroad for instant download... 🧁`, 'success');
    
    // If Gumroad overlay script is loaded, we can trigger Gumroad or standard new window open
    setTimeout(() => {
      window.open(url, '_blank', 'noopener,noreferrer');
    }, 450);
  };

  // Admin Product CRUD
  const updateProduct = (updatedProduct) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    showToast('Product successfully updated! ✨', 'success');
  };

  const addProduct = (newProduct) => {
    setProducts(prev => [newProduct, ...prev]);
    showToast('New product created! 🍰', 'success');
  };

  const deleteProduct = (productId) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    showToast('Product removed.', 'info');
  };

  const resetToDefaults = () => {
    setProducts(initialProducts);
    setRecipes(initialRecipes);
    localStorage.removeItem('sweetoven_products');
    localStorage.removeItem('sweetoven_recipes');
    showToast('Reset all data to default mockups.', 'info');
  };

  // Admin Recipe CRUD
  const updateRecipe = (updatedRecipe) => {
    setRecipes(prev => prev.map(r => r.id === updatedRecipe.id ? updatedRecipe : r));
    showToast('Recipe updated! 🍓', 'success');
  };

  const addRecipe = (newRecipe) => {
    setRecipes(prev => [newRecipe, ...prev]);
    showToast('New recipe published! 🎂', 'success');
  };

  const deleteRecipe = (recipeId) => {
    setRecipes(prev => prev.filter(r => r.id !== recipeId));
    showToast('Recipe removed.', 'info');
  };

  return (
    <ShopContext.Provider value={{
      products,
      categories,
      recipes,
      wishlist,
      toggleWishlist,
      isInWishlist,
      buyOnGumroad,
      searchOpen,
      setSearchOpen,
      searchQuery,
      setSearchQuery,
      toast,
      showToast,
      updateProduct,
      addProduct,
      deleteProduct,
      updateRecipe,
      addRecipe,
      deleteRecipe,
      resetToDefaults
    }}>
      {children}
    </ShopContext.Provider>
  );
}

export const useShop = () => useContext(ShopContext);
