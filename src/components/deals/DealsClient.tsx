'use client';

import React, { useState } from 'react';
import { Product } from '@/types/ecommerce';
import PaginatedProductDiscovery from '@/components/ecommerce/PaginatedProductDiscovery';
import DealsBannerTimer from './DealsBannerTimer';
import { Flame } from 'lucide-react';

interface DealsClientProps {
    deals: Product[];
}

export default function DealsClient({ deals }: DealsClientProps) {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 animate-fadeIn">
                <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 font-black text-xs uppercase tracking-widest mb-6 shadow-sm">
                    <Flame size={18} className="animate-pulse" />
                    Exclusive Hot Deals
                </div>
                <h1 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white mb-6 tracking-tighter">
                    Price Drops & <br className="hidden md:block" /> Limited Offers
                </h1>
                <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
                    Premium products at unbeatable prices. These deals are updated daily and available for a limited time only.
                </p>
            </div>

            {/* Timer Banner */}
            <div className="mb-16">
                <DealsBannerTimer />
            </div>

            <div className="flex items-center justify-between mb-8 border-b border-gray-100 dark:border-gray-800 pb-6">
                <div>
                    <h2 className="text-2xl font-black text-gray-900 dark:text-white">Active Deals</h2>
                    <p className="text-sm text-gray-500 font-medium">Flash sales currently available</p>
                </div>
                <div className="flex flex-col items-end">
                    <span className="text-3xl font-black text-red-600 dark:text-red-500">{deals.length}</span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Total Offers</span>
                </div>
            </div>

            {deals.length > 0 ? (
                <PaginatedProductDiscovery products={deals} columns={4} />
            ) : (
                <div className="text-center py-24 bg-gray-50 dark:bg-gray-900/50 rounded-3xl">
                    <div className="text-6xl mb-6">📉</div>
                    <h3 className="text-2xl font-bold mb-2">No active deals</h3>
                    <p className="text-gray-500 mb-8 max-w-md mx-auto">All our hot deals are currently sold out or expired. Check back later today!</p>
                </div>
            )}
        </div>
    );
}
