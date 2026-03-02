'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'next/navigation';
import globalStyles from '../../page.module.css';
import styles from './detail.module.css';
import { supabase, type Product, type Review, type ProductFAQ } from '@/lib/supabase';
import { useCart } from '@/lib/CartContext';
import { useWishlist } from '@/lib/WishlistContext';
import { useAuth } from '@/lib/AuthContext';
import CartDrawer from '../../components/CartDrawer';
import LoginModal from '../../components/LoginModal';
import {
    Zap, Star, ShoppingCart, ExternalLink, CheckCircle2,
    Twitter, Github, Linkedin, ChevronRight, ChevronDown,
    Box, Code, LayoutGrid, MonitorSmartphone, Palette, Briefcase,
    Shield, Globe, FileText, X, Send, MessageCircle, Heart, Eye,
    TrendingUp, HelpCircle
} from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
    Box: <Box size={48} />, Code: <Code size={48} />, LayoutGrid: <LayoutGrid size={48} />,
    MonitorSmartphone: <MonitorSmartphone size={48} />, Palette: <Palette size={48} />,
    Briefcase: <Briefcase size={48} />, Zap: <Zap size={48} />, Shield: <Shield size={48} />,
    Globe: <Globe size={48} />, FileText: <FileText size={48} />,
};

function StarRating({ rating, size = 18 }: { rating: number; size?: number }) {
    return (
        <div className={styles.stars}>
            {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} size={size}
                    className={i <= Math.round(rating) ? styles.starFilled : styles.starEmpty}
                    fill="currentColor" />
            ))}
        </div>
    );
}

