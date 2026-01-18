'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Product, Category } from '@/types/ecommerce';
import PaginatedProductDiscovery from '@/components/ecommerce/PaginatedProductDiscovery';
import { LayoutGrid, List, SlidersHorizontal, ChevronRight } from 'lucide-react';

interface CategoryClientProps {
    category: Category;
    products: Product[];
    initialSort?: string;
}

const sortOptions = [
    { label: 'Popularity', value: 'recommended' },
    { label: 'Price: Low to High', value: 'price_asc' },
    { label: 'Price: High to Low', value: 'price_desc' },
    { label: 'Top Rated', value: 'rating' },
    { label: 'Newest', value: 'newest' },
];

export default function CategoryClient({ category, products, initialSort = 'recommended' }: CategoryClientProps) {
    const [sort, setSort] = useState(initialSort);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    // Sorting logic
    let sortedProducts = [...products];
    switch (sort) {
        case 'price_asc':
            sortedProducts.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
            break;
        case 'price_desc':
            sortedProducts.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
            break;
        case 'rating':
            sortedProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            sortedProducts.sort((a, b) => parseInt(b.id) - parseInt(a.id));
            break;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumbs & Header */}
            <div className="mb-12 border-b border-gray-100 dark:border-gray-800 pb-12">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <nav className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 mb-6">
                            <Link href="/" className="hover:text-purple-600 transition-colors">Home</Link>
                            <ChevronRight size={10} />
                            <Link href="/categories" className="hover:text-purple-600 transition-colors">Categories</Link>
                            <ChevronRight size={10} />
                            <span className="text-purple-600">{category.name}</span>
                        </nav>

                        <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter text-gray-900 dark:text-white">
                            {category.name}
                        </h1>
                        <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl leading-relaxed">
                            {category.description}
                        </p>
                    </div>

                    <div className="hidden md:flex flex-col items-end">
                        <div className="text-6xl font-black text-gray-100 dark:text-gray-800 leading-none">
                            {products.length.toString().padStart(2, '0')}
                        </div>
                        <div className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mt-2">
                            Curated Items
                        </div>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                <div className="flex items-center gap-4">
                    <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`p-1.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white dark:bg-gray-700 shadow-sm text-purple-600' : 'text-gray-500'}`}
                        >
                            <LayoutGrid size={20} />
                        </button>
                        <button
                            onClick={() => setViewMode('list')}
                            className={`p-1.5 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white dark:bg-gray-700 shadow-sm text-purple-600' : 'text-gray-500'}`}
                        >
                            <List size={20} />
                        </button>
                    </div>

                    <div className="h-6 w-px bg-gray-200 dark:bg-gray-800"></div>

                    <p className="text-sm font-bold text-gray-500">
                        Showing <span className="text-gray-900 dark:text-white">{products.length}</span> Results
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <span className="text-xs font-black uppercase tracking-widest text-gray-400">Sort By:</span>
                    <select
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                        className="px-4 py-2.5 rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 text-sm font-bold focus:ring-2 focus:ring-purple-500 transition-all outline-none"
                    >
                        {sortOptions.map(opt => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Grid with Pagination */}
            {sortedProducts.length > 0 ? (
                <PaginatedProductDiscovery
                    products={sortedProducts}
                    columns={viewMode === 'list' ? 1 : 4}
                    layout={viewMode}
                />
            ) : (
                <div className="text-center py-24 bg-gray-50 dark:bg-gray-900/50 rounded-3xl border border-dashed border-gray-200 dark:border-gray-800">
                    <div className="text-6xl mb-6">📦</div>
                    <h3 className="text-2xl font-bold mb-2">No products found</h3>
                    <p className="text-gray-500 mb-8 max-w-md mx-auto">We couldn't find any products in this category at the moment. Check back soon!</p>
                    <Link href="/shop" className="px-8 py-3 rounded-xl bg-gradient-premium text-white font-bold shadow-lg hover:scale-105 transition-all inline-block">
                        Continue Shopping
                    </Link>
                </div>
            )}
        </div>
    );
}
