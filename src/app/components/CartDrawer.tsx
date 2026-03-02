'use client';

import React, { useState, useEffect } from 'react';
import styles from './cart.module.css';
import { useCart } from '@/lib/CartContext';
import { useAuth } from '@/lib/AuthContext';
import { X, ShoppingBag, Trash2, Tag, Send, MessageCircle, Box } from 'lucide-react';

type CartDrawerProps = {
    isOpen: boolean;
    onClose: () => void;
};

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
    const { items, removeFromCart, clearCart, getTotal, itemCount } = useCart();
    const { customer } = useAuth();

    // Coupon
    const [couponInput, setCouponInput] = useState('');
    const [couponMsg, setCouponMsg] = useState('');
    const [couponValid, setCouponValid] = useState(false);
    const [discountPercent, setDiscountPercent] = useState(0);
    const [appliedCode, setAppliedCode] = useState('');

    // Checkout modal
    const [showCheckout, setShowCheckout] = useState(false);
    const [buyerForm, setBuyerForm] = useState({ name: '', telegram: '', note: '' });
    const [submitting, setSubmitting] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState(false);
    const [checkoutError, setCheckoutError] = useState('');

    // Auto-fill from logged-in customer
    useEffect(() => {
        if (customer && showCheckout) {
            setBuyerForm(prev => ({
                ...prev,
                name: prev.name || customer.first_name,
                telegram: prev.telegram || (customer.telegram_username || '')
            }));
        }
    }, [customer, showCheckout]);

    const handleApplyCoupon = async () => {
        if (!couponInput.trim()) return;
        try {
            const res = await fetch('/api/validate-coupon', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code: couponInput })
            });
            const data = await res.json();
            setCouponMsg(data.message);
            setCouponValid(data.valid);
            if (data.valid) {
                setDiscountPercent(data.discount_percent);
                setAppliedCode(data.code);
            }
        } catch {
            setCouponMsg('Failed to validate coupon');
            setCouponValid(false);
        }
    };

    const handleCheckout = async () => {
        if (!buyerForm.name || !buyerForm.telegram) return;
        setSubmitting(true);
        setCheckoutError('');
        try {
            const res = await fetch('/api/notify-purchase', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    items: items.map(i => ({
                        productTitle: i.product.title,
                        productPrice: i.product.price,
                        productCategory: i.product.category,
                        productImage: i.product.image_url
                    })),
                    buyerName: buyerForm.name,
                    buyerTelegram: buyerForm.telegram,
                    buyerNote: buyerForm.note,
                    couponCode: appliedCode || null,
                    discountPercent: discountPercent || null,
                    total: getTotal(discountPercent)
                })
            });

            if (!res.ok) {
                const errorData = await res.json();
                setCheckoutError(errorData.error || 'Checkout failed. Please try again.');
                setSubmitting(false);
                return;
            }

            setOrderSuccess(true);
            clearCart();
            setCouponInput('');
            setCouponMsg('');
            setCouponValid(false);
            setDiscountPercent(0);
            setAppliedCode('');
            setBuyerForm({ name: '', telegram: '', note: '' });
            setTimeout(() => { setOrderSuccess(false); setShowCheckout(false); onClose(); }, 4000);
        } catch (err) {
            console.error('Checkout error:', err);
        }
        setSubmitting(false);
    };

    if (!isOpen) return null;

    const subtotal = getTotal(0);
    const total = getTotal(discountPercent);

    return (
        <>
            <div className={styles.cartOverlay} onClick={onClose} />
            <div className={styles.cartDrawer}>
                <div className={styles.cartHeader}>
                    <h2 className={styles.cartTitle}>Shopping Cart ({itemCount})</h2>
                    <button className={styles.cartClose} onClick={onClose}>
                        <X size={18} />
                    </button>
                </div>

                <div className={styles.cartBody}>
                    {items.length === 0 && !orderSuccess ? (
                        <div className={styles.cartEmpty}>
                            <ShoppingBag size={48} className={styles.cartEmptyIcon} />
                            <p className={styles.cartEmptyTitle}>Your cart is empty</p>
                            <p className={styles.cartEmptyDesc}>Browse our products and add items to your cart</p>
                        </div>
                    ) : orderSuccess ? (
                        <div className={styles.cartEmpty}>
                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</div>
                            <p className={styles.cartEmptyTitle} style={{ color: '#059669' }}>Order Placed Successfully!</p>
                            <p className={styles.cartEmptyDesc}>We&apos;ll contact you on Telegram shortly.</p>
                        </div>
                    ) : (
                        <>
                            {items.map(item => (
                                <div key={item.product.id} className={styles.cartItem}>
                                    <div className={styles.cartItemImage} style={{ background: item.product.bg_color, color: item.product.icon_color }}>
                                        {item.product.image_url ? (
                                            <img src={item.product.image_url} alt="" />
                                        ) : (
                                            <Box size={24} />
                                        )}
                                    </div>
                                    <div className={styles.cartItemInfo}>
                                        <div className={styles.cartItemName}>{item.product.title}</div>
                                        <div className={styles.cartItemCategory}>{item.product.category}</div>
                                    </div>
                                    <div className={styles.cartItemPrice}>${Number(item.product.price).toFixed(2)}</div>
                                    <button className={styles.cartItemRemove} onClick={() => removeFromCart(item.product.id)}>
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            ))}

                            {/* Coupon Section */}
                            <div className={styles.couponRow}>
                                <input
                                    type="text"
                                    className={styles.couponInput}
                                    value={couponInput}
                                    onChange={e => setCouponInput(e.target.value)}
                                    placeholder="Promo code"
                                    disabled={couponValid}
                                />
                                <button className={styles.couponApplyBtn} onClick={handleApplyCoupon} disabled={couponValid}>
                                    <Tag size={14} /> Apply
                                </button>
                            </div>
                            {couponMsg && (
                                <div className={`${styles.couponMsg} ${couponValid ? styles.couponSuccess : styles.couponError}`}>
                                    {couponMsg}
                                </div>
                            )}
                        </>
                    )}
                </div>

                {items.length > 0 && !orderSuccess && (
                    <div className={styles.cartFooter}>
                        <div className={styles.cartSummaryRow}>
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        {discountPercent > 0 && (
                            <div className={`${styles.cartSummaryRow} ${styles.discountLine}`}>
                                <span>Discount ({discountPercent}%)</span>
                                <span>-${(subtotal - total).toFixed(2)}</span>
                            </div>
                        )}
                        <div className={`${styles.cartSummaryRow} ${styles.total}`}>
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>

                        {!showCheckout ? (
                            <button className={styles.checkoutBtn} onClick={() => setShowCheckout(true)}>
                                <Send size={18} /> Proceed to Checkout
                            </button>
                        ) : (
                            <div style={{ marginTop: '1rem' }}>
                                <div style={{ marginBottom: '0.75rem' }}>
                                    <label style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#334155', display: 'block', marginBottom: '0.375rem' }}>Your Name *</label>
                                    <input
                                        type="text"
                                        className={styles.couponInput}
                                        style={{ width: '100%', textTransform: 'none' }}
                                        value={buyerForm.name}
                                        onChange={e => setBuyerForm({ ...buyerForm, name: e.target.value })}
                                        placeholder="e.g. Ahmad"
                                    />
                                </div>
                                <div style={{ marginBottom: '0.75rem' }}>
                                    <label style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#334155', display: 'flex', alignItems: 'center', gap: '0.25rem', marginBottom: '0.375rem' }}>
                                        <MessageCircle size={12} /> Telegram Username *
                                    </label>
                                    <input
                                        type="text"
                                        className={styles.couponInput}
                                        style={{ width: '100%', textTransform: 'none' }}
                                        value={buyerForm.telegram}
                                        onChange={e => setBuyerForm({ ...buyerForm, telegram: e.target.value })}
                                        placeholder="@your_username"
                                    />
                                </div>
                                <div style={{ marginBottom: '0.75rem' }}>
                                    <label style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#334155', display: 'block', marginBottom: '0.375rem' }}>Note (optional)</label>
                                    <input
                                        type="text"
                                        className={styles.couponInput}
                                        style={{ width: '100%', textTransform: 'none' }}
                                        value={buyerForm.note}
                                        onChange={e => setBuyerForm({ ...buyerForm, note: e.target.value })}
                                        placeholder="Any special requests..."
                                    />
                                </div>
                                {checkoutError && (
                                    <div style={{ color: '#ef4444', fontSize: '0.8125rem', marginBottom: '0.75rem', padding: '0.5rem', background: '#fef2f2', borderRadius: '6px', border: '1px solid #fecaca' }}>
                                        {checkoutError}
                                    </div>
                                )}
                                <button
                                    className={styles.checkoutBtn}
                                    onClick={handleCheckout}
                                    disabled={submitting || !buyerForm.name || !buyerForm.telegram}
                                >
                                    <Send size={18} /> {submitting ? 'Placing Order...' : 'Place Order'}
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </>
    );
}
