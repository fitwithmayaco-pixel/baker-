import React, { useState } from 'react';
import { 
  Plus, 
  Edit3, 
  Trash2, 
  Save, 
  X, 
  ExternalLink, 
  RotateCcw, 
  CheckCircle2, 
  Sparkles, 
  BookOpen, 
  ChefHat, 
  DollarSign, 
  Layers, 
  Info, 
  HelpCircle, 
  FileText,
  Upload,
  Image as ImageIcon
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { openPdfInNewTab } from '../utils/pdfHelper';

export default function Admin() {
  const { 
    products, 
    recipes, 
    updateProduct, 
    addProduct, 
    deleteProduct,
    updateRecipe,
    addRecipe,
    deleteRecipe,
    resetToDefaults,
    showToast,
    syncAllToSupabase,
    isSyncing,
    isSupabaseConfigured
  } = useShop();

  const [activeTab, setActiveTab] = useState('products'); // 'products', 'recipes', 'guide'
  
  // Product Edit Modal State
  const [editingProduct, setEditingProduct] = useState(null);
  const [isNewProduct, setIsNewProduct] = useState(false);
  const [galleryUrlInput, setGalleryUrlInput] = useState('');

  // Recipe Edit Modal State
  const [editingRecipe, setEditingRecipe] = useState(null);
  const [isNewRecipe, setIsNewRecipe] = useState(false);

  // Open Product Editor
  const handleEditProduct = (prod) => {
    setEditingProduct({
      ...prod,
      gallery: Array.isArray(prod.gallery) ? [...prod.gallery] : []
    });
    setGalleryUrlInput('');
    setIsNewProduct(false);
  };

  const handleCreateNewProduct = () => {
    setEditingProduct({
      id: `product-${Date.now()}`,
      title: 'New Digital Baking Guide',
      subtitle: 'Step-by-Step Recipe • Printable PDF',
      price: 4.99,
      originalPrice: 9.99,
      category: 'cookbooks',
      categoryName: 'Cookbooks',
      badge: 'New',
      rating: 5.0,
      reviewCount: 1,
      fileFormat: 'Digital Recipe (PDF)',
      pages: 15,
      recipesCount: 1,
      skillLevel: 'Beginner',
      gumroadUrl: 'https://sweetovenstudio.gumroad.com/l/your-product-slug',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
      gallery: [], // Optional additional detail images
      description: 'A newly added digital recipe guide from Sweet Oven Studio.',
      whatsIncluded: [
        'Printable high-resolution PDF',
        'Step-by-step instructions with troubleshooting notes',
        'Grams and US Cup measurements',
        'Instant download after purchase'
      ],
      recipeList: [
        'Signature Recipe Guide'
      ],
      featured: true,
      isBestseller: false
    });
    setGalleryUrlInput('');
    setIsNewProduct(true);
  };

  // Cover image file upload handler (FileReader -> Base64)
  const handleCoverFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast('Image file should be less than 5MB', 'info');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      setEditingProduct(prev => ({
        ...prev,
        image: event.target.result
      }));
      showToast('Cover image uploaded successfully! 📸', 'success');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // Recipe image file upload handler (FileReader -> Base64)
  const handleRecipeImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast('Image file should be less than 5MB', 'info');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      setEditingRecipe(prev => ({
        ...prev,
        image: event.target.result
      }));
      showToast('Recipe image uploaded successfully! 📸', 'success');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // Recipe PDF upload handler (Direct Supabase Storage CDN upload or Base64 data URL)
  const handleRecipePdfUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      showToast('Please select a valid PDF file (.pdf)', 'info');
      return;
    }
    if (file.size > 25 * 1024 * 1024) {
      showToast('PDF file size should be less than 25MB', 'info');
      return;
    }

    const fileSizeStr = (file.size / (1024 * 1024)).toFixed(1) + ' MB';
    showToast('Attaching PDF... 📄', 'info');

    // 1. Try uploading to Supabase Storage bucket 'recipe-pdfs' if configured
    let uploadedUrl = null;
    if (isSupabaseConfigured) {
      try {
        const cleanName = `recipe-${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
        const { data: stData, error: stErr } = await supabase.storage
          .from('recipe-pdfs')
          .upload(cleanName, file, { cacheControl: '3600', upsert: true });

        if (!stErr && stData?.path) {
          const { data: pubData } = supabase.storage
            .from('recipe-pdfs')
            .getPublicUrl(stData.path);
          if (pubData?.publicUrl) {
            uploadedUrl = pubData.publicUrl;
            showToast('PDF uploaded to Supabase Storage! 🚀', 'success');
          }
        }
      } catch (e) {
        // Fallback to local Base64
      }
    }

    if (uploadedUrl) {
      setEditingRecipe(prev => ({
        ...prev,
        pdfUrl: uploadedUrl,
        pdfName: file.name,
        pdfSize: fileSizeStr
      }));
    } else {
      // 2. Fallback to FileReader Base64
      const reader = new FileReader();
      reader.onload = (event) => {
        setEditingRecipe(prev => ({
          ...prev,
          pdfUrl: event.target.result,
          pdfName: file.name,
          pdfSize: fileSizeStr
        }));
        showToast('Recipe PDF attached! 📄', 'success');
      };
      reader.readAsDataURL(file);
    }

    e.target.value = '';
  };

  // Multi-file gallery detail images upload handler
  const handleGalleryFilesUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    let loadedCount = 0;
    const newImages = [];

    files.forEach(file => {
      if (file.size > 5 * 1024 * 1024) {
        showToast(`Skipped ${file.name} (exceeds 5MB)`, 'info');
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        newImages.push(event.target.result);
        loadedCount++;
        if (loadedCount === files.length) {
          setEditingProduct(prev => ({
            ...prev,
            gallery: [...(prev.gallery || []), ...newImages]
          }));
          showToast(`${newImages.length} detail image(s) added! 🖼️`, 'success');
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  // Add detail image via URL
  const handleAddGalleryUrl = () => {
    if (!galleryUrlInput.trim()) return;
    setEditingProduct(prev => ({
      ...prev,
      gallery: [...(prev.gallery || []), galleryUrlInput.trim()]
    }));
    setGalleryUrlInput('');
    showToast('Detail image URL added! 🖼️', 'success');
  };

  // Remove gallery image by index
  const handleRemoveGalleryImage = (indexToRemove) => {
    setEditingProduct(prev => ({
      ...prev,
      gallery: (prev.gallery || []).filter((_, idx) => idx !== indexToRemove)
    }));
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!editingProduct.title.trim()) {
      showToast('Please enter a product title', 'info');
      return;
    }
    if (isNewProduct) {
      addProduct(editingProduct);
    } else {
      updateProduct(editingProduct);
    }
    setEditingProduct(null);
  };

  // Open Recipe Editor
  const handleEditRecipe = (rec) => {
    setEditingRecipe({ ...rec });
    setIsNewRecipe(false);
  };

  const handleCreateNewRecipe = () => {
    setEditingRecipe({
      id: `recipe-${Date.now()}`,
      title: 'New Studio Recipe',
      category: 'Cakes',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      readTime: '4 min',
      prepTime: '20 mins',
      bakeTime: '25 mins',
      servings: '8 slices',
      difficulty: 'Easy',
      featured: false,
      image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80',
      pdfUrl: '',
      pdfName: '',
      pdfSize: '',
      summary: 'A delightful and tested homemade recipe from our studio kitchen.',
      story: 'Created with love for passionate home bakers.',
      ingredients: [
        { section: 'Main Ingredients', items: ['200g flour', '150g sugar', '2 eggs', '100g butter'] }
      ],
      instructions: [
        { step: 1, title: 'Mix & Bake', text: 'Preheat oven to 350°F (175°C). Combine ingredients and bake for 25 mins.' }
      ],
      proTips: ['Use room temperature ingredients for the fluffiest texture.']
    });
    setIsNewRecipe(true);
  };

  const handleSaveRecipe = (e) => {
    e.preventDefault();
    if (!editingRecipe.title.trim()) {
      showToast('Please enter a recipe title', 'info');
      return;
    }
    if (isNewRecipe) {
      addRecipe(editingRecipe);
    } else {
      updateRecipe(editingRecipe);
    }
    setEditingRecipe(null);
  };

  return (
    <div className="space-y-12 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
      
      {/* Top Admin Header */}
      <div className="bg-gradient-to-r from-[#FAF4ED] via-white to-[#FCE7ED] p-6 sm:p-8 rounded-3xl border border-[#FCE7ED] shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FCE7ED] text-[#D94D7D] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Studio Management
          </div>
          <h1 className="font-playfair text-2xl sm:text-3xl font-bold text-[#4A322C]">
            Sweet Oven Studio — Admin Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-[#8B6258]">
            Manage your digital products, update Gumroad purchasing links, and publish blog recipes easily.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={syncAllToSupabase}
            disabled={isSyncing}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl btn-pink-gradient text-xs font-semibold shadow-2xs transition-colors shrink-0 disabled:opacity-50"
            title="Save your products and recipes to Supabase Database so all browsers and visitors can see them"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isSyncing ? 'Syncing to Cloud...' : 'Sync to Supabase Cloud'}</span>
          </button>

          <button
            onClick={() => {
              if (window.confirm('Reset all products and recipes to the default studio mockups?')) {
                resetToDefaults();
              }
            }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#E8A6B8] text-xs font-semibold text-[#8B6258] hover:text-[#D94D7D] hover:bg-[#FAF4ED] shadow-2xs transition-colors shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Default Data
          </button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#FCE7ED] shadow-card">
          <span className="text-[11px] font-bold text-[#A7837A] uppercase block">Total Products</span>
          <span className="font-playfair text-2xl font-bold text-[#D94D7D]">{products.length}</span>
          <span className="text-[11px] text-[#8B6258] block mt-1">Stored on Gumroad</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#FCE7ED] shadow-card">
          <span className="text-[11px] font-bold text-[#A7837A] uppercase block">Free Recipes</span>
          <span className="font-playfair text-2xl font-bold text-[#4A322C]">{recipes.length}</span>
          <span className="text-[11px] text-[#8B6258] block mt-1">Blog master guides</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#FCE7ED] shadow-card">
          <span className="text-[11px] font-bold text-[#A7837A] uppercase block">Fulfillment Engine</span>
          <span className="font-playfair text-2xl font-bold text-[#D94D7D]">Gumroad</span>
          <span className="text-[11px] text-[#8B6258] block mt-1">Instant PDF delivery</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#FCE7ED] shadow-card">
          <span className="text-[11px] font-bold text-[#A7837A] uppercase block">Checkout Setup</span>
          <span className="font-playfair text-2xl font-bold text-[#4A322C]">Active</span>
          <span className="text-[11px] text-emerald-600 block mt-1 font-semibold">✓ Direct Link Redirection</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-3 border-b border-[#FCE7ED] pb-3 overflow-x-auto">
        <button
          onClick={() => setActiveTab('products')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
            activeTab === 'products'
              ? 'bg-[#D94D7D] text-white shadow-soft-pink'
              : 'bg-white text-[#4A322C] border border-[#FCE7ED] hover:bg-[#FAF4ED]'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Manage Products & Gumroad Links ({products.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('recipes')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
            activeTab === 'recipes'
              ? 'bg-[#D94D7D] text-white shadow-soft-pink'
              : 'bg-white text-[#4A322C] border border-[#FCE7ED] hover:bg-[#FAF4ED]'
          }`}
        >
          <ChefHat className="w-4 h-4" />
          <span>Manage Blog Recipes ({recipes.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('guide')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
            activeTab === 'guide'
              ? 'bg-[#D94D7D] text-white shadow-soft-pink'
              : 'bg-white text-[#4A322C] border border-[#FCE7ED] hover:bg-[#FAF4ED]'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Admin Handover & Gumroad Guide</span>
        </button>
      </div>

      {/* TAB 1: PRODUCTS MANAGEMENT */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-playfair text-xl font-bold text-[#4A322C]">All Digital Products</h3>
              <p className="text-xs text-[#8B6258]">
                Click "Edit" on any product below to update its title, price, or <strong>Gumroad URL</strong>.
              </p>
            </div>
            <button
              onClick={handleCreateNewProduct}
              className="btn-pink-gradient px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Product</span>
            </button>
          </div>

          <div className="bg-white rounded-3xl border border-[#FCE7ED] shadow-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm text-[#4A322C]">
                <thead className="bg-[#FAF4ED] text-[11px] font-bold text-[#8B6258] uppercase border-b border-[#F5EADB]">
                  <tr>
                    <th className="p-4">Product</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Badge</th>
                    <th className="p-4">Gumroad Purchasing Link</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#FAF4ED]">
                  {products.map(prod => (
                    <tr key={prod.id} className="hover:bg-[#FFFDF9] transition-colors">
                      <td className="p-4 flex items-center gap-3">
                        <img
                          src={prod.image || ''}
                          alt={prod.title || 'Product'}
                          className="w-12 h-12 rounded-xl object-cover shrink-0 bg-[#FAF4ED]"
                        />
                        <div className="min-w-0 max-w-xs">
                          <p className="font-bold text-[#4A322C] truncate">{prod.title}</p>
                          <p className="text-[11px] text-[#A7837A] truncate">{prod.pages} Pages • {prod.fileFormat}</p>
                        </div>
                      </td>
                      <td className="p-4 font-medium text-[#8B6258]">{prod.categoryName}</td>
                      <td className="p-4 font-bold text-[#D94D7D]">${prod.price.toFixed(2)}</td>
                      <td className="p-4">
                        {prod.badge ? (
                          <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#FCE7ED] text-[#D94D7D]">
                            {prod.badge}
                          </span>
                        ) : (
                          <span className="text-[#A7837A] text-[11px]">—</span>
                        )}
                      </td>
                      <td className="p-4 max-w-xs">
                        <a
                          href={prod.gumroadUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs text-[#D94D7D] hover:underline flex items-center gap-1 truncate"
                        >
                          <span className="truncate">{prod.gumroadUrl || 'Not set yet'}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEditProduct(prod)}
                            className="p-1.5 rounded-lg bg-[#FAF4ED] text-[#4A322C] hover:bg-[#FCE7ED] hover:text-[#D94D7D] transition-colors"
                            title="Edit Product"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm(`Delete "${prod.title}"?`)) {
                                deleteProduct(prod.id);
                              }
                            }}
                            className="p-1.5 rounded-lg bg-[#FAF4ED] text-[#4A322C] hover:bg-rose-50 hover:text-rose-600 transition-colors"
                            title="Delete Product"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: RECIPES MANAGEMENT */}
      {activeTab === 'recipes' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-playfair text-xl font-bold text-[#4A322C]">All Free Baking Recipes</h3>
              <p className="text-xs text-[#8B6258]">
                Publish and edit step-by-step dessert recipes and baking tips for your blog.
              </p>
            </div>
            <button
              onClick={handleCreateNewRecipe}
              className="btn-pink-gradient px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Publish New Recipe</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes.map(rec => (
              <div key={rec.id} className="bg-white rounded-3xl border border-[#FCE7ED] p-4 shadow-card flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <img
                    src={rec.image || ''}
                    alt={rec.title || 'Recipe'}
                    className="w-full h-36 object-cover rounded-2xl bg-[#FAF4ED]"
                  />
                  <div>
                    <span className="text-[10px] font-bold text-[#D94D7D] uppercase">{rec.category}</span>
                    <h4 className="font-playfair text-base font-bold text-[#4A322C] line-clamp-1">{rec.title}</h4>
                    <p className="text-xs text-[#8B6258] line-clamp-2 mt-1">{rec.summary}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#FAF4ED] text-xs">
                  <span className="text-[#A7837A]">{rec.date}</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEditRecipe(rec)}
                      className="px-3 py-1 rounded-lg bg-[#FAF4ED] text-[#D94D7D] font-semibold hover:bg-[#FCE7ED]"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`Delete recipe "${rec.title}"?`)) {
                          deleteRecipe(rec.id);
                        }
                      }}
                      className="p-1 rounded-lg text-rose-500 hover:bg-rose-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: ADMIN HANDOVER & GUMROAD USAGE INSTRUCTIONS */}
      {activeTab === 'guide' && (
        <div className="bg-white rounded-3xl border border-[#FCE7ED] p-6 sm:p-10 shadow-card space-y-8 max-w-4xl text-sm text-[#4A322C] leading-relaxed">
          
          <div className="space-y-2 border-b border-[#FAF4ED] pb-4">
            <h3 className="font-playfair text-2xl font-bold text-[#4A322C]">
              Admin Handover & Gumroad Setup Instructions
            </h3>
            <p className="text-xs text-[#8B6258]">
              Follow this easy guide to connect your real Gumroad products and manage website content.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-playfair text-lg font-bold text-[#D94D7D] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FCE7ED] text-[#D94D7D] flex items-center justify-center text-xs">1</span>
              How Gumroad Direct Purchasing Works
            </h4>
            <p className="text-[#8B6258]">
              The website is designed so that when users click any <strong>"Buy on Gumroad"</strong>, <strong>"Add to Cart"</strong>, or <strong>"Instant Download"</strong> button, they are redirected straight to your product checkout page on Gumroad. There is no confusing cart or merchant account to manage on the website itself — Gumroad takes care of 100% of the payments, currency conversions, taxes, fraud protection, and instant PDF delivery.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-playfair text-lg font-bold text-[#D94D7D] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FCE7ED] text-[#D94D7D] flex items-center justify-center text-xs">2</span>
              How to Put Your Real Gumroad Link on Any Product
            </h4>
            <ol className="list-decimal pl-5 space-y-2 text-[#8B6258]">
              <li>Log in to your <strong>Gumroad</strong> dashboard (<a href="https://gumroad.com" target="_blank" rel="noreferrer" className="text-[#D94D7D] underline">gumroad.com</a>).</li>
              <li>Create a new digital product (e.g. upload your 40-page PDF cookbook or single recipe PDF).</li>
              <li>Publish the product and copy its shareable URL (for example: <code className="bg-[#FAF4ED] px-2 py-0.5 rounded text-xs text-[#D94D7D]">https://sweetovenstudio.gumroad.com/l/ultimate-cookbook</code>).</li>
              <li>Go to this Admin Dashboard's <strong>"Manage Products"</strong> tab and click <strong>"Edit"</strong> on the matching product.</li>
              <li>Paste your Gumroad URL into the <strong>Gumroad URL</strong> field and click <strong>"Save Product Changes"</strong>!</li>
              <li>The button on the Home page, Shop page, and Product Details page now points directly to your live Gumroad product!</li>
            </ol>
          </div>

          <div className="space-y-4">
            <h4 className="font-playfair text-lg font-bold text-[#D94D7D] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FCE7ED] text-[#D94D7D] flex items-center justify-center text-xs">3</span>
              Editing Brand Styling & Imagery
            </h4>
            <p className="text-[#8B6258]">
              The website has been styled with the exact luxury pink and cream color palette requested:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs font-semibold pt-2">
              <div className="p-3 rounded-xl bg-[#E8A6B8] text-white">#E8A6B8<br/><span className="text-[10px] font-normal">Blush Pink</span></div>
              <div className="p-3 rounded-xl bg-[#F7EBDD] text-[#4A322C]">#F7EBDD<br/><span className="text-[10px] font-normal">Cream</span></div>
              <div className="p-3 rounded-xl bg-white border border-[#E8A6B8] text-[#4A322C]">#FFFFFF<br/><span className="text-[10px] font-normal">White</span></div>
              <div className="p-3 rounded-xl bg-[#D94D7D] text-white">#D94D7D<br/><span className="text-[10px] font-normal">Deep Pink</span></div>
              <div className="p-3 rounded-xl bg-[#8B6258] text-white">#8B6258<br/><span className="text-[10px] font-normal">Cocoa</span></div>
            </div>
            <p className="text-[#8B6258] text-xs pt-1">
              Typography uses Google Fonts: <strong>Playfair Display</strong> for all headings, <strong>Poppins</strong> for body text, and <strong>Dancing Script</strong> for cursive logo accents.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-playfair text-lg font-bold text-[#D94D7D] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FCE7ED] text-[#D94D7D] flex items-center justify-center text-xs">4</span>
              Deploying to Production
            </h4>
            <p className="text-[#8B6258]">
              You can deploy this website in seconds for free using <strong>Vercel</strong>, <strong>Netlify</strong>, or <strong>Cloudflare Pages</strong>:
            </p>
            <div className="p-4 bg-[#FAF4ED] rounded-2xl text-xs font-mono text-[#4A322C] space-y-1">
              <p># Build production optimized bundle:</p>
              <p className="font-bold text-[#D94D7D]">npm run build</p>
              <p className="text-[#8B6258] pt-1"># Output directory: <strong>dist</strong> (drag and drop to Netlify or connect your GitHub repository to Vercel!)</p>
            </div>
          </div>

        </div>
      )}

      {/* PRODUCT EDIT MODAL */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fadeIn overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-[#FCE7ED] shadow-2xl space-y-5 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#FAF4ED] pb-3">
              <h3 className="font-playfair text-xl font-bold text-[#4A322C]">
                {isNewProduct ? 'Create New Digital Product' : 'Edit Product & Gumroad Link'}
              </h3>
              <button onClick={() => setEditingProduct(null)}>
                <X className="w-5 h-5 text-[#8B6258]" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs sm:text-sm">
              
              {/* Title */}
              <div className="space-y-1">
                <label className="font-bold text-[#4A322C]">Product Title</label>
                <input
                  type="text"
                  required
                  value={editingProduct.title}
                  onChange={(e) => setEditingProduct({ ...editingProduct, title: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF4ED] border border-[#F5EADB] focus:outline-none focus:border-[#D94D7D]"
                />
              </div>

              {/* Subtitle */}
              <div className="space-y-1">
                <label className="font-bold text-[#4A322C]">Subtitle / Short Specs</label>
                <input
                  type="text"
                  value={editingProduct.subtitle || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, subtitle: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF4ED] border border-[#F5EADB] focus:outline-none focus:border-[#D94D7D]"
                />
              </div>

              {/* KEY FIELD: GUMROAD URL */}
              <div className="space-y-1 p-3 rounded-2xl bg-[#FCE7ED] border border-[#E8A6B8]">
                <label className="font-bold text-[#D94D7D] flex items-center gap-1.5">
                  <ExternalLink className="w-4 h-4" /> Gumroad Purchasing Link (Required for Checkout Redirect)
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://sweetovenstudio.gumroad.com/l/your-product"
                  value={editingProduct.gumroadUrl || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, gumroadUrl: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E8A6B8] focus:outline-none focus:border-[#D94D7D] font-mono text-xs text-[#D94D7D]"
                />
                <span className="text-[11px] text-[#8B6258] block">
                  When a customer clicks "Add to Cart" or "Buy on Gumroad", they will be redirected to this link.
                </span>
              </div>

              {/* Prices & Badge Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-[#4A322C]">Price ($ USD)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={editingProduct.price}
                    onChange={(e) => setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) || 0 })}
                    className="w-full px-4 py-2 rounded-xl bg-[#FAF4ED] border border-[#F5EADB]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#4A322C]">Original Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={editingProduct.originalPrice || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, originalPrice: parseFloat(e.target.value) || 0 })}
                    className="w-full px-4 py-2 rounded-xl bg-[#FAF4ED] border border-[#F5EADB]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#4A322C]">Badge Tag</label>
                  <select
                    value={editingProduct.badge || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, badge: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl bg-[#FAF4ED] border border-[#F5EADB]"
                  >
                    <option value="">None</option>
                    <option value="Bestseller">Bestseller</option>
                    <option value="New">New</option>
                    <option value="Popular">Popular</option>
                    <option value="Bundle Deal">Bundle Deal</option>
                  </select>
                </div>
              </div>

              {/* Category & Page Count */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-[#4A322C]">Category</label>
                  <select
                    value={editingProduct.category}
                    onChange={(e) => {
                      const catName = e.target.options[e.target.selectedIndex].text;
                      setEditingProduct({ ...editingProduct, category: e.target.value, categoryName: catName });
                    }}
                    className="w-full px-4 py-2 rounded-xl bg-[#FAF4ED] border border-[#F5EADB]"
                  >
                    <option value="cookbooks">Cookbooks</option>
                    <option value="cake-recipes">Cake Recipes</option>
                    <option value="dessert-recipes">Dessert Recipes</option>
                    <option value="cookies-brownies">Cookies & Brownies</option>
                    <option value="bundle-deals">Bundle Deals</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#4A322C]">Page Count</label>
                  <input
                    type="number"
                    value={editingProduct.pages || 10}
                    onChange={(e) => setEditingProduct({ ...editingProduct, pages: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-2 rounded-xl bg-[#FAF4ED] border border-[#F5EADB]"
                  />
                </div>
              </div>

              {/* Cover Image (File Upload & URL) */}
              <div className="space-y-2 p-3.5 rounded-2xl bg-[#FAF4ED] border border-[#F5EADB]">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-[#4A322C] flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-[#D94D7D]" /> Cover Image (Main Display)
                  </label>
                  <span className="text-[11px] text-[#8B6258]">Upload File or enter URL</span>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <label className="cursor-pointer inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#FCE7ED] border border-[#E8A6B8] text-[#D94D7D] font-medium text-xs transition-colors shrink-0 shadow-xs">
                    <Upload className="w-4 h-4" />
                    <span>Upload Cover File</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleCoverFileUpload}
                      className="hidden"
                    />
                  </label>

                  <div className="flex-1">
                    <input
                      type="url"
                      placeholder="Or enter image URL (https://...)"
                      value={editingProduct.image || ''}
                      onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#F5EADB] focus:outline-none focus:border-[#D94D7D] text-xs font-mono"
                    />
                  </div>
                </div>

                {editingProduct.image && (
                  <div className="flex items-center gap-3 pt-2 border-t border-[#F5EADB]/80">
                    <div className="w-14 h-14 rounded-xl overflow-hidden border border-[#E8A6B8] shrink-0 bg-white shadow-xs">
                      <img
                        src={editingProduct.image}
                        alt="Cover preview"
                        className="w-full h-full object-cover"
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      />
                    </div>
                    <div className="text-xs text-[#8B6258] flex-1 min-w-0">
                      <span className="font-semibold text-[#4A322C] block">Cover Image Loaded</span>
                      <span className="text-[11px] truncate block opacity-75">{editingProduct.image.substring(0, 50)}...</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEditingProduct({ ...editingProduct, image: '' })}
                      className="text-xs text-[#D94D7D] hover:underline shrink-0"
                    >
                      Clear
                    </button>
                  </div>
                )}
              </div>

              {/* Detail Gallery Images (Optional) */}
              <div className="space-y-2.5 p-3.5 rounded-2xl bg-[#FAF4ED] border border-[#F5EADB]">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-[#4A322C] flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-[#D94D7D]" /> Detail Gallery Images
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#FCE7ED] text-[#D94D7D] border border-[#E8A6B8]">
                      Optional
                    </span>
                  </label>
                  <span className="text-[11px] text-[#8B6258]">
                    {editingProduct.gallery?.length || 0} image(s) added
                  </span>
                </div>

                <p className="text-[11px] text-[#8B6258] leading-relaxed">
                  Optional: Add multiple detail photos or mockups for the product page. If left empty, only the main cover image will be displayed with no empty placeholders.
                </p>

                {/* Upload & URL Controls */}
                <div className="space-y-2">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <label className="cursor-pointer inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-[#FCE7ED] border border-[#E8A6B8] text-[#D94D7D] font-medium text-xs transition-colors shrink-0 shadow-xs">
                      <Upload className="w-4 h-4" />
                      <span>Upload Detail Files</span>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleGalleryFilesUpload}
                        className="hidden"
                      />
                    </label>

                    <div className="flex-1 flex gap-1.5">
                      <input
                        type="url"
                        placeholder="Or paste detail image URL (https://...)"
                        value={galleryUrlInput}
                        onChange={(e) => setGalleryUrlInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddGalleryUrl();
                          }
                        }}
                        className="flex-1 px-3.5 py-2 rounded-xl bg-white border border-[#F5EADB] focus:outline-none focus:border-[#D94D7D] text-xs font-mono"
                      />
                      <button
                        type="button"
                        onClick={handleAddGalleryUrl}
                        className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#FCE7ED] border border-[#E8A6B8] text-[#D94D7D] font-semibold text-xs transition-colors shrink-0"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>

                {/* Gallery Thumbnails List */}
                {editingProduct.gallery && editingProduct.gallery.length > 0 ? (
                  <div className="space-y-1.5 pt-2 border-t border-[#F5EADB]">
                    <span className="text-[11px] font-semibold text-[#4A322C] block">
                      Gallery Images ({editingProduct.gallery.length}):
                    </span>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                      {editingProduct.gallery.map((imgUrl, idx) => (
                        <div key={idx} className="relative group rounded-xl overflow-hidden border border-[#E8A6B8] bg-white aspect-square shadow-xs">
                          <img
                            src={imgUrl}
                            alt={`Gallery item ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveGalleryImage(idx)}
                            aria-label="Remove image"
                            className="absolute top-1 right-1 w-5 h-5 bg-[#D94D7D] text-white rounded-full flex items-center justify-center opacity-90 hover:opacity-100 hover:scale-110 transition-all shadow-md"
                          >
                            <X className="w-3 h-3" />
                          </button>
                          <span className="absolute bottom-0.5 left-0.5 bg-black/60 text-white text-[9px] px-1 py-0.5 rounded">
                            #{idx + 1}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-[11px] text-[#8B6258] italic bg-white/70 p-2.5 rounded-xl border border-dashed border-[#F5EADB] text-center">
                    No extra detail images added. Only the cover image will be displayed on the product detail page.
                  </div>
                )}
              </div>

              {/* Description */}
              <div className="space-y-1">
                <label className="font-bold text-[#4A322C]">Description</label>
                <textarea
                  rows="3"
                  value={editingProduct.description}
                  onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-[#FAF4ED] border border-[#F5EADB]"
                ></textarea>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#FAF4ED]">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-[#8B6258] hover:bg-[#FAF4ED]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-pink-gradient px-6 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Product Changes</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* RECIPE EDIT MODAL */}
      {editingRecipe && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fadeIn overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-[#FCE7ED] shadow-2xl space-y-5 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#FAF4ED] pb-3">
              <h3 className="font-playfair text-xl font-bold text-[#4A322C]">
                {isNewRecipe ? 'Publish New Recipe' : 'Edit Recipe'}
              </h3>
              <button onClick={() => setEditingRecipe(null)}>
                <X className="w-5 h-5 text-[#8B6258]" />
              </button>
            </div>

            <form onSubmit={handleSaveRecipe} className="space-y-4 text-xs sm:text-sm">
              <div className="space-y-1">
                <label className="font-bold text-[#4A322C]">Recipe Title</label>
                <input
                  type="text"
                  required
                  value={editingRecipe.title}
                  onChange={(e) => setEditingRecipe({ ...editingRecipe, title: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF4ED] border border-[#F5EADB]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-[#4A322C]">Category</label>
                  <select
                    value={editingRecipe.category}
                    onChange={(e) => setEditingRecipe({ ...editingRecipe, category: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl bg-[#FAF4ED] border border-[#F5EADB]"
                  >
                    <option value="Cakes">Cakes</option>
                    <option value="Cupcakes">Cupcakes</option>
                    <option value="Cookies">Cookies</option>
                    <option value="Brownies">Brownies</option>
                    <option value="Macarons">Macarons</option>
                    <option value="Desserts">Desserts</option>
                    <option value="Baking Tips">Baking Tips</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#4A322C]">Read Time</label>
                  <input
                    type="text"
                    value={editingRecipe.readTime}
                    onChange={(e) => setEditingRecipe({ ...editingRecipe, readTime: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl bg-[#FAF4ED] border border-[#F5EADB]"
                  />
                </div>
              </div>

              {/* Recipe Image Upload & URL */}
              <div className="space-y-2 p-3.5 rounded-2xl bg-[#FAF4ED] border border-[#F5EADB]">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-[#4A322C] flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-[#D94D7D]" /> Recipe Image
                  </label>
                  <span className="text-[11px] text-[#8B6258]">Upload File or enter URL</span>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <label className="cursor-pointer inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#FCE7ED] border border-[#E8A6B8] text-[#D94D7D] font-medium text-xs transition-colors shrink-0 shadow-xs">
                    <Upload className="w-4 h-4" />
                    <span>Upload Image File</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleRecipeImageUpload}
                      className="hidden"
                    />
                  </label>

                  <div className="flex-1">
                    <input
                      type="url"
                      placeholder="Or enter image URL (https://...)"
                      value={editingRecipe.image || ''}
                      onChange={(e) => setEditingRecipe({ ...editingRecipe, image: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#F5EADB] focus:outline-none focus:border-[#D94D7D] text-xs font-mono"
                    />
                  </div>
                </div>

                {editingRecipe.image && (
                  <div className="flex items-center gap-3 pt-2 border-t border-[#F5EADB]/80">
                    <div className="w-14 h-14 rounded-xl overflow-hidden border border-[#E8A6B8] shrink-0 bg-white shadow-xs">
                      <img
                        src={editingRecipe.image}
                        alt="Recipe preview"
                        className="w-full h-full object-cover"
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      />
                    </div>
                    <div className="text-xs text-[#8B6258] flex-1 min-w-0">
                      <span className="font-semibold text-[#4A322C] block">Recipe Image Loaded</span>
                      <span className="text-[11px] truncate block opacity-75">{editingRecipe.image.substring(0, 50)}...</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEditingRecipe({ ...editingRecipe, image: '' })}
                      className="text-xs text-[#D94D7D] hover:underline shrink-0"
                    >
                      Clear
                    </button>
                  </div>
                )}
              </div>

              {/* Free Printable PDF Upload Section */}
              <div className="space-y-2.5 p-3.5 rounded-2xl bg-[#FAF4ED] border border-[#F5EADB]">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-[#4A322C] flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-[#D94D7D]" /> Free Printable Recipe PDF
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#FCE7ED] text-[#D94D7D] border border-[#E8A6B8]">
                      Free Reader
                    </span>
                  </label>
                  <span className="text-[11px] text-[#8B6258]">
                    {editingRecipe.pdfUrl ? 'PDF Attached' : 'Optional'}
                  </span>
                </div>

                <p className="text-[11px] text-[#8B6258] leading-relaxed">
                  Upload a printable PDF file so visitors can read or download this recipe guide for free online. The paid Gumroad cookbook section will remain active alongside it.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <label className="cursor-pointer inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#FCE7ED] border border-[#E8A6B8] text-[#D94D7D] font-medium text-xs transition-colors shrink-0 shadow-xs">
                    <Upload className="w-4 h-4" />
                    <span>Upload Recipe PDF</span>
                    <input
                      type="file"
                      accept="application/pdf,.pdf"
                      onChange={handleRecipePdfUpload}
                      className="hidden"
                    />
                  </label>

                  <div className="flex-1">
                    <input
                      type="url"
                      placeholder="Or paste online PDF URL (https://.../guide.pdf)"
                      value={editingRecipe.pdfUrl || ''}
                      onChange={(e) => setEditingRecipe({
                        ...editingRecipe,
                        pdfUrl: e.target.value,
                        pdfName: editingRecipe.pdfName || 'Printable-Recipe-Guide.pdf'
                      })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#F5EADB] focus:outline-none focus:border-[#D94D7D] text-xs font-mono"
                    />
                  </div>
                </div>

                {editingRecipe.pdfUrl && (
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#E8A6B8] shadow-xs">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-[#FCE7ED] text-[#D94D7D] flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#4A322C] truncate">
                          {editingRecipe.pdfName || 'Recipe Guide.pdf'}
                        </p>
                        <span className="text-[10px] text-[#8B6258]">
                          {editingRecipe.pdfSize ? `${editingRecipe.pdfSize} • ` : ''}Ready for free online reading
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => openPdfInNewTab(editingRecipe.pdfUrl)}
                        className="px-3 py-1.5 rounded-lg bg-[#FAF4ED] hover:bg-[#FCE7ED] text-[#D94D7D] text-xs font-semibold flex items-center gap-1 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Preview</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingRecipe({
                          ...editingRecipe,
                          pdfUrl: '',
                          pdfName: '',
                          pdfSize: ''
                        })}
                        className="px-2.5 py-1.5 rounded-lg text-xs text-[#A7837A] hover:text-[#D94D7D] hover:bg-[#FCE7ED] transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <label className="font-bold text-[#4A322C]">Summary Description</label>
                <textarea
                  rows="2"
                  value={editingRecipe.summary}
                  onChange={(e) => setEditingRecipe({ ...editingRecipe, summary: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-[#FAF4ED] border border-[#F5EADB]"
                ></textarea>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#FAF4ED]">
                <button
                  type="button"
                  onClick={() => setEditingRecipe(null)}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-[#8B6258] hover:bg-[#FAF4ED]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-pink-gradient px-6 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Recipe</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
