'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ChevronLeft, ChevronRight } from 'lucide-react';

interface ProductImageGalleryProps {
    images: string[];
    name: string;
}

export default function ProductImageGallery({ images, name }: ProductImageGalleryProps) {
    const [selectedImage, setSelectedImage] = useState(0);

    return (
        <div className="space-y-4">
            {/* Main Image Container */}
            <div className="aspect-square bg-white dark:bg-gray-900 rounded-[2.5rem] p-12 flex items-center justify-center border border-gray-100 dark:border-gray-800 shadow-2xl overflow-hidden group relative">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={selectedImage}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="w-full h-full"
                    >
                        <img
                            src={images[selectedImage]}
                            alt={name}
                            className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
                        />
                    </motion.div>
                </AnimatePresence>

                <button className="absolute top-4 right-4 p-3 bg-white/80 dark:bg-black/50 backdrop-blur-sm rounded-full shadow hover:scale-110 transition-transform text-gray-600 dark:text-gray-300 hover:text-red-500 z-10">
                    <Heart />
                </button>

                {/* Optional navigation arrows if many images */}
                {images.length > 1 && (
                    <>
                        <button
                            onClick={() => setSelectedImage((prev) => (prev - 1 + images.length) % images.length)}
                            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 dark:bg-gray-800/80 shadow-md flex items-center justify-center text-gray-800 dark:text-gray-200 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white dark:hover:bg-gray-700"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <button
                            onClick={() => setSelectedImage((prev) => (prev + 1) % images.length)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 dark:bg-gray-800/80 shadow-md flex items-center justify-center text-gray-800 dark:text-gray-200 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white dark:hover:bg-gray-700"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </>
                )}
            </div>

            {/* Thumbnails Grid - Showing ALL images now */}
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                {images.map((img, idx) => (
                    <button
                        key={idx}
                        onClick={() => setSelectedImage(idx)}
                        className={`flex-shrink-0 w-20 h-20 bg-white dark:bg-gray-900 rounded-xl p-2 border-2 transition-all ${idx === selectedImage
                            ? 'border-purple-600 ring-4 ring-purple-100 dark:ring-purple-900/30'
                            : 'border-gray-100 dark:border-gray-800 hover:border-purple-300'
                            }`}
                    >
                        <img
                            src={img}
                            alt={`${name} view ${idx}`}
                            className="w-full h-full object-contain"
                        />
                    </button>
                ))}
            </div>
        </div>
    );
}
