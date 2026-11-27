-- ==============================================================================
-- SWEET OVEN STUDIO — SUPABASE PERMISSIONS & ROLE-BASED ACCESS FIX
-- ==============================================================================
-- Run this in your Supabase Project -> SQL Editor -> "New Query" -> Click "RUN"
-- ==============================================================================

-- 1. Create table if not already created
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE,
  full_name TEXT,
  avatar_url TEXT,
  role TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. CRITICAL: Grant table permissions to authenticated users and service_role
GRANT ALL ON TABLE public.profiles TO authenticated;
GRANT ALL ON TABLE public.profiles TO service_role;
GRANT SELECT ON TABLE public.profiles TO anon;

-- 3. Enable Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 4. Clean up any restrictive old policies
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;
DROP POLICY IF EXISTS "Allow select for authenticated" ON public.profiles;
DROP POLICY IF EXISTS "Allow update for users own profile" ON public.profiles;
DROP POLICY IF EXISTS "Allow insert for authenticated" ON public.profiles;

-- 5. Create accessible RLS Policies
-- Allow logged-in users to read profiles so they can see their own role
CREATE POLICY "Allow select for authenticated"
  ON public.profiles
  FOR SELECT
  TO authenticated
  USING (true);

-- Allow users to update their own profile
CREATE POLICY "Allow update for users own profile"
  ON public.profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

-- Allow insert
CREATE POLICY "Allow insert for authenticated"
  ON public.profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- 6. Trigger to automatically create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    'customer'
  )
  ON CONFLICT (id) DO UPDATE
  SET email = EXCLUDED.email;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ==============================================================================
-- 7. MAKE SURE YOUR EMAIL IS SET TO ADMIN:
-- Replace 'YOUR_EMAIL' with your actual email below and run:
--
-- UPDATE public.profiles 
-- SET role = 'admin' 
-- WHERE email = 'YOUR_EMAIL@EXAMPLE.COM';
-- ==============================================================================

-- ==============================================================================
-- 8. GLOBAL PRODUCTS & RECIPES TABLES (Sync across all browsers and devices)
-- ==============================================================================

-- Products Table
CREATE TABLE IF NOT EXISTS public.products (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  subtitle TEXT,
  price NUMERIC DEFAULT 0,
  "originalPrice" NUMERIC,
  category TEXT,
  "categoryName" TEXT,
  badge TEXT,
  rating NUMERIC DEFAULT 5.0,
  "reviewCount" INTEGER DEFAULT 1,
  "fileFormat" TEXT,
  pages INTEGER,
  "recipesCount" INTEGER,
  "skillLevel" TEXT,
  "gumroadUrl" TEXT,
  image TEXT,
  gallery JSONB DEFAULT '[]'::jsonb,
  description TEXT,
  "whatsIncluded" JSONB DEFAULT '[]'::jsonb,
  "recipeList" JSONB DEFAULT '[]'::jsonb,
  featured BOOLEAN DEFAULT false,
  "isBestseller" BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Recipes Table
CREATE TABLE IF NOT EXISTS public.recipes (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT,
  date TEXT,
  "readTime" TEXT,
  "prepTime" TEXT,
  "bakeTime" TEXT,
  servings TEXT,
  difficulty TEXT,
  featured BOOLEAN DEFAULT false,
  image TEXT,
  "pdfUrl" TEXT,
  "pdfName" TEXT,
  "pdfSize" TEXT,
  summary TEXT,
  story TEXT,
  ingredients JSONB DEFAULT '[]'::jsonb,
  instructions JSONB DEFAULT '[]'::jsonb,
  "proTips" JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Ensure Recipe PDF columns exist even if table was already created earlier:
ALTER TABLE public.recipes ADD COLUMN IF NOT EXISTS "pdfUrl" TEXT;
ALTER TABLE public.recipes ADD COLUMN IF NOT EXISTS "pdfName" TEXT;
ALTER TABLE public.recipes ADD COLUMN IF NOT EXISTS "pdfSize" TEXT;

-- Permissions
GRANT ALL ON TABLE public.products TO authenticated;
GRANT ALL ON TABLE public.products TO service_role;
GRANT SELECT ON TABLE public.products TO anon;

GRANT ALL ON TABLE public.recipes TO authenticated;
GRANT ALL ON TABLE public.recipes TO service_role;
GRANT SELECT ON TABLE public.recipes TO anon;

-- Row Level Security
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recipes ENABLE ROW LEVEL SECURITY;

-- Products RLS: Anyone can view, authenticated users (admin) can create/update/delete
DROP POLICY IF EXISTS "Public can view products" ON public.products;
CREATE POLICY "Public can view products"
  ON public.products FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Authenticated can modify products" ON public.products;
CREATE POLICY "Authenticated can modify products"
  ON public.products FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Recipes RLS: Anyone can view, authenticated users (admin) can create/update/delete
DROP POLICY IF EXISTS "Public can view recipes" ON public.recipes;
CREATE POLICY "Public can view recipes"
  ON public.recipes FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Authenticated can modify recipes" ON public.recipes;
CREATE POLICY "Authenticated can modify recipes"
  ON public.recipes FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- ==============================================================================
-- 9. SUPABASE STORAGE BUCKET FOR RECIPE PDFS (Optional High-Speed CDN)
-- ==============================================================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('recipe-pdfs', 'recipe-pdfs', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public can view recipe pdfs" ON storage.objects;
CREATE POLICY "Public can view recipe pdfs" ON storage.objects
  FOR SELECT USING (bucket_id = 'recipe-pdfs');

DROP POLICY IF EXISTS "Authenticated can upload recipe pdfs" ON storage.objects;
CREATE POLICY "Authenticated can upload recipe pdfs" ON storage.objects
  FOR INSERT TO authenticated WITH CHECK (bucket_id = 'recipe-pdfs');

DROP POLICY IF EXISTS "Authenticated can update recipe pdfs" ON storage.objects;
CREATE POLICY "Authenticated can update recipe pdfs" ON storage.objects
  FOR UPDATE TO authenticated USING (bucket_id = 'recipe-pdfs');

