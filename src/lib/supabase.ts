import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Product = {
    id: string;
    title: string;
    description: string | null;
    category: string;
    price: number;
    old_price: number | null;
    rating: number;
    reviews_count: number;
    bg_color: string;
    icon_name: string;
    icon_color: string;
    is_popular: boolean;
    is_published: boolean;
    download_url: string | null;
    preview_url: string | null;
    image_url: string | null;
    views_count: number;
    created_at: string;
    updated_at: string;
};

export type Review = {
    id: string;
    product_id: string;
    author_name: string;
    author_email: string | null;
    rating: number;
    comment: string;
    is_approved: boolean;
    created_at: string;
};

export type Coupon = {
    id: string;
    code: string;
    discount_percent: number;
    is_active: boolean;
    usage_limit: number | null;
    times_used: number;
    created_at: string;
};

export type ProductFAQ = {
    id: string;
    product_id: string;
    question: string;
    answer: string | null;
    asker_name: string;
    asker_telegram: string | null;
    status: 'pending' | 'answered';
    created_at: string;
};

export type Customer = {
    id: string;
    telegram_id: string | null;
    telegram_username: string | null;
    first_name: string;
    last_name: string | null;
    photo_url: string | null;
    created_at: string;
    last_login: string;
};

