import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(req: NextRequest) {
    try {
        const { productId } = await req.json();
        if (!productId) {
            return NextResponse.json({ error: 'Missing productId' }, { status: 400 });
        }

        await supabase.rpc('increment_view', { product_id: productId });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('View increment error:', error);
        return NextResponse.json({ error: 'Failed' }, { status: 500 });
    }
}
