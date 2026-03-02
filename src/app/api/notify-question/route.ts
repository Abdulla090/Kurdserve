import { NextRequest, NextResponse } from 'next/server';

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN!;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID!;

export async function POST(req: NextRequest) {
    try {
        const { productTitle, question, askerName, askerTelegram } = await req.json();

        const message =
            `❓ <b>New Product Question!</b>\n\n` +
            `📦 <b>Product:</b> ${productTitle}\n` +
            `👤 <b>From:</b> ${askerName}\n` +
            (askerTelegram ? `💬 <b>Telegram:</b> ${askerTelegram}\n` : '') +
            `\n📝 <b>Question:</b>\n${question}\n\n` +
            `👉 <b>Reply from the Admin panel to make it public!</b>`;

        const cleanTelegramUsername = askerTelegram ? askerTelegram.replace('@', '').trim() : '';
        const replyMarkup = cleanTelegramUsername ? {
            inline_keyboard: [[{ text: '💬 Chat with Customer', url: `https://t.me/${cleanTelegramUsername}` }]]
        } : undefined;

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

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('FAQ notification error:', error);
        return NextResponse.json({ error: 'Failed' }, { status: 500 });
    }
}
