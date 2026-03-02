import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(req: NextRequest) {
    try {
        const { code } = await req.json();
        if (!code) {
            return NextResponse.json({ error: 'Missing code' }, { status: 400 });
        }

        const { data, error } = await supabase
            .from('coupons')
            .select('*')
            .eq('code', code.toUpperCase().trim())
            .eq('is_active', true)
            .single();

        if (error || !data) {
            return NextResponse.json({ valid: false, message: 'Invalid or expired coupon code' });
        }

        // Check usage limit
        if (data.usage_limit && data.times_used >= data.usage_limit) {
            return NextResponse.json({ valid: false, message: 'This coupon has reached its usage limit' });
        }

        return NextResponse.json({
            valid: true,
            discount_percent: data.discount_percent,
            code: data.code,
            message: `${data.discount_percent}% discount applied!`
        });
    } catch (error) {
        console.error('Coupon validation error:', error);
        return NextResponse.json({ error: 'Failed to validate' }, { status: 500 });
    }
}
