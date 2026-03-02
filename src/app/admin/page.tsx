'use client';

import React, { useState, useEffect, useCallback } from 'react';
import styles from './admin.module.css';
import { supabase, type Product, type Coupon, type ProductFAQ } from '@/lib/supabase';
import {
    Zap,
    Package,
    Plus,
    X,
    Pencil,
    Trash2,
    BarChart3,
    DollarSign,
    TrendingUp,
    LogOut,
    Eye,
    Box,
    ImagePlus,
    Upload,
    Tag,
    HelpCircle,
    MessageCircle,
    Check
} from 'lucide-react';

const CATEGORIES = ['UI Kits', 'SaaS Scripts', 'Templates', 'Assets', 'Documents', 'Services'];
const ICON_OPTIONS = ['Box', 'Code', 'LayoutGrid', 'MonitorSmartphone', 'Palette', 'Briefcase', 'Zap', 'Shield', 'Globe', 'FileText'];
const BG_COLORS = ['#f1f5f9', '#eff6ff', '#1e293b', '#fdf4ff', '#ffedd5', '#ecfdf5', '#fef2f2', '#f5f3ff'];
const ICON_COLORS = ['#111111', '#3b82f6', '#1d4ed8', '#d946ef', '#ea580c', '#059669', '#dc2626', '#7c3aed'];

