'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { Product } from '@/lib/supabase';

export type CartItem = {
    product: Product;
    quantity: number;
};

type CartContextType = {
    items: CartItem[];
    addToCart: (product: Product) => void;
    removeFromCart: (productId: string) => void;
    clearCart: () => void;
    getTotal: (discountPercent?: number) => number;
    itemCount: number;
    isInCart: (productId: string) => boolean;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [loaded, setLoaded] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        try {
            const saved = localStorage.getItem('kurdserve_cart');
            if (saved) setItems(JSON.parse(saved));
        } catch { }
        setLoaded(true);
    }, []);

    // Save to localStorage on change
    useEffect(() => {
        if (loaded) {
            localStorage.setItem('kurdserve_cart', JSON.stringify(items));
        }
    }, [items, loaded]);

    const addToCart = useCallback((product: Product) => {
        setItems(prev => {
            const exists = prev.find(i => i.product.id === product.id);
            if (exists) return prev; // Digital products: only 1 per item
            return [...prev, { product, quantity: 1 }];
        });
    }, []);

    const removeFromCart = useCallback((productId: string) => {
        setItems(prev => prev.filter(i => i.product.id !== productId));
    }, []);

    const clearCart = useCallback(() => setItems([]), []);

    const getTotal = useCallback((discountPercent = 0) => {
        const subtotal = items.reduce((sum, i) => sum + Number(i.product.price), 0);
        return subtotal * (1 - discountPercent / 100);
    }, [items]);

    const itemCount = items.length;

    const isInCart = useCallback((productId: string) => {
        return items.some(i => i.product.id === productId);
    }, [items]);

    return (
        <CartContext.Provider value={{ items, addToCart, removeFromCart, clearCart, getTotal, itemCount, isInCart }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart must be used inside CartProvider');
    return ctx;
}
