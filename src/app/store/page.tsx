'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import globalStyles from '../page.module.css';
import styles from './store.module.css';
import { supabase, type Product } from '@/lib/supabase';
import { useCart } from '@/lib/CartContext';
import { useWishlist } from '@/lib/WishlistContext';
import CartDrawer from '../components/CartDrawer';
import LoginModal from '../components/LoginModal';
import {
    Zap,
    Twitter,
    Github,
    Linkedin,
    ArrowRight,
    Star,
    LayoutGrid,
    Code,
    Box,
    Palette,
    Briefcase,
    MonitorSmartphone,
    ChevronRight,
    Sparkles,
    Shield,
    Globe,
    FileText,
    Heart,
    ShoppingCart,
    Eye,
    TrendingUp
} from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
    Box: <Box size={32} />,
    Code: <Code size={32} />,
    LayoutGrid: <LayoutGrid size={32} />,
    MonitorSmartphone: <MonitorSmartphone size={32} />,
    Palette: <Palette size={32} />,
    Briefcase: <Briefcase size={32} />,
    Zap: <Zap size={32} />,
    Shield: <Shield size={32} />,
    Globe: <Globe size={32} />,
    FileText: <FileText size={32} />,
};

export default function StorePage() {
    const [activeTab, setActiveTab] = useState("All");
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [categories, setCategories] = useState<string[]>(["All"]);
    const [cartOpen, setCartOpen] = useState(false);

    const { addToCart, isInCart, itemCount } = useCart();
    const { toggleWishlist, isWishlisted } = useWishlist();

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .eq('is_published', true)
            .order('created_at', { ascending: false });

        if (!error && data) {
            setProducts(data);
            const cats = Array.from(new Set(data.map(p => p.category)));
            setCategories(["All", ...cats]);
        }
        setLoading(false);
    };

    const filteredProducts = activeTab === "All"
        ? products
        : products.filter(p => p.category === activeTab);

    const handleAddToCart = (e: React.MouseEvent, product: Product) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product);
    };

    const handleToggleWishlist = (e: React.MouseEvent, productId: string) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(productId);
    };

    return (
        <>
            <main className={styles.storeMain}>
                {/* Navbar */}
                <header className={globalStyles.header}>
                    <div className={globalStyles.logo}>
                        <Zap size={24} fill="#111111" stroke="none" />
                        KurdServe
                    </div>
                    <nav>
                        <ul className={globalStyles.navLinks}>
                            <li><a href="/" className={globalStyles.navLink}>Home</a></li>
                            <li><a href="#" className={globalStyles.navLink}>Why KurdServe</a></li>
                            <li><a href="/store" className={globalStyles.navLink} style={{ color: '#111111', fontWeight: 600 }}>Products</a></li>
                            <li><a href="/wishlist" className={globalStyles.navLink}>
                                <Heart size={16} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> Wishlist
                            </a></li>
                        </ul>
                    </nav>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <button className={globalStyles.navButton} onClick={() => setCartOpen(true)} style={{ position: 'relative' }}>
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

                {/* Store Hero */}
                <section className={styles.storeHero}>
                    <h1 className={styles.title}>Premium Digital Tools.</h1>
                    <p className={styles.subtitle}>
                        Elevate your workflow instantly with our curated UI kits, robust SaaS scripts, and beautifully designed templates crafted by industry veterans.
                    </p>

                    <div className={styles.categories}>
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveTab(cat)}
                                className={`${styles.categoryPill} ${activeTab === cat ? styles.active : ''}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </section>

                {/* Main Content */}
                <div className={styles.storeContent}>
                    {/* Banner */}
                    <div className={styles.serviceBanner}>
                        <div className={styles.bannerContent}>
                            <h2 className={styles.bannerTitle}>Need custom development?</h2>
                            <p className={styles.bannerDesc}>
                                Our core agency team is available to build your next big SaaS idea from the ground up, tailored exactly to your specification. Fast, scalable, and pixel-perfect.
                            </p>
                            <button className={styles.bannerButton}>
                                Book a consultation <ArrowRight size={18} />
                            </button>
                        </div>
                        <div className={styles.bannerGraphic}>
                            <div className={styles.graphicCard}>
                                <div className={styles.gCardIcon}><Code size={20} color="#60a5fa" /></div>
                                <div className={styles.gCardLine} style={{ width: '80%' }}></div>
                                <div className={styles.gCardLine} style={{ width: '60%' }}></div>
                                <div className={styles.gCardLine} style={{ width: '40%' }}></div>
                            </div>
                            <div className={styles.graphicCard}>
                                <div className={styles.gCardIcon}><Sparkles size={20} color="#c084fc" /></div>
                                <div className={styles.gCardLine} style={{ width: '70%' }}></div>
                                <div className={styles.gCardLine} style={{ width: '90%' }}></div>
                                <div className={styles.gCardLine} style={{ width: '50%' }}></div>
                            </div>
                        </div>
                    </div>

                    <div style={{ marginTop: '2rem' }}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>
                                {activeTab === 'All' ? 'Latest Products' : `${activeTab} (${filteredProducts.length})`}
                            </h2>
                        </div>

                        {loading ? (
                            <div style={{ textAlign: 'center', padding: '4rem', color: '#94a3b8' }}>
                                <p>Loading products...</p>
                            </div>
                        ) : (
                            <div className={styles.productGrid}>
                                {filteredProducts.map(product => (
                                    <Link key={product.id} href={`/store/${product.id}`} className={styles.productCard} style={{ textDecoration: 'none' }}>

                                        <div className={styles.productImageContainer} style={{ background: product.bg_color }}>
                                            <div className={styles.productCategory}>{product.category}</div>
                                            {product.is_popular && <div className={styles.badgePopular}>Best Seller</div>}

                                            {/* Trending badge */}
                                            {(product.views_count || 0) > 50 && (
                                                <div style={{
                                                    position: 'absolute', bottom: '0.75rem', left: '0.75rem',
                                                    background: 'rgba(239, 68, 68, 0.9)', color: 'white',
                                                    padding: '0.25rem 0.6rem', borderRadius: '6px',
                                                    fontSize: '0.6875rem', fontWeight: 600,
                                                    display: 'flex', alignItems: 'center', gap: '0.25rem',
                                                    backdropFilter: 'blur(4px)'
                                                }}>
                                                    <TrendingUp size={10} /> Trending
                                                </div>
                                            )}

                                            {/* Wishlist heart */}
                                            <button
                                                onClick={(e) => handleToggleWishlist(e, product.id)}
                                                style={{
                                                    position: 'absolute', top: '0.75rem', right: '0.75rem',
                                                    width: '36px', height: '36px', borderRadius: '50%',
                                                    background: 'rgba(255,255,255,0.9)', border: 'none',
                                                    cursor: 'pointer', display: 'flex', alignItems: 'center',
                                                    justifyContent: 'center', backdropFilter: 'blur(4px)',
                                                    transition: 'all 0.2s', zIndex: 2
                                                }}
                                            >
                                                <Heart
                                                    size={16}
                                                    fill={isWishlisted(product.id) ? '#ef4444' : 'none'}
                                                    color={isWishlisted(product.id) ? '#ef4444' : '#94a3b8'}
                                                />
                                            </button>

                                            {product.image_url ? (
                                                <img src={product.image_url} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                            ) : (
                                                <div className={styles.productIcon} style={{ color: product.icon_color }}>
                                                    {ICON_MAP[product.icon_name] || <Box size={32} />}
                                                </div>
                                            )}
                                        </div>

                                        <div className={styles.productInfo}>
                                            <h3 className={styles.productTitle}>{product.title}</h3>
                                            <p className={styles.productDesc}>{product.description}</p>

                                            <div className={styles.productMeta}>
                                                <div className={styles.productRating}>
                                                    <Star size={16} className={styles.starIcon} fill="currentColor" />
                                                    {Number(product.rating).toFixed(1)} <span className={styles.salesCount}>({product.reviews_count})</span>
                                                    {(product.views_count || 0) > 0 && (
                                                        <span style={{ marginLeft: '0.5rem', fontSize: '0.75rem', color: '#94a3b8', display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                                                            <Eye size={12} /> {product.views_count}
                                                        </span>
                                                    )}
                                                </div>
                                                <div className={styles.productFooter}>
                                                    <span className={styles.productPrice}>${Number(product.price).toFixed(2)}</span>
                                                    {product.old_price && <span className={styles.priceStrike}>${Number(product.old_price).toFixed(2)}</span>}
                                                </div>
                                            </div>

                                            <button
                                                className={styles.buyButton}
                                                onClick={(e) => handleAddToCart(e, product)}
                                                style={isInCart(product.id) ? { background: '#059669', color: 'white', borderColor: '#059669' } : {}}
                                            >
                                                {isInCart(product.id) ? (
                                                    <><ShoppingCart size={16} /> In Cart</>
                                                ) : (
                                                    <><ShoppingCart size={16} /> Add to Cart</>
                                                )}
                                            </button>
                                        </div>

                                    </Link>
                                ))}

                                {filteredProducts.length === 0 && !loading && (
                                    <div style={{ padding: '4rem', textAlign: 'center', gridColumn: '1 / -1', color: '#64748b' }}>
                                        No products found in this category yet.
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </main>

            {/* Cart Drawer */}
            <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />

            {/* Footer */}
            <footer className={globalStyles.footer}>
                <div className={globalStyles.footerContent}>
                    <div className={globalStyles.footerBrand}>
                        <div className={globalStyles.logo}>
                            <Zap size={24} fill="#111111" stroke="none" />
                            KurdServe
                        </div>
                        <p className={globalStyles.footerDesc}>
                            A smarter dashboard for getting things done. We build tools that help teams plan, prioritize, and execute with clarity.
                        </p>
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
                        <a href="#" className={globalStyles.footerLink}>Docs</a>
                    </div>
                    <div className={globalStyles.footerColumn}>
                        <h4 className={globalStyles.footerColumnTitle}>Company</h4>
                        <a href="#" className={globalStyles.footerLink}>About Us</a>
                        <a href="#" className={globalStyles.footerLink}>Careers</a>
                        <a href="#" className={globalStyles.footerLink}>Blog</a>
                        <a href="#" className={globalStyles.footerLink}>Contact</a>
                        <a href="#" className={globalStyles.footerLink}>Partners</a>
                    </div>
                    <div className={globalStyles.footerColumn}>
                        <h4 className={globalStyles.footerColumnTitle}>Legal</h4>
                        <a href="#" className={globalStyles.footerLink}>Privacy Policy</a>
                        <a href="#" className={globalStyles.footerLink}>Terms of Service</a>
                        <a href="#" className={globalStyles.footerLink}>Cookie Policy</a>
                        <a href="#" className={globalStyles.footerLink}>Security</a>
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
