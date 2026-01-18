import { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/ui/Navbar';
import { getAllCategories, getAllProducts } from '@/lib/data'; // Updated imports
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Shop by Category | Cartella',
    description: 'Explore our premium product categories.',
};

export default async function CategoriesPage() {
    const categories = getAllCategories();
    // Fetch all products once to calculate counts efficiently
    const allProducts = await getAllProducts();

    const categoryIcons: Record<string, string> = {
        'electronics': '💻',
        'fashion': '👔',
        'home-living': '🏠',
        'beauty': '💄',
        'sports': '⚽',
        'books': '📚',
    };

    const categoryColors: Record<string, string> = {
        'electronics': 'from-purple-500 to-violet-600',
        'fashion': 'from-pink-500 to-rose-600',
        'home-living': 'from-amber-500 to-orange-600',
        'beauty': 'from-purple-500 to-pink-500',
        'sports': 'from-blue-500 to-cyan-600',
        'books': 'from-green-500 to-emerald-600',
    };

    const categoryDescriptions: Record<string, string> = {
        'electronics': 'Cutting-edge technology and gadgets',
        'fashion': 'Luxury clothing and timeless style',
        'home-living': 'Premium home decor to elevate your space',
        'beauty': 'High-end skincare and cosmetics',
        'sports': 'Professional-grade fitness equipment', // DummyJSON has "automotive" mapped to sports in my logic
        'books': 'Curated collection of bestsellers',
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50/50 via-white to-amber-50/30 dark:from-gray-950 dark:via-purple-950/10 dark:to-gray-950">
            <Navbar />

            <main className="pt-24 pb-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="text-center mb-12 animate-fadeIn">
                        <h1 className="text-5xl font-black text-gray-900 dark:text-white mb-4">
                            Shop by Category
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Explore our carefully curated categories and discover premium products
                        </p>
                    </div>

                    {/* Categories Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {categories.map((category) => {
                            // Calculate count dynamically
                            const productCount = allProducts.filter(p => p.category === category.slug).length;

                            return (
                                <Link
                                    key={category.id}
                                    href={`/products?category=${category.slug}`} // Changed to filter param or separate page
                                    className="group"
                                >
                                    <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-800 overflow-hidden card-hover h-full flex flex-col">
                                        {/* Category Header with Icon */}
                                        <div className={`relative h-48 bg-gradient-to-br ${categoryColors[category.slug] || 'from-gray-500 to-slate-600'} flex items-center justify-center overflow-hidden`}>
                                            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors"></div>

                                            {/* Background Pattern */}
                                            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

                                            <span className="text-8xl relative z-10 group-hover:scale-110 transition-transform duration-500 filter drop-shadow-lg">
                                                {categoryIcons[category.slug] || '📦'}
                                            </span>

                                            {/* Product Count Badge */}
                                            <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-md">
                                                <span className="text-sm font-bold text-gray-900 dark:text-white">
                                                    {productCount} Products
                                                </span>
                                            </div>
                                        </div>

                                        {/* Category Info */}
                                        <div className="p-6 flex-grow flex flex-col">
                                            <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                                                {category.name}
                                            </h2>
                                            <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow">
                                                {categoryDescriptions[category.slug] || category.description}
                                            </p>

                                            <div className="mt-auto flex items-center text-purple-600 dark:text-purple-400 font-bold group-hover:gap-3 transition-all">
                                                <span>Explore Collection</span>
                                                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </main>
        </div>
    );
}
