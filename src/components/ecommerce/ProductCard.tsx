'use client';

import Link from 'next/link';
import { Star, ShoppingCart, Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '@/types/ecommerce';
import Button from '@/components/ui/Button';
import { useCart } from '@/contexts/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

interface ProductCardProps {
    product: Product;
    showAddToCart?: boolean;
    index?: number;
    layout?: 'grid' | 'list';
}

export default function ProductCard({ product, showAddToCart = true, index = 0, layout = 'grid' }: ProductCardProps) {
    const { addToCart } = useCart();
    const [isHovered, setIsHovered] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        addToCart({
            productId: product.id,
            name: product.name,
            price: product.discountPrice || product.price,
            image: product.images[0],
            maxStock: product.stock,
            category: product.category,
        });
    };

    const nextImage = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
    };

    const prevImage = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
    };

    const isList = layout === 'list';

    return (
        <motion.div
            initial={{ opacity: 0, x: isList ? -20 : 0, y: isList ? 0 : 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className={`group relative ${isList ? 'w-full' : 'h-full'}`}
        >
            <div className={`bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 overflow-hidden h-full flex ${isList ? 'flex-row' : 'flex-col'} hover:shadow-2xl transition-all duration-500 ${!isList && 'hover:-translate-y-2'}`}>
                {/* Product Image Container */}
                <div className={`relative overflow-hidden bg-white dark:bg-gray-800 p-3 sm:p-4 ${isList ? 'w-32 sm:w-1/3 lg:w-1/4' : 'aspect-square'}`}>
                    <div className="w-full h-full flex items-center justify-center relative">
                        {/* Main Image Slider */}
                        <Link href={`/products/${product.id}`} className="block w-full h-full relative z-0">
                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={currentImageIndex}
                                    src={product.images[currentImageIndex]}
                                    alt={product.name}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="object-contain w-full h-full group-hover:scale-110 transition-transform duration-700 ease-out"
                                    loading="lazy"
                                />
                            </AnimatePresence>
                        </Link>

                        {/* Slide Controls (for List view or multiple images) */}
                        {product.images.length > 1 && (
                            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-2 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
                                <button onClick={prevImage} className="w-8 h-8 rounded-full bg-white/80 dark:bg-gray-800/80 shadow-md flex items-center justify-center text-gray-800 dark:text-gray-200 pointer-events-auto hover:bg-white transition-colors">
                                    <ChevronLeft size={16} />
                                </button>
                                <button onClick={nextImage} className="w-8 h-8 rounded-full bg-white/80 dark:bg-gray-800/80 shadow-md flex items-center justify-center text-gray-800 dark:text-gray-200 pointer-events-auto hover:bg-white transition-colors">
                                    <ChevronRight size={16} />
                                </button>
                            </div>
                        )}

                        {/* Image Dots */}
                        {product.images.length > 1 && (
                            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-10">
                                {product.images.map((_, i) => (
                                    <div key={i} className={`w-1.5 h-1.5 rounded-full transition-all ${i === currentImageIndex ? 'bg-purple-600 w-3' : 'bg-gray-300'}`} />
                                ))}
                            </div>
                        )}

                        {/* Quick Action Overlay (Desktop, Grid only) */}
                        {!isList && (
                            <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden lg:flex items-center justify-center gap-3 z-10 pointer-events-none group-hover:pointer-events-auto">
                                <Link
                                    href={`/products/${product.id}`}
                                    className="w-10 h-10 rounded-full bg-white text-gray-900 flex items-center justify-center shadow-xl hover:bg-purple-600 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 pointer-events-auto"
                                    title="View Details"
                                >
                                    <Eye size={18} />
                                </Link>
                                {showAddToCart && (
                                    <button
                                        onClick={handleAddToCart}
                                        disabled={product.stock === 0}
                                        className="w-10 h-10 rounded-full bg-white text-gray-900 flex items-center justify-center shadow-xl hover:bg-purple-600 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75 pointer-events-auto"
                                        title="Add to Cart"
                                    >
                                        <ShoppingCart size={18} />
                                    </button>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Badges */}
                    <div className="absolute top-3 left-3 right-3 flex justify-between items-start pointer-events-none">
                        <div className="flex flex-col gap-2">
                            {(product.tags?.includes('new') || parseInt(product.id) % 10 === 0) && (
                                <span className="bg-black dark:bg-white text-white dark:text-black text-[9px] font-black px-2 py-1 rounded-md shadow-sm uppercase tracking-widest whitespace-nowrap">
                                    New
                                </span>
                            )}
                        </div>
                        {product.discountPrice && product.discountPrice < product.price && (
                            <span className="bg-red-500 text-white text-[9px] font-black px-2 py-1 rounded-md shadow-sm uppercase tracking-tighter whitespace-nowrap">
                                -{Math.round(((product.price - product.discountPrice) / product.price) * 100)}% OFF
                            </span>
                        )}
                    </div>
                </div>

                {/* Product Info */}
                <div className={`p-4 sm:p-5 flex flex-col flex-grow relative ${isList ? 'justify-center' : ''}`}>
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] text-purple-600 dark:text-purple-400 uppercase tracking-widest font-black">
                            {product.category}
                        </span>
                        <div className="flex items-center bg-amber-50 dark:bg-amber-900/20 px-1.5 py-0.5 rounded">
                            <Star size={10} className="text-amber-500 fill-amber-500 mr-1" />
                            <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400">{product.rating}</span>
                        </div>
                    </div>

                    <Link href={`/products/${product.id}`}>
                        <h3 className={`font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 transition-colors line-clamp-2 leading-tight ${isList ? 'text-xl md:text-2xl' : 'md:text-lg'}`}>
                            {product.name}
                        </h3>
                    </Link>

                    <p className={`text-gray-500 dark:text-gray-400 text-xs mb-4 line-clamp-2 ${isList ? 'sm:text-sm' : ''}`}>
                        {product.description}
                    </p>

                    <div className={`flex ${isList ? 'flex-col sm:flex-row sm:items-center' : 'flex-col'} gap-4 mt-auto`}>
                        <div className="flex flex-col">
                            {product.discountPrice ? (
                                <>
                                    <span className="text-xs text-gray-400 line-through font-medium leading-none mb-1">
                                        ₹{product.price.toLocaleString('en-IN')}
                                    </span>
                                    <span className={`font-black text-gray-900 dark:text-white tracking-tighter leading-none ${isList ? 'text-2xl' : 'text-xl'}`}>
                                        ₹{product.discountPrice.toLocaleString('en-IN')}
                                    </span>
                                </>
                            ) : (
                                <span className={`font-black text-gray-900 dark:text-white tracking-tighter leading-none ${isList ? 'text-2xl' : 'text-xl'}`}>
                                    ₹{product.price.toLocaleString('en-IN')}
                                </span>
                            )}
                        </div>

                        <div className="flex items-center gap-3">
                            <Link
                                href={`/products/${product.id}`}
                                className="flex-grow sm:flex-initial flex items-center justify-center gap-1.5 px-6 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-bold text-xs hover:bg-gray-100 dark:hover:bg-gray-700 transition-all border border-gray-100 dark:border-gray-800"
                            >
                                <Eye size={16} />
                                <span>Details</span>
                            </Link>

                            {showAddToCart && (
                                <button
                                    onClick={handleAddToCart}
                                    disabled={product.stock === 0}
                                    className={`w-12 h-12 flex items-center justify-center rounded-xl transition-all shadow-lg ${product.stock === 0
                                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                        : 'bg-gradient-premium text-white hover:shadow-purple-500/25 active:scale-95'
                                        }`}
                                    title="Add to Cart"
                                >
                                    <ShoppingCart size={20} />
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
