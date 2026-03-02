'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

type WishlistContextType = {
    wishlist: string[]; // product IDs
    toggleWishlist: (productId: string) => void;
    isWishlisted: (productId: string) => boolean;
    wishlistCount: number;
};

const WishlistContext = createContext<WishlistContextType | null>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
    const [wishlist, setWishlist] = useState<string[]>([]);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        try {
            const saved = localStorage.getItem('kurdserve_wishlist');
            if (saved) setWishlist(JSON.parse(saved));
        } catch { }
        setLoaded(true);
    }, []);

    useEffect(() => {
        if (loaded) {
            localStorage.setItem('kurdserve_wishlist', JSON.stringify(wishlist));
        }
    }, [wishlist, loaded]);

    const toggleWishlist = useCallback((productId: string) => {
        setWishlist(prev =>
            prev.includes(productId)
                ? prev.filter(id => id !== productId)
                : [...prev, productId]
        );
    }, []);

    const isWishlisted = useCallback((productId: string) => {
        return wishlist.includes(productId);
    }, [wishlist]);

    return (
        <WishlistContext.Provider value={{ wishlist, toggleWishlist, isWishlisted, wishlistCount: wishlist.length }}>
            {children}
        </WishlistContext.Provider>
    );
}

export function useWishlist() {
    const ctx = useContext(WishlistContext);
    if (!ctx) throw new Error('useWishlist must be used inside WishlistProvider');
    return ctx;
}
