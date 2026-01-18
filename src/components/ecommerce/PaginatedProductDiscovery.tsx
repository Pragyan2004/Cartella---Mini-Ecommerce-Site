'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, ChevronLeft, ChevronRight } from 'lucide-react';
import ProductGrid from './ProductGrid';
import { Product } from '@/types/ecommerce';

interface PaginatedProductDiscoveryProps {
    products: Product[];
    itemsPerPage?: number;
    columns?: 1 | 2 | 3 | 4;
    layout?: 'grid' | 'list';
}

export default function PaginatedProductDiscovery({
    products,
    itemsPerPage = 12,
    columns = 4,
    layout
}: PaginatedProductDiscoveryProps) {
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = Math.ceil(products.length / itemsPerPage);

    // Reset to page 1 when products list changes (filters)
    useEffect(() => {
        setCurrentPage(1);
    }, [products]);

    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedProducts = products.slice(startIndex, startIndex + itemsPerPage);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        scrollToTop();
    };

    // Generate page numbers to show
    const getPageNumbers = () => {
        const pages = [];
        const maxVisiblePages = 5;

        if (totalPages <= maxVisiblePages) {
            for (let i = 1; i <= totalPages; i++) pages.push(i);
        } else {
            if (currentPage <= 3) {
                for (let i = 1; i <= 4; i++) pages.push(i);
                pages.push('...');
                pages.push(totalPages);
            } else if (currentPage >= totalPages - 2) {
                pages.push(1);
                pages.push('...');
                for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
            } else {
                pages.push(1);
                pages.push('...');
                pages.push(currentPage - 1);
                pages.push(currentPage);
                pages.push(currentPage + 1);
                pages.push('...');
                pages.push(totalPages);
            }
        }
        return pages;
    };

    return (
        <div className="space-y-12">
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentPage}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                >
                    <ProductGrid products={paginatedProducts} columns={columns} layout={layout} />
                </motion.div>
            </AnimatePresence>

            {/* Premium Pagination Controls */}
            {totalPages > 1 && (
                <div className="flex flex-col items-center gap-6 mt-16 pb-8">
                    <div className="flex items-center justify-center gap-1 sm:gap-2 max-w-full overflow-hidden px-2">
                        <button
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl border border-gray-100 dark:border-gray-800 flex items-center justify-center text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all shrink-0"
                        >
                            <ChevronLeft size={18} className="sm:w-5 sm:h-5" />
                        </button>

                        <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar">
                            {getPageNumbers().map((page, idx) => (
                                typeof page === 'number' ? (
                                    <button
                                        key={idx}
                                        onClick={() => handlePageChange(page)}
                                        className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl text-xs sm:text-sm font-black transition-all shrink-0 ${currentPage === page
                                            ? 'bg-gradient-premium text-white shadow-lg shadow-purple-600/20'
                                            : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-100 dark:border-gray-800'
                                            }`}
                                    >
                                        {page}
                                    </button>
                                ) : (
                                    <span key={idx} className="w-8 h-10 sm:w-12 sm:h-12 flex items-center justify-center text-gray-400 font-bold shrink-0">
                                        {page}
                                    </span>
                                )
                            ))}
                        </div>

                        <button
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl border border-gray-100 dark:border-gray-800 flex items-center justify-center text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all shrink-0"
                        >
                            <ChevronRight size={18} className="sm:w-5 sm:h-5" />
                        </button>
                    </div>

                    <p className="text-xs font-black uppercase tracking-widest text-gray-400">
                        Page <span className="text-purple-600">{currentPage}</span> of <span className="text-purple-600">{totalPages}</span>
                    </p>
                </div>
            )}

            {/* Desktop Sticky Scroll to Top */}
            <div className="fixed bottom-8 right-8 z-50 hidden md:block">
                <AnimatePresence>
                    {currentPage > 1 && (
                        <motion.button
                            initial={{ scale: 0, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0, opacity: 0, y: 20 }}
                            whileHover={{ scale: 1.1, y: -5 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={scrollToTop}
                            className="w-14 h-14 rounded-2xl bg-white dark:bg-gray-800 text-purple-600 shadow-2xl flex items-center justify-center border border-purple-100 dark:border-purple-900 group"
                        >
                            <ChevronUp size={28} className="group-hover:-translate-y-1 transition-transform" />
                        </motion.button>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
