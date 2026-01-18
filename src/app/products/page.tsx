import { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/ui/Navbar';
import PaginatedProductDiscovery from '@/components/ecommerce/PaginatedProductDiscovery';
import { getAllProducts, getAllCategories } from '@/lib/data';
import { Filter } from 'lucide-react';

export const metadata: Metadata = {
    title: 'All Products | Cartella',
    description: 'Browse our complete collection of premium products from top brands.',
};

export default async function ProductsPage({
    searchParams,
}: {
    searchParams: Promise<{ category?: string; sort?: string }>;
}) {
    const { category, sort } = await searchParams;
    const allProducts = await getAllProducts();
    const categories = getAllCategories();

    // 1. Filter by Category
    let products = allProducts;
    if (category) {
        products = products.filter(p => p.category === category);
    }

    // 2. Sort Logic (Basic implementation)
    if (sort) {
        switch (sort) {
            case 'price_asc':
                products.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
                break;
            case 'price_desc':
                products.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
                break;
            case 'rating':
                products.sort((a, b) => b.rating - a.rating);
                break;
            case 'newest':
                // Dummy sort by ID as proxy for time
                products.sort((a, b) => parseInt(b.id) - parseInt(a.id));
                break;
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50/50 via-white to-amber-50/30 dark:from-gray-950 dark:via-purple-950/10 dark:to-gray-950">
            <Navbar />

            <main className="pt-24 pb-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Page Header */}
                    <div className="mb-8 animate-fadeIn">
                        <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-2 capitalize">
                            {category ? `${category} Collection` : 'All Products'}
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 text-lg">
                            Explore {products.length} premium items curated just for you
                        </p>
                    </div>

                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Filters Sidebar */}
                        <aside className="lg:w-1/4">
                            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 p-6 sticky top-24">
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-lg font-bold flex items-center gap-2 text-gray-900 dark:text-white">
                                        <Filter size={20} className="text-purple-600" />
                                        Filters
                                    </h2>
                                    <Link href="/products" className="text-sm text-purple-600 dark:text-purple-400 hover:text-purple-700 font-medium transition-colors">
                                        Clear All
                                    </Link>
                                </div>

                                {/* Categories Filter */}
                                <div className="mb-6">
                                    <h3 className="font-bold text-gray-900 dark:text-white mb-3">Categories</h3>
                                    <div className="space-y-2">
                                        {categories.map((cat) => (
                                            <Link
                                                key={cat.id}
                                                href={`/products?category=${cat.slug}`}
                                                className={`block text-sm py-1 hover:text-purple-600 transition-colors ${category === cat.slug ? 'font-bold text-purple-600' : 'text-gray-700 dark:text-gray-300'}`}
                                            >
                                                {cat.name}
                                            </Link>
                                        ))}
                                    </div>
                                </div>

                                {/* Price Range (Visual Only) */}
                                <div className="mb-6">
                                    <h3 className="font-bold text-gray-900 dark:text-white mb-3">Price Range</h3>
                                    <div className="space-y-4">
                                        {/* Static UI for now, server filtering needs form submission */}
                                        <input
                                            type="range"
                                            min="0"
                                            max="200000"
                                            step="1000"
                                            className="w-full accent-purple-600"
                                            disabled title="Price filtering via sidebar coming soon"
                                        />
                                        <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                                            <span>₹0</span>
                                            <span>₹2L+</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </aside>

                        {/* Products Grid */}
                        <div className="lg:w-3/4">
                            {/* Sort Controls */}
                            <div className="flex flex-wrap items-center justify-between mb-6 bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800">
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                    Showing <span className="font-bold text-purple-600">{products.length}</span> products
                                </div>
                                <div className="flex items-center gap-4 text-sm">
                                    <Link href={{ query: { category, sort: 'price_asc' } }} className="hover:text-purple-600">Price: Low to High</Link>
                                    <span className="text-gray-300">|</span>
                                    <Link href={{ query: { category, sort: 'price_desc' } }} className="hover:text-purple-600">Price: High to Low</Link>
                                </div>
                            </div>

                            {products.length > 0 ? (
                                <PaginatedProductDiscovery
                                    products={products}
                                    columns={3}
                                    itemsPerPage={9}
                                />
                            ) : (
                                <div className="text-center py-16 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800">
                                    <div className="text-6xl mb-4">😕</div>
                                    <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">No products found</h3>
                                    <p className="text-gray-600 dark:text-gray-400">Try adjusting your filters or checking back later.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
