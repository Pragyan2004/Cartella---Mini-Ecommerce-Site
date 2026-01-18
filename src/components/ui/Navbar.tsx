'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import Button from '@/components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const { user, signOut } = useAuth();
    const { getCartCount } = useCart();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);
    const cartCount = getCartCount();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gray-950 sm:glass border-b border-gray-200/50 dark:border-gray-800/50 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="bg-gradient-premium p-1.5 rounded-xl group-hover:scale-110 transition-transform shadow-lg shadow-gray-500/20">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                </svg>
                            </div>
                            <span className="text-xl font-black tracking-tighter">
                                <span className="text-gradient-purple">Cart</span>
                                <span className="text-gray-950 dark:text-white">ella</span>
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-6 xl:gap-8">
                        <Link href="/" className="text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors whitespace-nowrap">
                            Home
                        </Link>
                        <Link href="/shop" className="text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors whitespace-nowrap">
                            Shop
                        </Link>

                        {/* Categories Dropdown */}
                        <div className="relative group/cat">
                            <button className="flex items-center gap-1 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors whitespace-nowrap group">
                                Categories
                                <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {/* Dropdown Menu */}
                            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover/cat:opacity-100 group-hover/cat:visible group-hover/cat:translate-y-0 translate-y-2 transition-all duration-300 z-50">
                                <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-800 p-6 w-150 grid grid-cols-2 gap-6">
                                    {[
                                        { name: 'Electronics', slug: 'electronics', icon: '💻', desc: 'Next-gen gadgets & tech' },
                                        { name: 'Fashion', slug: 'fashion', icon: '👔', desc: 'Summer styles & essentials' },
                                        { name: 'Home & Living', slug: 'home-living', icon: '🏠', desc: 'Artisan decor & furniture' },
                                        { name: 'Beauty', slug: 'beauty', icon: '💄', desc: 'Premium skincare & cosmetics' },
                                    ].map((cat) => (
                                        <Link
                                            key={cat.slug}
                                            href={`/categories/${cat.slug}`}
                                            className="group/item flex items-start gap-4 p-4 rounded-2xl hover:bg-purple-50 dark:hover:bg-purple-900/10 transition-colors border border-transparent hover:border-purple-100 dark:hover:border-purple-800/50"
                                        >
                                            <div className="w-12 h-12 rounded-xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-2xl group-hover/item:scale-110 group-hover/item:bg-white dark:group-hover/item:bg-gray-700 transition-all shadow-sm">
                                                {cat.icon}
                                            </div>
                                            <div>
                                                <h4 className="font-black text-gray-900 dark:text-white text-sm group-hover/item:text-purple-600 transition-colors">{cat.name}</h4>
                                                <p className="text-[11px] text-gray-500 font-medium leading-tight mt-1">{cat.desc}</p>
                                            </div>
                                        </Link>
                                    ))}
                                    <Link
                                        href="/categories"
                                        className="col-span-2 mt-2 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 text-center text-xs font-black uppercase tracking-widest text-gray-700 dark:text-gray-300 hover:bg-purple-600 hover:text-white transition-all"
                                    >
                                        Explore All Collections
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <Link href="/new-arrivals" className="text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors whitespace-nowrap">
                            New Arrivals
                        </Link>
                        <Link href="/deals" className="text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors relative whitespace-nowrap">
                            Deals
                            <span className="absolute -top-2 -right-3 bg-linear-to-r from-pink-500 to-amber-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full animate-pulse">
                                HOT
                            </span>
                        </Link>
                    </div>

                    {/* Right Side Actions */}
                    <div className="flex items-center gap-3">
                        {/* Cart Icon */}
                        <Link href="/cart" className="relative p-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                            <svg className="w-6 h-6 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-linear-to-r from-primary to-accent text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {user ? (
                            <div className="hidden sm:flex items-center gap-3">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-gradient-premium flex items-center justify-center text-white font-bold text-sm">
                                        {user.displayName?.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase()}
                                    </div>
                                    <span className="hidden lg:inline text-sm font-medium text-gray-700 dark:text-gray-300 max-w-25 truncate">
                                        {user.displayName || 'User'}
                                    </span>
                                </div>
                                <Button
                                    onClick={() => signOut()}
                                    variant="outline"
                                    size="sm"
                                    className="border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
                                >
                                    Sign Out
                                </Button>
                            </div>
                        ) : (
                            <div className="hidden sm:flex items-center gap-2">
                                <Link href="/auth/login">
                                    <Button variant="ghost" size="sm" className="hover:bg-purple-50 dark:hover:bg-purple-900/20">
                                        Log in
                                    </Button>
                                </Link>
                                <Link href="/auth/signup">
                                    <Button
                                        variant="primary"
                                        size="sm"
                                        className="bg-gradient-premium hover:opacity-90 shadow-xl shadow-gray-500/20"
                                    >
                                        Sign up
                                    </Button>
                                </Link>
                            </div>
                        )}

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="lg:hidden p-2 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-lg transition-colors"
                        >
                            <svg className="w-6 h-6 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {mobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Overlay & Drawer */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <>
                            {/* Backdrop */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setMobileMenuOpen(false)}
                                className="fixed inset-0 bg-black/40 backdrop-blur-md z-60 lg:hidden"
                            />

                            {/* Drawer */}
                            <motion.div
                                initial={{ x: '100%' }}
                                animate={{ x: 0 }}
                                exit={{ x: '100%' }}
                                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                                className="fixed top-0 right-0 bottom-0 w-75 bg-[#fdfbf7] dark:bg-gray-950 z-70 lg:hidden shadow-2xl flex flex-col pt-20 pb-8 border-l border-gray-100 dark:border-gray-800"
                            >
                                <div className="flex flex-col gap-1 px-6">
                                    {user && (
                                        <div className="mb-8 p-4 rounded-2xl bg-linear-to-br from-purple-50 to-amber-50 dark:from-purple-900/10 dark:to-amber-900/10 border border-purple-100/50 dark:border-purple-800/50">
                                            <div className="flex items-center gap-3 mb-2">
                                                <div className="w-10 h-10 rounded-full bg-gradient-premium flex items-center justify-center text-white font-bold">
                                                    {user.displayName?.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase()}
                                                </div>
                                                <div className="grow min-w-0">
                                                    <p className="text-sm font-black text-gray-900 dark:text-white truncate">
                                                        {user.displayName || 'Welcome back!'}
                                                    </p>
                                                    <p className="text-[10px] font-bold text-gray-400 truncate">
                                                        {user.email}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    <Link
                                        href="/"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="px-4 py-3 text-sm font-bold text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-xl transition-all flex items-center justify-between group"
                                    >
                                        <span>Home</span>
                                        <div className="w-1.5 h-1.5 rounded-full bg-transparent group-hover:bg-purple-600 transition-all" />
                                    </Link>
                                    <Link
                                        href="/shop"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="px-4 py-3 text-sm font-bold text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-xl transition-all flex items-center justify-between group"
                                    >
                                        <span>Shop</span>
                                        <div className="w-1.5 h-1.5 rounded-full bg-transparent group-hover:bg-purple-600 transition-all" />
                                    </Link>

                                    {/* Mobile Categories Accordion */}
                                    <div className="flex flex-col">
                                        <button
                                            onClick={() => setMobileCategoriesOpen(!mobileCategoriesOpen)}
                                            className="px-4 py-3 text-sm font-bold text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-xl transition-all flex items-center justify-between group"
                                        >
                                            <span>Categories</span>
                                            <svg className={`w-4 h-4 transition-transform ${mobileCategoriesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </button>
                                        <AnimatePresence>
                                            {mobileCategoriesOpen && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: 'auto', opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    className="overflow-hidden bg-white dark:bg-gray-900/90 rounded-2xl mx-2 my-1 border border-gray-200/50 dark:border-gray-800/50"
                                                >
                                                    {[
                                                        { name: 'Electronics 💻', slug: 'electronics' },
                                                        { name: 'Fashion 👔', slug: 'fashion' },
                                                        { name: 'Home & Living 🏠', slug: 'home-living' },
                                                        { name: 'Beauty 💄', slug: 'beauty' },
                                                    ].map((cat) => (
                                                        <Link
                                                            key={cat.slug}
                                                            href={`/categories/${cat.slug}`}
                                                            onClick={() => setMobileMenuOpen(false)}
                                                            className="px-6 py-3 text-xs font-bold text-gray-600 dark:text-gray-400 hover:text-purple-600 transition-colors block"
                                                        >
                                                            {cat.name}
                                                        </Link>
                                                    ))}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>

                                    <Link
                                        href="/new-arrivals"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="px-4 py-3 text-sm font-bold text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-xl transition-all flex items-center justify-between group"
                                    >
                                        <div className="flex items-center gap-2">
                                            <span>New Arrivals</span>
                                            <span className="text-[10px] bg-purple-100 dark:bg-purple-900 text-purple-600 px-1.5 py-0.5 rounded-md font-black">NEW</span>
                                        </div>
                                        <div className="w-1.5 h-1.5 rounded-full bg-transparent group-hover:bg-purple-600 transition-all" />
                                    </Link>
                                    <Link
                                        href="/deals"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="px-4 py-3 text-sm font-bold text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-xl transition-all flex items-center justify-between group"
                                    >
                                        <div className="flex items-center gap-2">
                                            <span>Deals</span>
                                            <span className="text-[10px] bg-amber-100 dark:bg-amber-900 text-amber-600 px-1.5 py-0.5 rounded-md font-black">HOT</span>
                                        </div>
                                        <div className="w-1.5 h-1.5 rounded-full bg-transparent group-hover:bg-purple-600 transition-all" />
                                    </Link>
                                </div>

                                <div className="mt-auto px-6 space-y-3">
                                    {user ? (
                                        <Button
                                            onClick={() => {
                                                signOut();
                                                setMobileMenuOpen(false);
                                            }}
                                            variant="outline"
                                            fullWidth
                                            className="rounded-2xl border-gray-200 dark:border-gray-800 py-4 font-black"
                                        >
                                            Sign Out
                                        </Button>
                                    ) : (
                                        <>
                                            <Link href="/auth/login" className="block" onClick={() => setMobileMenuOpen(false)}>
                                                <Button variant="outline" fullWidth className="rounded-2xl border-gray-200 dark:border-gray-800 py-4 font-black">
                                                    Log in
                                                </Button>
                                            </Link>
                                            <Link href="/auth/signup" className="block" onClick={() => setMobileMenuOpen(false)}>
                                                <Button variant="primary" fullWidth className="rounded-2xl bg-gradient-premium py-4 font-black shadow-xl shadow-purple-500/20">
                                                    Get Started
                                                </Button>
                                            </Link>
                                        </>
                                    )}
                                </div>
                            </motion.div>
                        </>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    );
};

export default Navbar;
