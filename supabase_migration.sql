-- ============================================
-- KurdServe: New Features Migration
-- Run this in Supabase SQL Editor
-- ============================================

-- 1. Add views_count column to products
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS views_count integer DEFAULT 0;

-- 2. Create coupons table
CREATE TABLE IF NOT EXISTS public.coupons (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    code text NOT NULL UNIQUE,
    discount_percent integer NOT NULL CHECK (discount_percent > 0 AND discount_percent <= 100),
    is_active boolean DEFAULT true,
    usage_limit integer,
    times_used integer DEFAULT 0,
    created_at timestamptz DEFAULT now()
);

-- 3. Create product_faqs table
CREATE TABLE IF NOT EXISTS public.product_faqs (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    product_id uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
    question text NOT NULL,
    answer text,
    asker_name text NOT NULL,
    asker_telegram text,
    status text DEFAULT 'pending' CHECK (status IN ('pending', 'answered')),
    created_at timestamptz DEFAULT now()
);

-- 4. Enable RLS on new tables
ALTER TABLE public.coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_faqs ENABLE ROW LEVEL SECURITY;

-- 5. Coupons RLS policies
CREATE POLICY "Anyone can view active coupons" ON public.coupons FOR SELECT USING (is_active = true);
CREATE POLICY "Auth users can manage coupons" ON public.coupons FOR ALL USING (auth.role() = 'authenticated');

-- 6. FAQs RLS policies
CREATE POLICY "Anyone can view answered FAQs" ON public.product_faqs FOR SELECT USING (status = 'answered');
CREATE POLICY "Anyone can ask questions" ON public.product_faqs FOR INSERT WITH CHECK (true);
CREATE POLICY "Auth users can manage FAQs" ON public.product_faqs FOR ALL USING (auth.role() = 'authenticated');

-- 7. Create RPC function to increment view count
CREATE OR REPLACE FUNCTION public.increment_view(product_id uuid)
RETURNS void AS $$
BEGIN
    UPDATE public.products SET views_count = COALESCE(views_count, 0) + 1 WHERE id = product_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 8. Create customers table (for Telegram-authenticated users)
CREATE TABLE IF NOT EXISTS public.customers (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    telegram_id text UNIQUE,
    telegram_username text,
    first_name text NOT NULL,
    last_name text,
    photo_url text,
    created_at timestamptz DEFAULT now(),
    last_login timestamptz DEFAULT now()
);

ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can create customer profile" ON public.customers FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can view customers" ON public.customers FOR SELECT USING (true);
CREATE POLICY "Anyone can update own profile" ON public.customers FOR UPDATE USING (true);