export default function ProductDetailPage() {
    const params = useParams();
    const productId = params.id as string;

    const [product, setProduct] = useState<Product | null>(null);
    const [reviews, setReviews] = useState<Review[]>([]);
    const [faqs, setFaqs] = useState<ProductFAQ[]>([]);
    const [loading, setLoading] = useState(true);
    const [cartOpen, setCartOpen] = useState(false);

    const { addToCart, isInCart, itemCount } = useCart();
    const { toggleWishlist, isWishlisted } = useWishlist();
    const { customer, isLoggedIn } = useAuth();

    // Review form (auto-fill if logged in)
    const [reviewForm, setReviewForm] = useState({ author_name: '', author_email: '', rating: 5, comment: '' });
    const [submitting, setSubmitting] = useState(false);
    const [reviewSuccess, setReviewSuccess] = useState('');

    // FAQ form (auto-fill if logged in)
    const [faqForm, setFaqForm] = useState({ name: '', telegram: '', question: '' });
    const [faqSubmitting, setFaqSubmitting] = useState(false);
    const [faqSuccess, setFaqSuccess] = useState('');
    const [openFaqId, setOpenFaqId] = useState<string | null>(null);

    // Track view
    const [viewTracked, setViewTracked] = useState(false);

    // Auto-fill forms when customer logs in
    useEffect(() => {
        if (customer) {
            setReviewForm(prev => ({ ...prev, author_name: prev.author_name || customer.first_name }));
            setFaqForm(prev => ({ ...prev, name: prev.name || customer.first_name, telegram: prev.telegram || (customer.telegram_username || '') }));
        }
    }, [customer]);

    const fetchProduct = useCallback(async () => {
        const { data } = await supabase.from('products').select('*').eq('id', productId).single();
        if (data) setProduct(data);
        setLoading(false);
    }, [productId]);

    const fetchReviews = useCallback(async () => {
        const { data } = await supabase.from('reviews').select('*')
            .eq('product_id', productId).eq('is_approved', true)
            .order('created_at', { ascending: false });
        if (data) setReviews(data);
    }, [productId]);

    const fetchFaqs = useCallback(async () => {
        const { data } = await supabase.from('product_faqs').select('*')
            .eq('product_id', productId).eq('status', 'answered')
            .order('created_at', { ascending: false });
        if (data) setFaqs(data);
    }, [productId]);

    useEffect(() => {
        if (productId) {
            fetchProduct();
            fetchReviews();
            fetchFaqs();
        }
    }, [productId, fetchProduct, fetchReviews, fetchFaqs]);

    // Increment view count
    useEffect(() => {
        if (productId && !viewTracked) {
            setViewTracked(true);
            fetch('/api/increment-view', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ productId })
            }).catch(() => { });
        }
    }, [productId, viewTracked]);

    const handleSubmitReview = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!reviewForm.author_name || !reviewForm.comment) return;
        setSubmitting(true);
        await supabase.from('reviews').insert([{
            product_id: productId, author_name: reviewForm.author_name,
            author_email: reviewForm.author_email || null,
            rating: reviewForm.rating, comment: reviewForm.comment, is_approved: true
        }]);
        setReviewForm({ author_name: '', author_email: '', rating: 5, comment: '' });
        setReviewSuccess('Review submitted successfully! Thank you.');
        setSubmitting(false);
        fetchReviews();
        setTimeout(() => setReviewSuccess(''), 4000);
    };

    const handleSubmitQuestion = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!faqForm.name || !faqForm.question) return;
        setFaqSubmitting(true);
        await supabase.from('product_faqs').insert([{
            product_id: productId, asker_name: faqForm.name,
            asker_telegram: faqForm.telegram || null,
            question: faqForm.question, status: 'pending'
        }]);
        // Notify admin on Telegram
        await fetch('/api/notify-question', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                productTitle: product?.title,
                question: faqForm.question,
                askerName: faqForm.name,
                askerTelegram: faqForm.telegram
            })
        });
        setFaqForm({ name: '', telegram: '', question: '' });
        setFaqSuccess('Question submitted! We\'ll answer it soon.');
        setFaqSubmitting(false);
        setTimeout(() => setFaqSuccess(''), 4000);
    };

    // Ratings
    const ratingDist = [5, 4, 3, 2, 1].map(star => ({
        star,
        count: reviews.filter(r => Math.round(r.rating) === star).length,
        pct: reviews.length > 0 ? (reviews.filter(r => Math.round(r.rating) === star).length / reviews.length) * 100 : 0
    }));
    const avgRating = reviews.length > 0
        ? (reviews.reduce((s, r) => s + Number(r.rating), 0) / reviews.length).toFixed(1) : '0';

    if (loading) return <div className={styles.detailPage}><div className={styles.loadingState}>Loading...</div></div>;
    if (!product) return <div className={styles.detailPage}><div className={styles.loadingState}>Product not found.</div></div>;

    const savings = product.old_price ? (Number(product.old_price) - Number(product.price)).toFixed(0) : null;

    return (
        <>
            <div className={styles.detailPage}>
                {/* Header */}
                <header className={globalStyles.header}>
                    <div className={globalStyles.logo}><Zap size={24} fill="#111111" stroke="none" /> KurdServe</div>
                    <nav>
                        <ul className={globalStyles.navLinks}>
                            <li><a href="/" className={globalStyles.navLink}>Home</a></li>
                            <li><a href="/store" className={globalStyles.navLink}>Products</a></li>
                            <li><a href="/wishlist" className={globalStyles.navLink}>
                                <Heart size={16} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> Wishlist
                            </a></li>
                        </ul>
                    </nav>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <button className={globalStyles.navButton} onClick={() => setCartOpen(true)}>
                            <ShoppingCart size={16} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
                            Cart {itemCount > 0 && <span style={{
                                background: '#111', color: 'white', borderRadius: '50%',
                                width: '20px', height: '20px', display: 'inline-flex',
                                alignItems: 'center', justifyContent: 'center', fontSize: '0.6875rem',
                                fontWeight: 700, marginLeft: '4px'
                            }}>{itemCount}</span>}
                        </button>
                        <LoginModal />
                    </div>
                </header>

                <div className={styles.detailContent}>
                    {/* Breadcrumb */}
                    <div className={styles.breadcrumb}>
                        <a href="/">Home</a><ChevronRight size={14} />
                        <a href="/store">Products</a><ChevronRight size={14} />
                        <span className={styles.breadcrumbActive}>{product.title}</span>
                    </div>

                    {/* Product Hero */}
                    <div className={styles.productHero}>
                        <div className={styles.productImageWrapper} style={{ background: product.bg_color }}>
                            <div className={styles.productBadge}>
                                <span className={`${styles.badge} ${styles.badgeCat}`}>{product.category}</span>
                                {product.is_popular && <span className={`${styles.badge} ${styles.badgePopular}`}>Best Seller</span>}
                            </div>

                            {/* Wishlist */}
                            <button
                                onClick={() => toggleWishlist(product.id)}
                                style={{
                                    position: 'absolute', top: '1rem', right: '1rem', width: '44px', height: '44px',
                                    borderRadius: '50%', background: 'rgba(255,255,255,0.9)', border: 'none',
                                    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    zIndex: 2, backdropFilter: 'blur(4px)', transition: 'all 0.2s'
                                }}
                            >
                                <Heart size={20} fill={isWishlisted(product.id) ? '#ef4444' : 'none'} color={isWishlisted(product.id) ? '#ef4444' : '#64748b'} />
                            </button>

                            {product.image_url ? (
                                <img src={product.image_url} alt={product.title} className={styles.productImage} />
                            ) : (
                                <div className={styles.productImagePlaceholder}>
                                    <div className={styles.placeholderIcon} style={{ color: product.icon_color }}>
                                        {ICON_MAP[product.icon_name] || <Box size={48} />}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className={styles.productDetails}>
                            <h1 className={styles.productTitle}>{product.title}</h1>

                            <div className={styles.productRatingRow}>
                                <StarRating rating={Number(avgRating)} />
                                <span className={styles.ratingText}>{avgRating}</span>
                                <span className={styles.reviewCount}>({reviews.length} reviews)</span>
                                {(product.views_count || 0) > 0 && (
                                    <span style={{ marginLeft: '1rem', fontSize: '0.8125rem', color: '#94a3b8', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                                        <Eye size={14} /> {product.views_count} views
                                    </span>
                                )}
                            </div>

                            <p className={styles.productDescription}>{product.description}</p>

                            <div className={styles.priceRow}>
                                <span className={styles.priceCurrent}>${Number(product.price).toFixed(2)}</span>
                                {product.old_price && (
                                    <>
                                        <span className={styles.priceOld}>${Number(product.old_price).toFixed(2)}</span>
                                        <span className={styles.priceSave}>Save ${savings}</span>
                                    </>
                                )}
                            </div>

                            <div className={styles.actionButtons}>
                                <button
                                    className={styles.buyNowBtn}
                                    onClick={() => { addToCart(product); setCartOpen(true); }}
                                    style={isInCart(product.id) ? { background: '#059669' } : {}}
                                >
                                    <ShoppingCart size={18} /> {isInCart(product.id) ? 'View Cart' : 'Add to Cart'}
                                </button>
                                {product.preview_url && (
                                    <button className={styles.previewBtn} onClick={() => window.open(product.preview_url!, '_blank')}>
                                        <ExternalLink size={18} /> Live Preview
                                    </button>
                                )}
                            </div>

                            <div className={styles.featuresList}>
                                <div className={styles.featureItem}><CheckCircle2 size={18} className={styles.featureCheckIcon} /> Instant digital download</div>
                                <div className={styles.featureItem}><CheckCircle2 size={18} className={styles.featureCheckIcon} /> Lifetime access & free updates</div>
                                <div className={styles.featureItem}><CheckCircle2 size={18} className={styles.featureCheckIcon} /> Commercial license included</div>
                                <div className={styles.featureItem}><CheckCircle2 size={18} className={styles.featureCheckIcon} /> Priority support</div>
                            </div>
                        </div>
                    </div>

                    <hr className={styles.divider} />

                    {/* FAQ Section */}
                    <section className={styles.reviewsSection}>
                        <div className={styles.reviewsHeader}>
                            <h2 className={styles.reviewsTitle}>
                                <HelpCircle size={22} style={{ verticalAlign: 'middle', marginRight: '0.5rem' }} />
                                Frequently Asked Questions
                            </h2>
                        </div>

                        {faqs.length > 0 && (
                            <div style={{ marginBottom: '2rem' }}>
                                {faqs.map(faq => (
                                    <div key={faq.id} style={{
                                        border: '1px solid #f1f5f9', borderRadius: '12px',
                                        marginBottom: '0.75rem', overflow: 'hidden', transition: 'all 0.2s'
                                    }}>
                                        <button
                                            onClick={() => setOpenFaqId(openFaqId === faq.id ? null : faq.id)}
                                            style={{
                                                width: '100%', padding: '1rem 1.25rem', background: 'white',
                                                border: 'none', cursor: 'pointer', display: 'flex',
                                                justifyContent: 'space-between', alignItems: 'center',
                                                fontFamily: 'Inter, sans-serif', fontSize: '0.9375rem',
                                                fontWeight: 600, color: '#111', textAlign: 'left'
                                            }}
                                        >
                                            <span>Q: {faq.question}</span>
                                            <ChevronDown size={18} style={{
                                                transform: openFaqId === faq.id ? 'rotate(180deg)' : 'rotate(0)',
                                                transition: 'transform 0.2s', flexShrink: 0, color: '#94a3b8'
                                            }} />
                                        </button>
                                        {openFaqId === faq.id && faq.answer && (
                                            <div style={{
                                                padding: '0 1.25rem 1rem', fontSize: '0.875rem',
                                                color: '#475569', lineHeight: 1.6, borderTop: '1px solid #f8fafc'
                                            }}>
                                                <strong style={{ color: '#059669' }}>A:</strong> {faq.answer}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Ask a Question */}
                        <div className={styles.writeReview} style={{ borderTop: faqs.length > 0 ? '1px solid #f1f5f9' : 'none', paddingTop: faqs.length > 0 ? '2rem' : '0' }}>
                            <h3 className={styles.writeReviewTitle}>
                                <MessageCircle size={18} style={{ verticalAlign: 'middle', marginRight: '0.5rem' }} />
                                Ask a Question
                            </h3>
                            {faqSuccess && <div className={styles.successMsg}>{faqSuccess}</div>}
                            <form onSubmit={handleSubmitQuestion}>
                                <div className={styles.formRow}>
                                    <div className={styles.formGroup}>
                                        <label className={styles.formLabel}>Your Name *</label>
                                        <input type="text" className={styles.formInput} value={faqForm.name}
                                            onChange={e => setFaqForm({ ...faqForm, name: e.target.value })}
                                            placeholder="Your name" required />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label className={styles.formLabel}>Telegram (optional)</label>
                                        <input type="text" className={styles.formInput} value={faqForm.telegram}
                                            onChange={e => setFaqForm({ ...faqForm, telegram: e.target.value })}
                                            placeholder="@username" />
                                    </div>
                                </div>
                                <div className={styles.formGroup}>
                                    <label className={styles.formLabel}>Your Question *</label>
                                    <textarea className={styles.formTextarea} value={faqForm.question}
                                        onChange={e => setFaqForm({ ...faqForm, question: e.target.value })}
                                        placeholder="What would you like to know about this product?" required />
                                </div>
                                <button type="submit" className={styles.submitReviewBtn} disabled={faqSubmitting}>
                                    {faqSubmitting ? 'Submitting...' : 'Submit Question'}
                                </button>
                            </form>
                        </div>
                    </section>

                    <hr className={styles.divider} />

                    {/* Reviews Section */}
                    <section className={styles.reviewsSection}>
                        <div className={styles.reviewsHeader}>
                            <h2 className={styles.reviewsTitle}>Customer Reviews</h2>
                        </div>

                        {reviews.length > 0 && (
                            <div className={styles.reviewsSummary}>
                                <div className={styles.avgRatingBlock}>
                                    <span className={styles.avgNumber}>{avgRating}</span>
                                    <div className={styles.avgStars}><StarRating rating={Number(avgRating)} size={16} /></div>
                                    <span className={styles.avgCount}>{reviews.length} reviews</span>
                                </div>
                                <div className={styles.ratingBars}>
                                    {ratingDist.map(r => (
                                        <div key={r.star} className={styles.ratingBarRow}>
                                            <span className={styles.ratingBarLabel}>{r.star}</span>
                                            <Star size={14} fill="#f59e0b" color="#f59e0b" />
                                            <div className={styles.ratingBarTrack}>
                                                <div className={styles.ratingBarFill} style={{ width: `${r.pct}%` }}></div>
                                            </div>
                                            <span className={styles.ratingBarCount}>{r.count}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className={styles.reviewsList}>
                            {reviews.length === 0 && <div className={styles.emptyReviews}>No reviews yet. Be the first to review this product!</div>}
                            {reviews.map(review => (
                                <div key={review.id} className={styles.reviewCard}>
                                    <div className={styles.reviewTop}>
                                        <div className={styles.reviewAuthor}>
                                            <div className={styles.reviewAvatar}>{review.author_name.charAt(0).toUpperCase()}</div>
                                            <div className={styles.reviewAuthorInfo}>
                                                <span className={styles.reviewName}>{review.author_name}</span>
                                                <span className={styles.reviewDate}>
                                                    {new Date(review.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                                                </span>
                                            </div>
                                        </div>
                                        <div className={styles.reviewStars}><StarRating rating={review.rating} size={16} /></div>
                                    </div>
                                    <p className={styles.reviewComment}>{review.comment}</p>
                                </div>
                            ))}
                        </div>

                        {/* Write a Review */}
                        <div className={styles.writeReview}>
                            <h3 className={styles.writeReviewTitle}>Write a Review</h3>
                            {reviewSuccess && <div className={styles.successMsg}>{reviewSuccess}</div>}
                            <form onSubmit={handleSubmitReview}>
                                <div className={styles.formRow}>
                                    <div className={styles.formGroup}>
                                        <label className={styles.formLabel}>Name *</label>
                                        <input type="text" className={styles.formInput} value={reviewForm.author_name}
                                            onChange={e => setReviewForm({ ...reviewForm, author_name: e.target.value })}
                                            placeholder="Your name" required />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label className={styles.formLabel}>Email (optional)</label>
                                        <input type="email" className={styles.formInput} value={reviewForm.author_email}
                                            onChange={e => setReviewForm({ ...reviewForm, author_email: e.target.value })}
                                            placeholder="your@email.com" />
                                    </div>
                                </div>
                                <div className={styles.formGroup}>
                                    <label className={styles.formLabel}>Rating</label>
                                    <div className={styles.ratingSelect}>
                                        {[1, 2, 3, 4, 5].map(star => (
                                            <span key={star} className={styles.ratingStar} onClick={() => setReviewForm({ ...reviewForm, rating: star })}>
                                                <Star size={24} fill={star <= reviewForm.rating ? '#f59e0b' : '#e2e8f0'} color={star <= reviewForm.rating ? '#f59e0b' : '#e2e8f0'} />
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className={styles.formGroup}>
                                    <label className={styles.formLabel}>Your Review *</label>
                                    <textarea className={styles.formTextarea} value={reviewForm.comment}
                                        onChange={e => setReviewForm({ ...reviewForm, comment: e.target.value })}
                                        placeholder="Share your experience with this product..." required />
                                </div>
                                <button type="submit" className={styles.submitReviewBtn} disabled={submitting}>
                                    {submitting ? 'Submitting...' : 'Submit Review'}
                                </button>
                            </form>
                        </div>
                    </section>
                </div>
            </div>

            {/* Cart Drawer */}
            <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />

            {/* Footer */}
            <footer className={globalStyles.footer}>
                <div className={globalStyles.footerContent}>
                    <div className={globalStyles.footerBrand}>
                        <div className={globalStyles.logo}><Zap size={24} fill="#111111" stroke="none" /> KurdServe</div>
                        <p className={globalStyles.footerDesc}>A smarter dashboard for getting things done. Premium digital tools for modern teams.</p>
                        <div className={globalStyles.socialLinks}>
                            <a href="#" className={globalStyles.socialIcon}><Twitter size={18} /></a>
                            <a href="#" className={globalStyles.socialIcon}><Github size={18} /></a>
                            <a href="#" className={globalStyles.socialIcon}><Linkedin size={18} /></a>
                        </div>
                    </div>
                    <div className={globalStyles.footerColumn}>
                        <h4 className={globalStyles.footerColumnTitle}>Product</h4>
                        <a href="#" className={globalStyles.footerLink}>Features</a>
                        <a href="#" className={globalStyles.footerLink}>Integrations</a>
                        <a href="#" className={globalStyles.footerLink}>Pricing</a>
                        <a href="#" className={globalStyles.footerLink}>Changelog</a>
                    </div>
                    <div className={globalStyles.footerColumn}>
                        <h4 className={globalStyles.footerColumnTitle}>Company</h4>
                        <a href="#" className={globalStyles.footerLink}>About Us</a>
                        <a href="#" className={globalStyles.footerLink}>Careers</a>
                        <a href="#" className={globalStyles.footerLink}>Blog</a>
                        <a href="#" className={globalStyles.footerLink}>Contact</a>
                    </div>
                    <div className={globalStyles.footerColumn}>
                        <h4 className={globalStyles.footerColumnTitle}>Legal</h4>
                        <a href="#" className={globalStyles.footerLink}>Privacy Policy</a>
                        <a href="#" className={globalStyles.footerLink}>Terms of Service</a>
                        <a href="#" className={globalStyles.footerLink}>Cookie Policy</a>
                    </div>
                </div>
                <div className={globalStyles.footerBottom}>
                    <div>&copy; 2026 KurdServe Inc. All rights reserved.</div>
                    <div className={globalStyles.footerBottomLinks}>
                        <a href="#" className={globalStyles.footerLink}>Status</a>
                        <a href="#" className={globalStyles.footerLink}>Privacy</a>
                        <a href="#" className={globalStyles.footerLink}>Terms</a>
                    </div>
                </div>
            </footer>
        </>
    );
}