export default function AdminPage() {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loginError, setLoginError] = useState('');
    const [loginLoading, setLoginLoading] = useState(false);

    // Products state
    const [products, setProducts] = useState<Product[]>([]);
    const [productsLoading, setProductsLoading] = useState(false);

    // Modal state
    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [saving, setSaving] = useState(false);
    const [successMsg, setSuccessMsg] = useState('');

    // Active tab
    const [activeTab, setActiveTab] = useState<'products' | 'coupons' | 'faqs'>('products');

    // Coupons state
    const [coupons, setCoupons] = useState<Coupon[]>([]);
    const [couponForm, setCouponForm] = useState({ code: '', discount_percent: '', usage_limit: '' });
    const [showCouponModal, setShowCouponModal] = useState(false);

    // FAQs state
    const [pendingFaqs, setPendingFaqs] = useState<ProductFAQ[]>([]);
    const [answeredFaqs, setAnsweredFaqs] = useState<ProductFAQ[]>([]);
    const [faqAnswer, setFaqAnswer] = useState<Record<string, string>>({});

    // Form state
    const [form, setForm] = useState({
        title: '',
        description: '',
        category: 'Templates',
        price: '',
        old_price: '',
        rating: '0',
        reviews_count: '0',
        bg_color: '#f1f5f9',
        icon_name: 'Box',
        icon_color: '#111111',
        is_popular: false,
        is_published: true,
        download_url: '',
        preview_url: '',
        image_url: ''
    });

    // Image upload state
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [uploading, setUploading] = useState(false);

    // Check auth session
    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            setUser(session?.user ?? null);
            setLoading(false);
        });

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
        });

        return () => subscription.unsubscribe();
    }, []);

    // Fetch products when logged in
    const fetchProducts = useCallback(async () => {
        setProductsLoading(true);
        // Fetch all products (including unpublished) for admin
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .order('created_at', { ascending: false });

        if (!error && data) {
            setProducts(data);
        }
        setProductsLoading(false);
    }, []);

    useEffect(() => {
        if (user) {
            fetchProducts();
            fetchCoupons();
            fetchFaqs();
        }
    }, [user, fetchProducts]);

    // Fetch coupons
    const fetchCoupons = async () => {
        const { data } = await supabase.from('coupons').select('*').order('created_at', { ascending: false });
        if (data) setCoupons(data);
    };

    // Fetch FAQs
    const fetchFaqs = async () => {
        const { data: pending } = await supabase.from('product_faqs').select('*').eq('status', 'pending').order('created_at', { ascending: false });
        const { data: answered } = await supabase.from('product_faqs').select('*').eq('status', 'answered').order('created_at', { ascending: false });
        if (pending) setPendingFaqs(pending);
        if (answered) setAnsweredFaqs(answered);
    };

    // Login handler
    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoginError('');
        setLoginLoading(true);

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password
        });

        if (error) {
            setLoginError(error.message);
        }
        setLoginLoading(false);
    };

    // Logout handler
    const handleLogout = async () => {
        await supabase.auth.signOut();
        setUser(null);
    };

    // Open modal for create/edit
    const openCreate = () => {
        setEditingProduct(null);
        setImageFile(null);
        setImagePreview(null);
        setForm({
            title: '',
            description: '',
            category: 'Templates',
            price: '',
            old_price: '',
            rating: '0',
            reviews_count: '0',
            bg_color: '#f1f5f9',
            icon_name: 'Box',
            icon_color: '#111111',
            is_popular: false,
            is_published: true,
            download_url: '',
            preview_url: '',
            image_url: ''
        });
        setShowModal(true);
    };

    const openEdit = (product: Product) => {
        setEditingProduct(product);
        setImageFile(null);
        setImagePreview(product.image_url || null);
        setForm({
            title: product.title,
            description: product.description || '',
            category: product.category,
            price: String(product.price),
            old_price: product.old_price ? String(product.old_price) : '',
            rating: String(product.rating),
            reviews_count: String(product.reviews_count),
            bg_color: product.bg_color,
            icon_name: product.icon_name,
            icon_color: product.icon_color,
            is_popular: product.is_popular,
            is_published: product.is_published,
            download_url: product.download_url || '',
            preview_url: product.preview_url || '',
            image_url: product.image_url || ''
        });
        setShowModal(true);
    };

    // Handle image file selection
    const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => setImagePreview(reader.result as string);
            reader.readAsDataURL(file);
        }
    };

    // Upload image to Supabase Storage
    const uploadImage = async (file: File): Promise<string | null> => {
        setUploading(true);
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
        const filePath = `products/${fileName}`;

        const { error } = await supabase.storage
            .from('product-images')
            .upload(filePath, file);

        if (error) {
            console.error('Upload error:', error);
            setUploading(false);
            return null;
        }

        const { data: { publicUrl } } = supabase.storage
            .from('product-images')
            .getPublicUrl(filePath);

        setUploading(false);
        return publicUrl;
    };

    // Save product
    const handleSave = async () => {
        if (!form.title || !form.price) return;
        setSaving(true);

        let imageUrl = form.image_url || null;

        // Upload new image if selected
        if (imageFile) {
            const uploadedUrl = await uploadImage(imageFile);
            if (uploadedUrl) {
                imageUrl = uploadedUrl;
            }
        }

        const payload = {
            title: form.title,
            description: form.description || null,
            category: form.category,
            price: parseFloat(form.price),
            old_price: form.old_price ? parseFloat(form.old_price) : null,
            rating: parseFloat(form.rating) || 0,
            reviews_count: parseInt(form.reviews_count) || 0,
            bg_color: form.bg_color,
            icon_name: form.icon_name,
            icon_color: form.icon_color,
            is_popular: form.is_popular,
            is_published: form.is_published,
            download_url: form.download_url || null,
            preview_url: form.preview_url || null,
            image_url: imageUrl,
            updated_at: new Date().toISOString()
        };

        if (editingProduct) {
            await supabase.from('products').update(payload).eq('id', editingProduct.id);
            setSuccessMsg('Product updated successfully!');
        } else {
            await supabase.from('products').insert([payload]);
            setSuccessMsg('Product created successfully!');
        }

        setSaving(false);
        setShowModal(false);
        setImageFile(null);
        setImagePreview(null);
        fetchProducts();
        setTimeout(() => setSuccessMsg(''), 3000);
    };

    // Delete product
    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this product?')) return;
        await supabase.from('products').delete().eq('id', id);
        fetchProducts();
    };

    // Stat calculations
    const totalProducts = products.length;
    const publishedProducts = products.filter(p => p.is_published).length;
    const totalRevenue = products.reduce((sum, p) => sum + Number(p.price), 0);
    const avgRating = products.length > 0
        ? (products.reduce((sum, p) => sum + Number(p.rating), 0) / products.length).toFixed(1)
        : '0';

    // Show loading screen
    if (loading) {
        return (
            <div className={styles.adminPage}>
                <div className={styles.loginContainer}>
                    <div className={styles.loginCard} style={{ textAlign: 'center' }}>
                        <p style={{ color: '#94a3b8' }}>Loading...</p>
                    </div>
                </div>
            </div>
        );
    }

    // Show login if not authenticated
    if (!user) {
        return (
            <div className={styles.adminPage}>
                <div className={styles.loginContainer}>
                    <div className={styles.loginCard}>
                        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
                            <Zap size={32} fill="#111" stroke="none" />
                        </div>
                        <h1 className={styles.loginTitle}>Admin Login</h1>
                        <p className={styles.loginSubtitle}>Sign in to manage KurdServe products</p>

                        {loginError && <div className={styles.errorMsg}>{loginError}</div>}

                        <form onSubmit={handleLogin}>
                            <div className={styles.formGroup}>
                                <label className={styles.formLabel}>Email</label>
                                <input
                                    type="email"
                                    className={styles.formInput}
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    placeholder="admin@kurdserve.com"
                                    required
                                />
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.formLabel}>Password</label>
                                <input
                                    type="password"
                                    className={styles.formInput}
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    required
                                />
                            </div>
                            <button type="submit" className={styles.loginButton} disabled={loginLoading}>
                                {loginLoading ? 'Signing in...' : 'Sign In'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        );
    }

    // Admin Dashboard
    return (
        <div className={styles.adminPage}>
            <div className={styles.dashboardLayout}>
                {/* Sidebar */}
                <aside className={styles.adminSidebar}>
                    <div className={styles.adminLogo}>
                        <Zap size={22} fill="#111" stroke="none" />
                        KurdServe
                    </div>

                    <nav className={styles.adminNav}>
                        <button className={`${styles.adminNavItem} ${activeTab === 'products' ? styles.active : ''}`} onClick={() => setActiveTab('products')}>
                            <Package size={18} /> Products
                        </button>
                        <button className={`${styles.adminNavItem} ${activeTab === 'coupons' ? styles.active : ''}`} onClick={() => setActiveTab('coupons')}>
                            <Tag size={18} /> Coupons
                        </button>
                        <button className={`${styles.adminNavItem} ${activeTab === 'faqs' ? styles.active : ''}`} onClick={() => setActiveTab('faqs')}>
                            <HelpCircle size={18} /> FAQs {pendingFaqs.length > 0 && <span style={{ background: '#ef4444', color: 'white', borderRadius: '50%', width: '20px', height: '20px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6875rem', fontWeight: 700, marginLeft: 'auto' }}>{pendingFaqs.length}</span>}
                        </button>
                        <button className={styles.adminNavItem}>
                            <BarChart3 size={18} /> Analytics
                        </button>
                        <button className={styles.adminNavItem} onClick={() => window.open('/store', '_blank')}>
                            <Eye size={18} /> Preview Store
                        </button>
                        <button
                            className={`${styles.adminNavItem} ${styles.logoutBtn}`}
                            onClick={handleLogout}
                        >
                            <LogOut size={18} /> Log Out
                        </button>
                    </nav>
                </aside>

                {/* Main */}
                <div className={styles.adminContent}>
                    {successMsg && <div className={styles.successMsg}>{successMsg}</div>}

                    {/* ===== Products Tab ===== */}
                    {activeTab === 'products' && (
                        <>
                            <div className={styles.adminHeader}>
                                <div>
                                    <h1 className={styles.adminTitle}>Products</h1>
                                    <p className={styles.adminSubtitle}>Manage your digital products and services</p>
                                </div>
                                <button className={styles.addButton} onClick={openCreate}>
                                    <Plus size={18} /> Add Product
                                </button>
                            </div>

                            <div className={styles.statsRow}>
                                <div className={styles.statCard}>
                                    <span className={styles.statLabel}>Total Products</span>
                                    <span className={styles.statValue}>{totalProducts}</span>
                                </div>
                                <div className={styles.statCard}>
                                    <span className={styles.statLabel}>Published</span>
                                    <span className={styles.statValue}>{publishedProducts}</span>
                                </div>
                                <div className={styles.statCard}>
                                    <span className={styles.statLabel}>Total Value</span>
                                    <span className={styles.statValue}>${totalRevenue.toFixed(0)}</span>
                                </div>
                                <div className={styles.statCard}>
                                    <span className={styles.statLabel}>Avg Rating</span>
                                    <span className={styles.statValue}>{avgRating}</span>
                                    <span className={styles.statChange}>
                                        <TrendingUp size={12} /> Based on catalog
                                    </span>
                                </div>
                            </div>

                            <div className={styles.tableContainer}>
                                <div className={styles.tableHeader}>
                                    <span className={styles.tableTitle}>All Products ({totalProducts})</span>
                                </div>
                                {products.length === 0 && !productsLoading ? (
                                    <div className={styles.emptyState}>
                                        <Box size={48} className={styles.emptyIcon} />
                                        <p className={styles.emptyTitle}>No products yet</p>
                                        <p className={styles.emptyDesc}>Click &quot;Add Product&quot; to create your first product.</p>
                                    </div>
                                ) : (
                                    <table className={styles.table}>
                                        <thead>
                                            <tr>
                                                <th>Product</th>
                                                <th>Category</th>
                                                <th>Price</th>
                                                <th>Rating</th>
                                                <th>Status</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {products.map(product => (
                                                <tr key={product.id}>
                                                    <td>
                                                        <div className={styles.tableProduct}>
                                                            <div className={styles.tableProductIcon} style={{ background: product.bg_color, color: product.icon_color, overflow: 'hidden' }}>
                                                                {product.image_url ? (
                                                                    <img src={product.image_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                                ) : (
                                                                    <Package size={18} />
                                                                )}
                                                            </div>
                                                            <div>
                                                                <div className={styles.tableProductName}>{product.title}</div>
                                                                <div className={styles.tableProductCategory}>{product.category}</div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>{product.category}</td>
                                                    <td style={{ fontWeight: 700 }}>
                                                        ${Number(product.price).toFixed(2)}
                                                        {product.old_price && (
                                                            <span style={{ textDecoration: 'line-through', color: '#94a3b8', marginLeft: '0.5rem', fontWeight: 400, fontSize: '0.8125rem' }}>
                                                                ${Number(product.old_price).toFixed(2)}
                                                            </span>
                                                        )}
                                                    </td>
                                                    <td>⭐ {Number(product.rating).toFixed(1)} <span style={{ color: '#94a3b8' }}>({product.reviews_count})</span></td>
                                                    <td>
                                                        <span className={`${styles.statusBadge} ${product.is_published ? styles.statusPublished : styles.statusDraft}`}>
                                                            {product.is_published ? 'Published' : 'Draft'}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <button className={styles.actionBtn} onClick={() => openEdit(product)}>
                                                            <Pencil size={14} /> Edit
                                                        </button>
                                                        <button className={`${styles.actionBtn} ${styles.deleteBtn}`} onClick={() => handleDelete(product.id)}>
                                                            <Trash2 size={14} />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                )}
                            </div>
                        </>
                    )}

                    {/* ===== Coupons Tab ===== */}
                    {activeTab === 'coupons' && (
                        <>
                            <div className={styles.adminHeader}>
                                <div>
                                    <h1 className={styles.adminTitle}>Coupon Codes</h1>
                                    <p className={styles.adminSubtitle}>Create and manage discount codes</p>
                                </div>
                                <button className={styles.addButton} onClick={() => setShowCouponModal(true)}>
                                    <Plus size={18} /> Create Coupon
                                </button>
                            </div>

                            <div className={styles.tableContainer}>
                                <div className={styles.tableHeader}>
                                    <span className={styles.tableTitle}>All Coupons ({coupons.length})</span>
                                </div>
                                {coupons.length === 0 ? (
                                    <div className={styles.emptyState}>
                                        <Tag size={48} className={styles.emptyIcon} />
                                        <p className={styles.emptyTitle}>No coupons yet</p>
                                        <p className={styles.emptyDesc}>Create your first discount code to attract customers.</p>
                                    </div>
                                ) : (
                                    <table className={styles.table}>
                                        <thead>
                                            <tr><th>Code</th><th>Discount</th><th>Uses</th><th>Limit</th><th>Status</th><th>Actions</th></tr>
                                        </thead>
                                        <tbody>
                                            {coupons.map(c => (
                                                <tr key={c.id}>
                                                    <td><span style={{ fontFamily: 'monospace', fontWeight: 700, letterSpacing: '0.05em' }}>{c.code}</span></td>
                                                    <td style={{ fontWeight: 700 }}>{c.discount_percent}%</td>
                                                    <td>{c.times_used}</td>
                                                    <td>{c.usage_limit || '∞'}</td>
                                                    <td>
                                                        <span className={`${styles.statusBadge} ${c.is_active ? styles.statusPublished : styles.statusDraft}`}>
                                                            {c.is_active ? 'Active' : 'Disabled'}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <button className={styles.actionBtn} onClick={async () => {
                                                            await supabase.from('coupons').update({ is_active: !c.is_active }).eq('id', c.id);
                                                            fetchCoupons();
                                                        }}>
                                                            {c.is_active ? 'Disable' : 'Enable'}
                                                        </button>
                                                        <button className={`${styles.actionBtn} ${styles.deleteBtn}`} onClick={async () => {
                                                            if (confirm('Delete this coupon?')) {
                                                                await supabase.from('coupons').delete().eq('id', c.id);
                                                                fetchCoupons();
                                                            }
                                                        }}>
                                                            <Trash2 size={14} />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                )}
                            </div>

                            {/* Coupon Create Modal */}
                            {showCouponModal && (
                                <div className={styles.modalOverlay} onClick={() => setShowCouponModal(false)}>
                                    <div className={styles.modal} onClick={e => e.stopPropagation()} style={{ maxWidth: '420px' }}>
                                        <div className={styles.modalHeader}>
                                            <h2 className={styles.modalTitle}>Create Coupon</h2>
                                            <button className={styles.modalClose} onClick={() => setShowCouponModal(false)}><X size={18} /></button>
                                        </div>
                                        <div className={styles.modalBody}>
                                            <div className={styles.formGroup}>
                                                <label className={styles.formLabel}>Coupon Code *</label>
                                                <input type="text" className={styles.formInput} value={couponForm.code}
                                                    onChange={e => setCouponForm({ ...couponForm, code: e.target.value.toUpperCase() })}
                                                    placeholder="e.g. SAVE20" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }} />
                                            </div>
                                            <div className={styles.formRow}>
                                                <div className={styles.formGroup}>
                                                    <label className={styles.formLabel}>Discount (%) *</label>
                                                    <input type="number" className={styles.formInput} value={couponForm.discount_percent}
                                                        onChange={e => setCouponForm({ ...couponForm, discount_percent: e.target.value })}
                                                        placeholder="20" min="1" max="100" />
                                                </div>
                                                <div className={styles.formGroup}>
                                                    <label className={styles.formLabel}>Usage Limit</label>
                                                    <input type="number" className={styles.formInput} value={couponForm.usage_limit}
                                                        onChange={e => setCouponForm({ ...couponForm, usage_limit: e.target.value })}
                                                        placeholder="Unlimited" min="1" />
                                                </div>
                                            </div>
                                        </div>
                                        <div className={styles.modalActions}>
                                            <button className={styles.cancelBtn} onClick={() => setShowCouponModal(false)}>Cancel</button>
                                            <button className={styles.saveBtn} disabled={!couponForm.code || !couponForm.discount_percent}
                                                onClick={async () => {
                                                    await supabase.from('coupons').insert([{
                                                        code: couponForm.code.toUpperCase().trim(),
                                                        discount_percent: parseInt(couponForm.discount_percent),
                                                        usage_limit: couponForm.usage_limit ? parseInt(couponForm.usage_limit) : null,
                                                        is_active: true, times_used: 0
                                                    }]);
                                                    setCouponForm({ code: '', discount_percent: '', usage_limit: '' });
                                                    setShowCouponModal(false);
                                                    fetchCoupons();
                                                    setSuccessMsg('Coupon created!');
                                                    setTimeout(() => setSuccessMsg(''), 3000);
                                                }}>
                                                Create Coupon
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </>
                    )}

                    {/* ===== FAQs Tab ===== */}
                    {activeTab === 'faqs' && (
                        <>
                            <div className={styles.adminHeader}>
                                <div>
                                    <h1 className={styles.adminTitle}>Product Questions</h1>
                                    <p className={styles.adminSubtitle}>
                                        {pendingFaqs.length > 0 ? `${pendingFaqs.length} pending question${pendingFaqs.length > 1 ? 's' : ''} to answer` : 'All questions answered!'}
                                    </p>
                                </div>
                            </div>

                            {/* Pending Questions */}
                            {pendingFaqs.length > 0 && (
                                <div className={styles.tableContainer} style={{ marginBottom: '2rem' }}>
                                    <div className={styles.tableHeader}>
                                        <span className={styles.tableTitle} style={{ color: '#ea580c' }}>⏳ Pending ({pendingFaqs.length})</span>
                                    </div>
                                    {pendingFaqs.map(faq => (
                                        <div key={faq.id} style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #f1f5f9' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                                <div>
                                                    <span style={{ fontWeight: 600, color: '#111' }}>{faq.asker_name}</span>
                                                    {faq.asker_telegram && <span style={{ marginLeft: '0.5rem', fontSize: '0.8125rem', color: '#3b82f6' }}>{faq.asker_telegram}</span>}
                                                </div>
                                                <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{new Date(faq.created_at).toLocaleDateString()}</span>
                                            </div>
                                            <p style={{ fontWeight: 500, color: '#334155', marginBottom: '0.75rem' }}>Q: {faq.question}</p>
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                <input type="text" className={styles.formInput} placeholder="Type your answer..."
                                                    value={faqAnswer[faq.id] || ''}
                                                    onChange={e => setFaqAnswer({ ...faqAnswer, [faq.id]: e.target.value })}
                                                    style={{ flex: 1 }} />
                                                <button className={styles.addButton} style={{ padding: '0.5rem 1rem' }}
                                                    disabled={!faqAnswer[faq.id]}
                                                    onClick={async () => {
                                                        await supabase.from('product_faqs').update({ answer: faqAnswer[faq.id], status: 'answered' }).eq('id', faq.id);
                                                        setFaqAnswer(prev => { const n = { ...prev }; delete n[faq.id]; return n; });
                                                        fetchFaqs();
                                                        setSuccessMsg('Answer published!');
                                                        setTimeout(() => setSuccessMsg(''), 3000);
                                                    }}>
                                                    <Check size={16} /> Answer
                                                </button>
                                                <button className={`${styles.actionBtn} ${styles.deleteBtn}`}
                                                    onClick={async () => {
                                                        await supabase.from('product_faqs').delete().eq('id', faq.id);
                                                        fetchFaqs();
                                                    }}>
                                                    <Trash2 size={14} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Answered Questions */}
                            <div className={styles.tableContainer}>
                                <div className={styles.tableHeader}>
                                    <span className={styles.tableTitle}>✅ Answered ({answeredFaqs.length})</span>
                                </div>
                                {answeredFaqs.length === 0 ? (
                                    <div className={styles.emptyState}>
                                        <HelpCircle size={48} className={styles.emptyIcon} />
                                        <p className={styles.emptyTitle}>No answered questions</p>
                                        <p className={styles.emptyDesc}>Questions will appear here once customers ask them on product pages.</p>
                                    </div>
                                ) : (
                                    answeredFaqs.map(faq => (
                                        <div key={faq.id} style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #f1f5f9' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <span style={{ fontWeight: 600, fontSize: '0.875rem', color: '#111' }}>Q: {faq.question}</span>
                                                <button className={`${styles.actionBtn} ${styles.deleteBtn}`} onClick={async () => {
                                                    await supabase.from('product_faqs').delete().eq('id', faq.id);
                                                    fetchFaqs();
                                                }}><Trash2 size={12} /></button>
                                            </div>
                                            <p style={{ fontSize: '0.8125rem', color: '#059669', marginTop: '0.25rem' }}>A: {faq.answer}</p>
                                            <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Asked by {faq.asker_name}</span>
                                        </div>
                                    ))
                                )}
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Create/Edit Modal */}
            {showModal && (
                <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
                    <div className={styles.modal} onClick={e => e.stopPropagation()}>
                        <div className={styles.modalHeader}>
                            <h2 className={styles.modalTitle}>
                                {editingProduct ? 'Edit Product' : 'New Product'}
                            </h2>
                            <button className={styles.modalClose} onClick={() => setShowModal(false)}>
                                <X size={18} />
                            </button>
                        </div>

                        <div className={styles.modalBody}>
                            <div className={styles.formGroup}>
                                <label className={styles.formLabel}>Product Title *</label>
                                <input
                                    type="text"
                                    className={styles.formInput}
                                    value={form.title}
                                    onChange={e => setForm({ ...form, title: e.target.value })}
                                    placeholder="e.g. SaaS Dashboard UI Kit"
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.formLabel}>Description</label>
                                <textarea
                                    className={styles.formTextarea}
                                    value={form.description}
                                    onChange={e => setForm({ ...form, description: e.target.value })}
                                    placeholder="Describe your product..."
                                />
                            </div>

                            <div className={styles.formRow}>
                                <div className={styles.formGroup}>
                                    <label className={styles.formLabel}>Category *</label>
                                    <select
                                        className={styles.formSelect}
                                        value={form.category}
                                        onChange={e => setForm({ ...form, category: e.target.value })}
                                    >
                                        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div className={styles.formGroup}>
                                    <label className={styles.formLabel}>Icon</label>
                                    <select
                                        className={styles.formSelect}
                                        value={form.icon_name}
                                        onChange={e => setForm({ ...form, icon_name: e.target.value })}
                                    >
                                        {ICON_OPTIONS.map(ic => <option key={ic} value={ic}>{ic}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div className={styles.formRow}>
                                <div className={styles.formGroup}>
                                    <label className={styles.formLabel}>Price ($) *</label>
                                    <input
                                        type="number"
                                        className={styles.formInput}
                                        value={form.price}
                                        onChange={e => setForm({ ...form, price: e.target.value })}
                                        placeholder="49.00"
                                        step="0.01"
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label className={styles.formLabel}>Old Price ($)</label>
                                    <input
                                        type="number"
                                        className={styles.formInput}
                                        value={form.old_price}
                                        onChange={e => setForm({ ...form, old_price: e.target.value })}
                                        placeholder="79.00"
                                        step="0.01"
                                    />
                                </div>
                            </div>

                            <div className={styles.formRow}>
                                <div className={styles.formGroup}>
                                    <label className={styles.formLabel}>Rating</label>
                                    <input
                                        type="number"
                                        className={styles.formInput}
                                        value={form.rating}
                                        onChange={e => setForm({ ...form, rating: e.target.value })}
                                        min="0" max="5" step="0.1"
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label className={styles.formLabel}>Reviews Count</label>
                                    <input
                                        type="number"
                                        className={styles.formInput}
                                        value={form.reviews_count}
                                        onChange={e => setForm({ ...form, reviews_count: e.target.value })}
                                        min="0"
                                    />
                                </div>
                            </div>

                            <div className={styles.formRow}>
                                <div className={styles.formGroup}>
                                    <label className={styles.formLabel}>Card Background</label>
                                    <select
                                        className={styles.formSelect}
                                        value={form.bg_color}
                                        onChange={e => setForm({ ...form, bg_color: e.target.value })}
                                    >
                                        {BG_COLORS.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div className={styles.formGroup}>
                                    <label className={styles.formLabel}>Icon Color</label>
                                    <select
                                        className={styles.formSelect}
                                        value={form.icon_color}
                                        onChange={e => setForm({ ...form, icon_color: e.target.value })}
                                    >
                                        {ICON_COLORS.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.formLabel}>Download URL</label>
                                <input
                                    type="url"
                                    className={styles.formInput}
                                    value={form.download_url}
                                    onChange={e => setForm({ ...form, download_url: e.target.value })}
                                    placeholder="https://example.com/download"
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.formLabel}>Product Image</label>
                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                    {imagePreview && (
                                        <div style={{ width: '100px', height: '100px', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(0,0,0,0.08)', flexShrink: 0 }}>
                                            <img src={imagePreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        </div>
                                    )}
                                    <div style={{ flex: 1 }}>
                                        <label style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '1.5rem', border: '2px dashed #e5e7eb', borderRadius: '12px', cursor: 'pointer', transition: 'all 0.2s', background: '#fafafa' }}>
                                            <ImagePlus size={24} color="#94a3b8" />
                                            <span style={{ fontSize: '0.8125rem', color: '#64748b', marginTop: '0.5rem', fontWeight: 500 }}>
                                                {imageFile ? imageFile.name : 'Click to upload image'}
                                            </span>
                                            <span style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.25rem' }}>PNG, JPG, WebP up to 5MB</span>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={handleImageSelect}
                                                style={{ display: 'none' }}
                                            />
                                        </label>
                                    </div>
                                </div>
                                {form.image_url && !imageFile && (
                                    <div style={{ marginTop: '0.5rem' }}>
                                        <button type="button" onClick={() => { setForm({ ...form, image_url: '' }); setImagePreview(null); }} style={{ fontSize: '0.75rem', color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Inter, sans-serif', padding: 0 }}>
                                            Remove current image
                                        </button>
                                    </div>
                                )}
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.formLabel}>Preview URL</label>
                                <input
                                    type="url"
                                    className={styles.formInput}
                                    value={form.preview_url}
                                    onChange={e => setForm({ ...form, preview_url: e.target.value })}
                                    placeholder="https://example.com/preview"
                                />
                            </div>

                            <div className={styles.checkboxRow}>
                                <label className={styles.checkboxLabel}>
                                    <input
                                        type="checkbox"
                                        checked={form.is_published}
                                        onChange={e => setForm({ ...form, is_published: e.target.checked })}
                                    />
                                    Published
                                </label>
                                <label className={styles.checkboxLabel}>
                                    <input
                                        type="checkbox"
                                        checked={form.is_popular}
                                        onChange={e => setForm({ ...form, is_popular: e.target.checked })}
                                    />
                                    Popular / Best Seller
                                </label>
                            </div>
                        </div>

                        <div className={styles.modalActions}>
                            <button className={styles.cancelBtn} onClick={() => setShowModal(false)}>
                                Cancel
                            </button>
                            <button
                                className={styles.saveBtn}
                                onClick={handleSave}
                                disabled={saving || uploading || !form.title || !form.price}
                            >
                                {saving || uploading ? (uploading ? 'Uploading image...' : 'Saving...') : editingProduct ? 'Update Product' : 'Create Product'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
