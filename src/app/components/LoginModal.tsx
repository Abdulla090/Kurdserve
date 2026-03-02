'use client';

import React, { useState } from 'react';
import styles from './login.module.css';
import { useAuth } from '@/lib/AuthContext';
import { Send, X, CheckCircle2, ShoppingCart, Heart, MessageCircle, LogOut, User } from 'lucide-react';

// Telegram SVG icon
function TelegramIcon({ size = 24 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
        </svg>
    );
}

export default function LoginModal() {
    const { showLoginModal, setShowLoginModal, login, isLoggedIn, customer, logout } = useAuth();
    const [form, setForm] = useState({ first_name: '', telegram_username: '' });
    const [loading, setLoading] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.first_name || !form.telegram_username) return;
        setLoading(true);
        const username = form.telegram_username.startsWith('@')
            ? form.telegram_username
            : '@' + form.telegram_username;
        await login({
            telegram_username: username,
            first_name: form.first_name,
        });
        setForm({ first_name: '', telegram_username: '' });
        setLoading(false);
    };

    // Profile Pill (when logged in)
    if (isLoggedIn && customer) {
        return (
            <div style={{ position: 'relative' }}>
                <button
                    className={styles.profilePill}
                    onClick={() => setShowDropdown(!showDropdown)}
                >
                    <div className={styles.profileAvatar}>
                        {customer.first_name.charAt(0).toUpperCase()}
                    </div>
                    {customer.first_name}
                </button>

                {showDropdown && (
                    <>
                        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 40 }}
                            onClick={() => setShowDropdown(false)} />
                        <div className={styles.profileDropdown}>
                            <div style={{ padding: '0.75rem', borderBottom: '1px solid #f1f5f9', marginBottom: '0.25rem' }}>
                                <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#111' }}>{customer.first_name}</div>
                                <div style={{ fontSize: '0.75rem', color: '#0088cc' }}>{customer.telegram_username}</div>
                            </div>
                            <button className={styles.profileDropdownItem} onClick={() => { setShowDropdown(false); window.location.href = '/wishlist'; }}>
                                <Heart size={16} /> My Wishlist
                            </button>
                            <button className={`${styles.profileDropdownItem} ${styles.profileDropdownDanger}`} onClick={() => { logout(); setShowDropdown(false); }}>
                                <LogOut size={16} /> Sign Out
                            </button>
                        </div>
                    </>
                )}
            </div>
        );
    }

    // Login button (when not logged in)
    if (!showLoginModal) {
        return (
            <button
                className={styles.profilePill}
                onClick={() => setShowLoginModal(true)}
                style={{ background: 'linear-gradient(135deg, #0088cc, #229ED9)', color: 'white', border: 'none' }}
            >
                <TelegramIcon size={18} />
                Login
            </button>
        );
    }

    // Login Modal
    return (
        <div className={styles.loginOverlay} onClick={() => setShowLoginModal(false)}>
            <div className={styles.loginModal} onClick={e => e.stopPropagation()} style={{ position: 'relative' }}>
                <button className={styles.loginClose} onClick={() => setShowLoginModal(false)}>
                    <X size={18} />
                </button>

                <div className={styles.loginHeader}>
                    <div className={styles.loginIcon}>
                        <TelegramIcon size={32} />
                    </div>
                    <h2 className={styles.loginTitle}>Login with Telegram</h2>
                    <p className={styles.loginSubtitle}>
                        Connect your Telegram to save your wishlist, speed up checkout, and get order updates
                    </p>
                </div>

                <form onSubmit={handleLogin} className={styles.loginBody}>
                    <div className={styles.loginField}>
                        <label className={styles.loginLabel}>Your Name</label>
                        <input
                            type="text"
                            className={styles.loginInput}
                            value={form.first_name}
                            onChange={e => setForm({ ...form, first_name: e.target.value })}
                            placeholder="e.g. Ahmad"
                            required
                        />
                    </div>

                    <div className={styles.loginField}>
                        <label className={styles.loginLabel}>
                            <TelegramIcon size={14} /> Telegram Username
                        </label>
                        <input
                            type="text"
                            className={styles.loginInput}
                            value={form.telegram_username}
                            onChange={e => setForm({ ...form, telegram_username: e.target.value })}
                            placeholder="@your_username"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className={styles.loginBtn}
                        disabled={loading || !form.first_name || !form.telegram_username}
                    >
                        <Send size={18} />
                        {loading ? 'Connecting...' : 'Continue with Telegram'}
                    </button>
                </form>

                <div className={styles.loginPerks}>
                    <div className={styles.loginDivider}>Why connect?</div>
                    <div className={styles.loginPerk}>
                        <CheckCircle2 size={16} className={styles.loginPerkIcon} />
                        Fast checkout — your info is pre-filled
                    </div>
                    <div className={styles.loginPerk}>
                        <Heart size={16} className={styles.loginPerkIcon} />
                        Save your wishlist across sessions
                    </div>
                    <div className={styles.loginPerk}>
                        <MessageCircle size={16} className={styles.loginPerkIcon} />
                        Get order updates directly on Telegram
                    </div>
                </div>
            </div>
        </div>
    );
}
