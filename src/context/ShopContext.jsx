import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialProducts, initialCategories, initialRecipes } from '../data/mockData';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { saveRecipesToIDB, loadRecipesFromIDB } from '../utils/dbStorage';

const ShopContext = createContext();

export function ShopProvider({ children }) {
  // Products state backed by localStorage and Supabase Cloud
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

  // Recipes state backed by IndexedDB, localStorage and Supabase Cloud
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

  // Cloud sync loading indicator
  const [isSyncing, setIsSyncing] = useState(false);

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

  // Fetch real-time products & recipes from Supabase & IndexedDB on mount
  useEffect(() => {
    async function initData() {
      // 1. Try loading full recipes from IndexedDB (supports large PDFs)
      try {
        const idbRecipes = await loadRecipesFromIDB();
        if (idbRecipes && idbRecipes.length > 0) {
          setRecipes(idbRecipes);
        }
      } catch (e) {}

      // 2. Fetch from Supabase Cloud
      if (!isSupabaseConfigured) return;

      try {
        const { data: dbProducts, error: prodErr } = await supabase
          .from('products')
          .select('*')
          .order('created_at', { ascending: false });

        if (!prodErr && dbProducts && dbProducts.length > 0) {
          setProducts(dbProducts);
          try {
            localStorage.setItem('sweetoven_products', JSON.stringify(dbProducts));
          } catch (e) {}
        }

        const { data: dbRecipes, error: recErr } = await supabase
          .from('recipes')
          .select('*')
          .order('created_at', { ascending: false });

        if (!recErr && dbRecipes && dbRecipes.length > 0) {
          setRecipes(dbRecipes);
          saveRecipesToIDB(dbRecipes);
        }
      } catch (err) {
        // Fallback smoothly to local data if network fails
      }
    }

    initData();
  }, []);

  // Save changes locally in localStorage & IndexedDB as offline cache
  useEffect(() => {
    try {
      localStorage.setItem('sweetoven_products', JSON.stringify(products));
    } catch (e) {}
  }, [products]);

  useEffect(() => {
    // 1. Always save full recipes (including large Base64 PDFs) to IndexedDB
    saveRecipesToIDB(recipes);

    // 2. Save to localStorage with quota protection
    try {
      localStorage.setItem('sweetoven_recipes', JSON.stringify(recipes));
    } catch (quotaErr) {
      // If large Base64 PDF exceeds 5MB localStorage quota, strip base64 from localStorage
      // while IndexedDB retains the full file!
      try {
        const trimmed = recipes.map(r => {
          if (r.pdfUrl && r.pdfUrl.startsWith('data:')) {
            return { ...r, pdfUrl: '' };
          }
          return r;
        });
        localStorage.setItem('sweetoven_recipes', JSON.stringify(trimmed));
      } catch (e) {}
    }
  }, [recipes]);

  useEffect(() => {
    try {
      localStorage.setItem('sweetoven_wishlist', JSON.stringify(wishlist));
    } catch (e) {}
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
    
    setTimeout(() => {
      window.open(url, '_blank', 'noopener,noreferrer');
    }, 450);
  };

  // Admin Product CRUD (Syncs to State, LocalStorage, and Supabase Database)
  const updateProduct = async (updatedProduct) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    showToast('Product successfully updated! ✨', 'success');

    if (isSupabaseConfigured) {
      try {
        await supabase.from('products').upsert([updatedProduct]);
      } catch (err) {
        // Silently preserve local update
      }
    }
  };

  const addProduct = async (newProduct) => {
    const productWithDate = {
      ...newProduct,
      created_at: newProduct.created_at || new Date().toISOString()
    };
    setProducts(prev => [productWithDate, ...prev]);
    showToast('New product created! 🍰', 'success');

    if (isSupabaseConfigured) {
      try {
        await supabase.from('products').upsert([productWithDate]);
      } catch (err) {
        // Silently preserve local update
      }
    }
  };

  const deleteProduct = async (productId) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    showToast('Product removed.', 'info');

    if (isSupabaseConfigured) {
      try {
        await supabase.from('products').delete().eq('id', productId);
      } catch (err) {
        // Silently preserve local update
      }
    }
  };

  const resetToDefaults = async () => {
    setProducts(initialProducts);
    setRecipes(initialRecipes);
    localStorage.removeItem('sweetoven_products');
    localStorage.removeItem('sweetoven_recipes');
    showToast('Reset all data to default mockups.', 'info');

    if (isSupabaseConfigured) {
      try {
        // Sync defaults to Supabase
        await supabase.from('products').upsert(initialProducts);
        await supabase.from('recipes').upsert(initialRecipes);
      } catch (e) {}
    }
  };

  // One-click manual push of local products/recipes to Supabase
  const syncAllToSupabase = async () => {
    if (!isSupabaseConfigured) {
      showToast('Supabase is not configured yet. Check your .env or Vercel variables.', 'info');
      return false;
    }

    setIsSyncing(true);
    try {
      if (products.length > 0) {
        const { error: pErr } = await supabase.from('products').upsert(products);
        if (pErr) throw pErr;
      }
      if (recipes.length > 0) {
        const { error: rErr } = await supabase.from('recipes').upsert(recipes);
        if (rErr) throw rErr;
      }
      showToast('All products & recipes successfully synced to Supabase! 🚀', 'success');
      return true;
    } catch (error) {
      showToast(`Sync failed: ${error.message || 'Make sure products table exists in Supabase'}`, 'info');
      return false;
    } finally {
      setIsSyncing(false);
    }
  };

  // Admin Recipe CRUD
  const updateRecipe = async (updatedRecipe) => {
    setRecipes(prev => {
      const updated = prev.map(r => r.id === updatedRecipe.id ? updatedRecipe : r);
      saveRecipesToIDB(updated);
      return updated;
    });
    showToast('Recipe updated! 🍓', 'success');

    if (isSupabaseConfigured) {
      try {
        const { error: sbErr } = await supabase.from('recipes').upsert([updatedRecipe]);
        if (sbErr) {
          console.warn('Supabase recipe update error:', sbErr);
          if (sbErr.message && sbErr.message.includes('pdfUrl')) {
            showToast('Saved locally! Note: Run the SQL query in Supabase to sync PDF to cloud.', 'info');
          }
        }
      } catch (err) {
        console.warn('Recipe cloud sync failed:', err);
      }
    }
  };

  const addRecipe = async (newRecipe) => {
    const recipeWithDate = {
      ...newRecipe,
      created_at: newRecipe.created_at || new Date().toISOString()
    };
    setRecipes(prev => {
      const updated = [recipeWithDate, ...prev];
      saveRecipesToIDB(updated);
      return updated;
    });
    showToast('New recipe published! 🎂', 'success');

    if (isSupabaseConfigured) {
      try {
        const { error: sbErr } = await supabase.from('recipes').upsert([recipeWithDate]);
        if (sbErr) {
          console.warn('Supabase recipe insert error:', sbErr);
          if (sbErr.message && sbErr.message.includes('pdfUrl')) {
            showToast('Saved locally! Note: Run the SQL query in Supabase to sync PDF to cloud.', 'info');
          }
        }
      } catch (err) {
        console.warn('Recipe cloud sync failed:', err);
      }
    }
  };

  const deleteRecipe = async (recipeId) => {
    setRecipes(prev => prev.filter(r => r.id !== recipeId));
    showToast('Recipe removed.', 'info');

    if (isSupabaseConfigured) {
      try {
        await supabase.from('recipes').delete().eq('id', recipeId);
      } catch (err) {}
    }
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
      resetToDefaults,
      syncAllToSupabase,
      isSyncing,
      isSupabaseConfigured
    }}>
      {children}
    </ShopContext.Provider>
  );
}

export const useShop = () => useContext(ShopContext);
