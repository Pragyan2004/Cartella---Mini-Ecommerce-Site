'use client';

import React from 'react';
import { Product } from '@/types/ecommerce';
import PaginatedProductDiscovery from '@/components/ecommerce/PaginatedProductDiscovery';
import { Sparkles } from 'lucide-react';

interface NewArrivalsClientProps {
    products: Product[];
}

export default function NewArrivalsClient({ products }: NewArrivalsClientProps) {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 animate-fadeIn">
                <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 font-black text-xs uppercase tracking-widest mb-6 shadow-sm">
                    <Sparkles size={18} className="animate-pulse" />
                    Just Landed
                </div>
                <h1 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white mb-6 tracking-tighter">
                    Freshly Curated <br className="hidden md:block" /> New Arrivals
                </h1>
                <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
                    Explore our latest additions. Each piece is hand-picked to maintain our standard of excellence and premium quality.
                </p>
            </div>

            <div className="flex items-center justify-between mb-10 border-b border-gray-100 dark:border-gray-800 pb-8">
                <div>
                    <h2 className="text-2xl font-black text-gray-900 dark:text-white">New Collection</h2>
                    <p className="text-sm text-gray-500 font-medium">Recently added to our store</p>
                </div>
                <div className="flex flex-col items-end">
                    <span className="text-3xl font-black text-purple-600 leading-none">{products.length}</span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 mt-2">New Items</span>
                </div>
            </div>

            {products.length > 0 ? (
                <PaginatedProductDiscovery products={products} columns={4} />
            ) : (
                <div className="text-center py-24 bg-gray-50 dark:bg-gray-900/50 rounded-3xl">
                    <div className="text-6xl mb-6">✨</div>
                    <h3 className="text-2xl font-bold mb-2">Check back soon!</h3>
                    <p className="text-gray-500 mb-8 max-w-md mx-auto">We're currently preparing our next collection. Stay tuned for amazing new products.</p>
                </div>
            )}
        </div>
    );
}
