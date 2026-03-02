import { NextRequest, NextResponse } from 'next/server';

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN!;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID!;

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { items, buyerName, buyerTelegram, buyerNote, couponCode, discountPercent, total } = body;

        // Verify Telegram Username
        const cleanTelegramUsername = buyerTelegram ? buyerTelegram.replace('@', '').trim() : '';
        if (cleanTelegramUsername) {
            try {
                const tgRes = await fetch(`https://t.me/${cleanTelegramUsername}`);
                const tgHtml = await tgRes.text();
                // If it doesn't contain tgme_page_title, the user doesn't exist
                if (!tgHtml.includes('tgme_page_title')) {
                    return NextResponse.json({ error: 'Invalid Telegram username. Please enter a real account.' }, { status: 400 });
                }
            } catch (err) {
                // If fetch fails, we just continue rather than block the order
                console.warn('Failed to verify telegram username', err);
            }
        }

        // Support both single-item and multi-item orders
        const cartItems = items || [{
            productTitle: body.productTitle,
            productPrice: body.productPrice,
            productCategory: body.productCategory,
            productImage: body.productImage
        }];

        const itemLines = cartItems.map((item: any, i: number) =>
            `  ${i + 1}. ${item.productTitle} — $${Number(item.productPrice).toFixed(2)}`
        ).join('\n');

        const subtotal = cartItems.reduce((s: number, i: any) => s + Number(i.productPrice), 0);
        const finalTotal = total || subtotal;

        let message =
            `🛒 <b>New Purchase Order!</b>\n\n` +
            `<b>📦 Items:</b>\n${itemLines}\n\n` +
            `💰 <b>Subtotal:</b> $${subtotal.toFixed(2)}\n`;

        if (couponCode && discountPercent) {
            message += `🏷️ <b>Coupon:</b> ${couponCode} (${discountPercent}% off)\n`;
            message += `✅ <b>Total:</b> $${Number(finalTotal).toFixed(2)}\n`;
        } else {
            message += `✅ <b>Total:</b> $${subtotal.toFixed(2)}\n`;
        }

        message += `\n👤 <b>Buyer:</b> ${buyerName || 'Unknown'}\n`;
        const displayTelegram = buyerTelegram
            ? (buyerTelegram.startsWith('@') ? buyerTelegram : '@' + buyerTelegram)
            : 'Not provided';
        message += `💬 <b>Telegram:</b> ${displayTelegram}\n`;
        if (buyerNote) message += `📝 <b>Note:</b> ${buyerNote}\n`;
        message += `\n📅 <b>Date:</b> ${new Date().toLocaleString('en-US', { timeZone: 'Asia/Baghdad' })}\n\n`;
        message += `👉 <b>Contact the buyer on Telegram to complete the order!</b>`;

        let sent = false;
        const firstImage = cartItems[0]?.productImage;

        const replyMarkup = cleanTelegramUsername ? {
            inline_keyboard: [[{ text: '💬 Message Customer Now', url: `https://t.me/${cleanTelegramUsername}` }]]
        } : undefined;

        if (firstImage) {
            try {
                const photoRes = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendPhoto`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        chat_id: TELEGRAM_CHAT_ID,
                        photo: firstImage,
                        caption: message,
                        parse_mode: 'HTML',
                        reply_markup: replyMarkup
                    })
                });
                const photoData = await photoRes.json();
                if (photoData.ok) sent = true;
            } catch { }
        }

        if (!sent) {
            await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: TELEGRAM_CHAT_ID,
                    text: message,
                    parse_mode: 'HTML',
                    reply_markup: replyMarkup
                })
            });
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Telegram notification error:', error);
        return NextResponse.json({ error: 'Failed to send notification' }, { status: 500 });
    }
}
