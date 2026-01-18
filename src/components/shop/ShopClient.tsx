'use client';

import React, { useState, useEffect, useRef } from 'react';
import Navbar from '@/components/ui/Navbar';
import ProductGrid from '@/components/ecommerce/ProductGrid';
import PaginatedProductDiscovery from '@/components/ecommerce/PaginatedProductDiscovery';
import { Product, Category } from '@/types/ecommerce';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, Filter, LayoutGrid, List, SlidersHorizontal } from 'lucide-react';

interface ShopClientProps {
    products: Product[];
    categories: Category[];
}

const sortOptions = [
    { label: 'Recommended', value: 'recommended' },
    { label: 'Price: Low to High', value: 'price-asc' },
    { label: 'Price: High to Low', value: 'price-desc' },
    { label: 'Newest First', value: 'newest' },
    { label: 'Best Rated', value: 'rating' },
];



export default function ShopClient({ products, categories }: ShopClientProps) {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedSort, setSelectedSort] = useState('recommended');
    const [priceRange, setPriceRange] = useState([0, 200000]);
    const [showFilters, setShowFilters] = useState(false);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    // Filter and sort products
    let filteredProducts = [...products];

    // Filter by category
    if (selectedCategory !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === selectedCategory);
    }

    // Filter by price range
    filteredProducts = filteredProducts.filter(
        p => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Sort products
    switch (selectedSort) {
        case 'price-asc':
            filteredProducts.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
            break;
        case 'price-desc':
            filteredProducts.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            filteredProducts.sort((a, b) => parseInt(b.id) - parseInt(a.id));
            break;
    }



    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen bg-gradient-to-br from-purple-50/50 via-white to-amber-50/30 dark:from-gray-950 dark:via-purple-950/10 dark:to-gray-950 font-sans"
        >
            <Navbar />

            <main className="pt-24 pb-24 md:pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Hero Section */}
                <section className="mb-12">
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="bg-gradient-to-r from-purple-600 via-violet-600 to-purple-700 rounded-3xl shadow-2xl p-8 md:p-12 text-white relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48"></div>

                        <div className="relative z-10">
                            <motion.div
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-sm font-bold mb-4"
                            >
                                <span>🛍️</span>
                                PREMIUM COLLECTION
                            </motion.div>

                            <motion.h1
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.3 }}
                                className="text-3xl sm:text-4xl md:text-6xl font-black mb-6 tracking-tight leading-tight"
                            >
                                Shop All Products
                            </motion.h1>

                            <motion.p
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.4 }}
                                className="text-lg sm:text-xl md:text-2xl mb-4 max-w-2xl opacity-90"
                            >
                                Discover our complete collection of premium products carefully curated for you.
                            </motion.p>

                            <div className="flex flex-wrap gap-4 items-center">
                                <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ delay: 0.5 }}
                                    className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-6 py-3"
                                >
                                    <span className="text-3xl font-black">{products.length}</span>
                                    <span className="ml-2 text-purple-100">Products</span>
                                </motion.div>
                                <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ delay: 0.6 }}
                                    className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-6 py-3"
                                >
                                    <span className="text-3xl font-black">{categories.length}</span>
                                    <span className="ml-2 text-purple-100">Categories</span>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                </section>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar Filters (Desktop) / Top Filters (Mobile Toggle) */}
                    <aside className="lg:w-64 flex-shrink-0">
                        <div className="lg:sticky lg:top-28 space-y-8">
                            {/* Mobile Filter Toggle */}
                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className="lg:hidden w-full flex items-center justify-between px-6 py-4 rounded-2xl bg-white dark:bg-gray-900 shadow-md border border-gray-100 dark:border-gray-800 font-bold"
                            >
                                <div className="flex items-center gap-2">
                                    <Filter size={18} className="text-purple-600" />
                                    <span>Filters & Sorting</span>
                                </div>
                                <ChevronUp size={20} className={`transition-transform duration-300 ${showFilters ? '' : 'rotate-180'}`} />
                            </button>

                            <div className={`${showFilters ? 'block' : 'hidden'} lg:block space-y-8 animate-in fade-in slide-in-from-top-4 duration-300`}>
                                {/* View Mode & Info */}
                                <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
                                    <label className="block text-sm font-black text-gray-900 dark:text-white mb-4 uppercase tracking-widest">
                                        View Style
                                    </label>
                                    <div className="flex items-center bg-gray-50 dark:bg-gray-800/50 rounded-xl p-1.5">
                                        <button
                                            onClick={() => setViewMode('grid')}
                                            className={`flex-grow flex items-center justify-center gap-2 py-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white dark:bg-gray-700 shadow-sm text-purple-600' : 'text-gray-500 hover:text-gray-700'}`}
                                        >
                                            <LayoutGrid size={18} />
                                            <span className="text-xs font-bold font-sans">Grid</span>
                                        </button>
                                        <button
                                            onClick={() => setViewMode('list')}
                                            className={`flex-grow flex items-center justify-center gap-2 py-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white dark:bg-gray-700 shadow-sm text-purple-600' : 'text-gray-500 hover:text-gray-700'}`}
                                        >
                                            <List size={18} />
                                            <span className="text-xs font-bold font-sans">List</span>
                                        </button>
                                    </div>
                                </div>

                                {/* Category Filter */}
                                <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
                                    <label className="block text-sm font-black text-gray-900 dark:text-white mb-4 uppercase tracking-widest">
                                        Categories
                                    </label>
                                    <div className="space-y-2">
                                        <button
                                            onClick={() => setSelectedCategory('all')}
                                            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${selectedCategory === 'all'
                                                ? 'bg-purple-50 dark:bg-purple-900/20 text-purple-600'
                                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/50'
                                                }`}
                                        >
                                            All Collections
                                        </button>
                                        {categories.map((cat) => (
                                            <button
                                                key={cat.slug}
                                                onClick={() => setSelectedCategory(cat.slug)}
                                                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${selectedCategory === cat.slug
                                                    ? 'bg-purple-50 dark:bg-purple-900/20 text-purple-600'
                                                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/50'
                                                    }`}
                                            >
                                                {cat.name}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Price Range */}
                                <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
                                    <label className="block text-sm font-black text-gray-900 dark:text-white mb-4 uppercase tracking-widest">
                                        Price Range
                                    </label>
                                    <div className="space-y-4">
                                        <input
                                            type="range"
                                            min="0"
                                            max="200000"
                                            step="1000"
                                            value={priceRange[1]}
                                            onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                                            className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-600"
                                        />
                                        <div className="flex justify-between items-center mt-2">
                                            <span className="text-xs font-bold text-gray-500">₹0</span>
                                            <span className="text-sm font-black text-purple-600 bg-purple-50 dark:bg-purple-900/20 px-3 py-1 rounded-full">
                                                Up to ₹{priceRange[1].toLocaleString('en-IN')}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Sort By */}
                                <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
                                    <label className="block text-sm font-black text-gray-900 dark:text-white mb-4 uppercase tracking-widest">
                                        Sort By
                                    </label>
                                    <div className="relative">
                                        <select
                                            value={selectedSort}
                                            onChange={(e) => setSelectedSort(e.target.value)}
                                            className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 text-gray-900 dark:text-white text-sm font-bold focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all appearance-none outline-none"
                                        >
                                            {sortOptions.map((option) => (
                                                <option key={option.value} value={option.value}>
                                                    {option.label}
                                                </option>
                                            ))}
                                        </select>
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                                            < ChevronUp size={16} className="rotate-180" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Main Content Area */}
                    <div className="flex-grow">
                        {/* Status Bar */}
                        <div className="flex items-center justify-between mb-8 bg-white dark:bg-gray-900 rounded-2xl px-6 py-4 shadow-sm border border-gray-100 dark:border-gray-800">
                            <div>
                                <h2 className="text-xl font-black text-gray-900 dark:text-white">
                                    {selectedCategory === 'all'
                                        ? 'All Products'
                                        : categories.find(c => c.slug === selectedCategory)?.name}
                                </h2>
                                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium font-sans">
                                    Showing <span className="text-purple-600 font-bold">{filteredProducts.length}</span> premium results
                                </p>
                            </div>
                        </div>

                        {/* Products Grid */}
                        {filteredProducts.length > 0 ? (
                            <PaginatedProductDiscovery
                                products={filteredProducts}
                                columns={viewMode === 'list' ? 1 : 3}
                                itemsPerPage={12}
                                layout={viewMode}
                            />
                        ) : (
                            <div className="text-center py-24 bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
                                <motion.div
                                    initial={{ scale: 0.5, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="text-6xl mb-6"
                                >
                                    🔍
                                </motion.div>
                                <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-2">No products found</h3>
                                <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-sm mx-auto">
                                    We couldn't find any products matching your current filters. Try adjusting them to see more!
                                </p>
                                <button
                                    onClick={() => {
                                        setSelectedCategory('all');
                                        setPriceRange([0, 200000]);
                                    }}
                                    className="px-8 py-3.5 rounded-2xl bg-gradient-premium text-white font-black shadow-xl shadow-purple-500/20 hover:scale-105 active:scale-95 transition-all"
                                >
                                    Reset All Filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </motion.div>
    );
}
