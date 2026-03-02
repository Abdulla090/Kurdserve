'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import globalStyles from '../page.module.css';
import storeStyles from '../store/store.module.css';
import styles from './wishlist.module.css';
import { supabase, type Product } from '@/lib/supabase';
import { useWishlist } from '@/lib/WishlistContext';
import { useCart } from '@/lib/CartContext';
import CartDrawer from '../components/CartDrawer';
import LoginModal from '../components/LoginModal';
import {
    Zap, Heart, Star, Box, Code, LayoutGrid, MonitorSmartphone,
    Palette, Briefcase, Shield, Globe, FileText, ShoppingCart,
    Twitter, Github, Linkedin, ArrowRight, ChevronRight
} from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
    Box: <Box size={32} />, Code: <Code size={32} />, LayoutGrid: <LayoutGrid size={32} />,
    MonitorSmartphone: <MonitorSmartphone size={32} />, Palette: <Palette size={32} />,
    Briefcase: <Briefcase size={32} />, Zap: <Zap size={32} />, Shield: <Shield size={32} />,
    Globe: <Globe size={32} />, FileText: <FileText size={32} />,
};

export default function WishlistPage() {
    const { wishlist, toggleWishlist, isWishlisted } = useWishlist();
    const { addToCart, isInCart, itemCount } = useCart();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [cartOpen, setCartOpen] = useState(false);

    useEffect(() => {
        if (wishlist.length > 0) {
            supabase
                .from('products')
                .select('*')
                .in('id', wishlist)
                .then(({ data }) => {
                    if (data) setProducts(data);
                    setLoading(false);
                });
        } else {
            setProducts([]);
            setLoading(false);
        }
    }, [wishlist]);

    return (
        <>
            <main className={styles.wishlistPage}>
                <header className={globalStyles.header}>
                    <div className={globalStyles.logo}>
                        <Zap size={24} fill="#111111" stroke="none" />
                        KurdServe
                    </div>
                    <nav>
                        <ul className={globalStyles.navLinks}>
                            <li><a href="/" className={globalStyles.navLink}>Home</a></li>
                            <li><a href="/store" className={globalStyles.navLink}>Products</a></li>
                            <li><a href="/wishlist" className={globalStyles.navLink} style={{ color: '#111', fontWeight: 600 }}>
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

                <div className={styles.wishlistContent}>
                    <h1 className={styles.wishlistTitle}>
                        <Heart size={28} fill="#ef4444" color="#ef4444" style={{ verticalAlign: 'middle', marginRight: '0.5rem' }} />
                        Your Wishlist
                    </h1>
                    <p className={styles.wishlistSubtitle}>{wishlist.length} item{wishlist.length !== 1 ? 's' : ''} saved</p>

                    {wishlist.length === 0 ? (
                        <div className={styles.wishlistEmpty}>
                            <Heart size={64} className={styles.wishlistEmptyIcon} />
                            <p className={styles.wishlistEmptyTitle}>Your wishlist is empty</p>
                            <p className={styles.wishlistEmptyDesc}>Browse our products and tap the heart icon to save items you love</p>
                            <Link href="/store" className={styles.browseBtn}>
                                Browse Products <ArrowRight size={18} />
                            </Link>
                        </div>
                    ) : (
                        <div className={styles.wishlistGrid}>
                            {products.map(product => (
                                <Link key={product.id} href={`/store/${product.id}`} className={storeStyles.productCard} style={{ textDecoration: 'none' }}>
                                    <div className={storeStyles.productImageContainer} style={{ background: product.bg_color }}>
                                        <div className={storeStyles.productCategory}>{product.category}</div>
                                        <button
                                            onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWishlist(product.id); }}
                                            style={{
                                                position: 'absolute', top: '0.75rem', right: '0.75rem',
                                                width: '36px', height: '36px', borderRadius: '50%',
                                                background: 'rgba(255,255,255,0.9)', border: 'none',
                                                cursor: 'pointer', display: 'flex', alignItems: 'center',
                                                justifyContent: 'center', zIndex: 2
                                            }}
                                        >
                                            <Heart size={16} fill="#ef4444" color="#ef4444" />
                                        </button>
                                        {product.image_url ? (
                                            <img src={product.image_url} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        ) : (
                                            <div className={storeStyles.productIcon} style={{ color: product.icon_color }}>
                                                {ICON_MAP[product.icon_name] || <Box size={32} />}
                                            </div>
                                        )}
                                    </div>
                                    <div className={storeStyles.productInfo}>
                                        <h3 className={storeStyles.productTitle}>{product.title}</h3>
                                        <p className={storeStyles.productDesc}>{product.description}</p>
                                        <div className={storeStyles.productMeta}>
                                            <div className={storeStyles.productRating}>
                                                <Star size={16} className={storeStyles.starIcon} fill="currentColor" />
                                                {Number(product.rating).toFixed(1)}
                                            </div>
                                            <div className={storeStyles.productFooter}>
                                                <span className={storeStyles.productPrice}>${Number(product.price).toFixed(2)}</span>
                                            </div>
                                        </div>
                                        <button
                                            className={storeStyles.buyButton}
                                            onClick={(e) => { e.preventDefault(); e.stopPropagation(); addToCart(product); }}
                                            style={isInCart(product.id) ? { background: '#059669', color: 'white', borderColor: '#059669' } : {}}
                                        >
                                            <ShoppingCart size={16} /> {isInCart(product.id) ? 'In Cart' : 'Add to Cart'}
                                        </button>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </main>

            <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />

            <footer className={globalStyles.footer}>
                <div className={globalStyles.footerContent}>
                    <div className={globalStyles.footerBrand}>
                        <div className={globalStyles.logo}><Zap size={24} fill="#111111" stroke="none" /> KurdServe</div>
                        <p className={globalStyles.footerDesc}>A smarter dashboard for getting things done.</p>
                        <div className={globalStyles.socialLinks}>
                            <a href="#" className={globalStyles.socialIcon}><Twitter size={18} /></a>
                            <a href="#" className={globalStyles.socialIcon}><Github size={18} /></a>
                            <a href="#" className={globalStyles.socialIcon}><Linkedin size={18} /></a>
                        </div>
                    </div>
                </div>
                <div className={globalStyles.footerBottom}>
                    <div>&copy; 2026 KurdServe Inc. All rights reserved.</div>
                </div>
            </footer>
        </>
    );
}
