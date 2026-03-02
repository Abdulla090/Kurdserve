'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase, type Customer } from '@/lib/supabase';

type AuthContextType = {
    customer: Customer | null;
    isLoggedIn: boolean;
    login: (data: { telegram_id?: string; telegram_username: string; first_name: string; last_name?: string; photo_url?: string }) => Promise<void>;
    logout: () => void;
    showLoginModal: boolean;
    setShowLoginModal: (show: boolean) => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [customer, setCustomer] = useState<Customer | null>(null);
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [loaded, setLoaded] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        try {
            const saved = localStorage.getItem('kurdserve_customer');
            if (saved) {
                const parsed = JSON.parse(saved);
                setCustomer(parsed);
            }
        } catch { }
        setLoaded(true);
    }, []);

    // Save to localStorage on change
    useEffect(() => {
        if (loaded) {
            if (customer) {
                localStorage.setItem('kurdserve_customer', JSON.stringify(customer));
            } else {
                localStorage.removeItem('kurdserve_customer');
            }
        }
    }, [customer, loaded]);

    const login = useCallback(async (data: {
        telegram_id?: string;
        telegram_username: string;
        first_name: string;
        last_name?: string;
        photo_url?: string;
    }) => {
        // Try to find existing customer by telegram_username
        const { data: existing } = await supabase
            .from('customers')
            .select('*')
            .eq('telegram_username', data.telegram_username)
            .single();

        if (existing) {
            // Update last_login
            await supabase
                .from('customers')
                .update({ last_login: new Date().toISOString() })
                .eq('id', existing.id);

            setCustomer({ ...existing, last_login: new Date().toISOString() });
        } else {
            // Create new customer
            const { data: newCustomer, error } = await supabase
                .from('customers')
                .insert([{
                    telegram_id: data.telegram_id || null,
                    telegram_username: data.telegram_username,
                    first_name: data.first_name,
                    last_name: data.last_name || null,
                    photo_url: data.photo_url || null,
                }])
                .select()
                .single();

            if (!error && newCustomer) {
                setCustomer(newCustomer);
            }
        }

        setShowLoginModal(false);
    }, []);

    const logout = useCallback(() => {
        setCustomer(null);
        localStorage.removeItem('kurdserve_customer');
    }, []);

    return (
        <AuthContext.Provider value={{
            customer, isLoggedIn: !!customer,
            login, logout, showLoginModal, setShowLoginModal
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
    return ctx;
}
