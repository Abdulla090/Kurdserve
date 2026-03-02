-- ============================================
-- KurdServe: Insert 15 New Premium Products
-- Run this in your Supabase SQL Editor
-- ============================================

INSERT INTO public.products (
    title, 
    description, 
    price, 
    old_price, 
    category, 
    rating, 
    reviews_count, 
    bg_color, 
    icon_color, 
    icon_name, 
    is_popular, 
    is_published, 
    image_url
) VALUES 
-- Product 1
(
    'Dashboard Pro UI Kit', 
    'A beautifully crafted admin dashboard template with 50+ pre-built pages, dark mode, and customizable components for Next.js.', 
    49.00, 79.00, 'UI Kits', 4.9, 234, '#eef2ff', '#4f46e5', 'LayoutGrid', true, true, 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80'
),
-- Product 2
(
    'SaaS Starter Boilerplate', 
    'The ultimate starting point for your next SaaS. Includes authentication, billing, dashboard, and database integrations out of the box.', 
    149.00, 249.00, 'SaaS Scripts', 4.8, 156, '#fcf5ff', '#9333ea', 'Code', true, true, 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80'
),
-- Product 3
(
    'E-commerce Mobile App', 
    'A cross-platform React Native e-commerce template ready to be deployed to iOS and Android. Includes shopping cart, wishlist, and user profiles.', 
    89.00, 129.00, 'App Templates', 4.7, 98, '#fff7ed', '#ea580c', 'MonitorSmartphone', false, true, 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=800&q=80'
),
-- Product 4
(
    'Minimalist Portfolio Theme', 
    'Stand out from the crowd with this sleek, minimalist portfolio template designed for creatives, photographers, and developers.', 
    29.00, 49.00, 'Web Themes', 4.9, 312, '#fcedea', '#e11d48', 'Briefcase', true, true, 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=800&q=80'
),
-- Product 5
(
    'CyberSecurity Scanner Script', 
    'A powerful Python script for website vulnerability scanning. Checks for common exploits, open ports, and outdated libraries.', 
    69.00, 99.00, 'Backend Scripts', 4.6, 45, '#ecfdf5', '#059669', 'Shield', false, true, 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80'
),
-- Product 6
(
    'Kurdish Font Bundle', 
    'A premium collection of 20 professionally designed Kurdish fonts suitable for branding, UI design, and printed materials.', 
    19.00, 39.00, 'Design Assets', 5.0, 420, '#eff6ff', '#2563eb', 'FileText', true, true, 'https://images.unsplash.com/photo-1516048015509-7aece18db985?auto=format&fit=crop&w=800&q=80'
),
-- Product 7
(
    'Crypto Exchange Frontend', 
    'A high-performance trading interface inspired by top exchanges. Features real-time charting, order books, and trade history.', 
    129.00, 199.00, 'UI Kits', 4.8, 67, '#fdf4ff', '#c026d3', 'Box', false, true, 'https://images.unsplash.com/photo-1605792657660-596af9009e82?auto=format&fit=crop&w=800&q=80'
),
-- Product 8
(
    'AI Content Generator App', 
    'A complete Next.js application that uses OpenAI to generate blog posts, social media captions, and ad copies.', 
    199.00, 299.00, 'SaaS Scripts', 4.9, 210, '#f0fdf4', '#16a34a', 'Zap', true, true, 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80'
),
-- Product 9
(
    'Logistics Management System', 
    'A comprehensive web application for tracking shipments, managing fleets, and calculating delivery routes.', 
    249.00, 399.00, 'SaaS Scripts', 4.5, 34, '#eff6ff', '#1d4ed8', 'Globe', false, true, 'https://images.unsplash.com/photo-1586528116311-ad8ed7c663e0?auto=format&fit=crop&w=800&q=80'
),
-- Product 10
(
    'Premium Vector Icons Pack', 
    '5000+ pixel-perfect vector icons across 50 categories. Designed on a 24px grid for maximum crispness.', 
    39.00, 69.00, 'Design Assets', 4.9, 580, '#fff1f2', '#be123c', 'Palette', true, true, 'https://images.unsplash.com/photo-1616423640778-28d1b53229bd?auto=format&fit=crop&w=800&q=80'
),
-- Product 11
(
    'Real Estate App Template', 
    'A fully functional real estate property listing app template built with Flutter. Includes map search and virtual tours.', 
    79.00, 149.00, 'App Templates', 4.7, 112, '#fffbeb', '#d97706', 'MonitorSmartphone', false, true, 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'
),
-- Product 12
(
    'Job Board Platform Script', 
    'Launch your own niche job board in minutes. Features company profiles, resume uploads, and automated job alerts.', 
    119.00, 179.00, 'SaaS Scripts', 4.6, 89, '#f5f3ff', '#7c3aed', 'Briefcase', false, true, 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80'
),
-- Product 13
(
    'Social Media Analytics UI', 
    'A stunning analytics dashboard UI kit focused on social media metrics. Beautiful charts, graphs, and metric cards.', 
    59.00, 89.00, 'UI Kits', 4.8, 145, '#fef2f2', '#dc2626', 'LayoutGrid', false, true, 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80'
),
-- Product 14
(
    'Node.js Auth API Boilerplate', 
    'A rock-solid authentication API written in Node.js and Express. Includes JWT, password reset, email verification, and 2FA.', 
    49.00, 79.00, 'Backend Scripts', 4.9, 267, '#f0fdfa', '#0d9488', 'Code', true, true, 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80'
),
-- Product 15
(
    'VPN Routing Script', 
    'Advanced backend routing script for establishing and managing secure VPN tunnels. Designed for high availability.', 
    299.00, 499.00, 'Backend Scripts', 4.4, 21, '#f8fafc', '#475569', 'Shield', false, true, 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80'
);
