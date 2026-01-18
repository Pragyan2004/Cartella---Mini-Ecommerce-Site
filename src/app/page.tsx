import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/ui/Navbar';
import Button from '@/components/ui/Button';
import ProductGrid from '@/components/ecommerce/ProductGrid';
import WelcomeBanner from '@/components/home/WelcomeBanner';
import HeroSlider from '@/components/home/HeroSlider';
import FlashSaleTimer from '@/components/home/FlashSaleTimer';
import { getFeaturedProducts, getAllCategories } from '@/lib/data';

export const metadata = {
  title: 'Cartella | Premium Shopping Experience',
  description: 'Shop the best premium products with Cartella.',
};

export default async function Home() {
  const featuredProducts = await getFeaturedProducts();
  const categories = getAllCategories();

  // Helper for category styling (kept here for simplicity, could be in a util)
  const categoryIcons: Record<string, string> = {
    'electronics': '💻',
    'fashion': '👔', // Matching dummyjson mapping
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

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 font-sans transition-colors duration-500">
      <Navbar />

      <main className="pt-24 pb-16 space-y-20">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <HeroSlider />
          <WelcomeBanner />
        </section>

        {/* Brand Promise Section - D2C Style */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-y border-gray-100 dark:border-gray-800">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: '🚚', title: 'Free Shipping', desc: 'On orders over ₹1500' },
              { icon: '💎', title: 'Pure Authenticity', desc: '100% Genuine Products' },
              { icon: '🛡️', title: 'Secure Checkout', desc: 'SSL Encrypted Payments' },
              { icon: '🔄', title: '30-Day Returns', desc: 'Hassle-free exchange' }
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center text-center space-y-2 group">
                <span className="text-3xl group-hover:scale-125 transition-transform duration-500">{feature.icon}</span>
                <h4 className="font-black text-sm uppercase tracking-widest">{feature.title}</h4>
                <p className="text-xs text-gray-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Popular Categories */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div className="space-y-2">
              <span className="text-purple-600 font-black text-xs uppercase tracking-[0.3em]">Curation</span>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white">Shop by Vibe</h2>
            </div>
            <Link href="/categories" className="group flex items-center gap-2 text-gray-900 dark:text-white font-black uppercase text-sm tracking-widest hover:text-purple-600 transition-colors">
              Explore All <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.slice(0, 4).map((category) => (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="group relative h-[300px] rounded-[2rem] overflow-hidden bg-gray-100 dark:bg-gray-800"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${categoryColors[category.slug] || 'from-gray-400 to-gray-600'} opacity-20 group-hover:opacity-40 transition-opacity duration-700`}></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 space-y-4">
                  <span className="text-6xl group-hover:scale-110 group-hover:-rotate-12 transition-all duration-700 drop-shadow-2xl">
                    {categoryIcons[category.slug] || '🛍️'}
                  </span>
                  <div className="text-center">
                    <h3 className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-tighter">{category.name}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">Shop Now</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* New Arrivals Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div className="space-y-2">
              <span className="text-amber-500 font-black text-xs uppercase tracking-[0.3em]">Fresh Drop</span>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white">New Arrivals</h2>
            </div>
            <Link href="/products?sort=newest" className="group flex items-center gap-2 text-gray-900 dark:text-white font-black uppercase text-sm tracking-widest hover:text-amber-500 transition-colors">
              See Drops <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

          {/* Just grabbing some products for 'New Arrivals' mock for now */}
          <ProductGrid products={featuredProducts.slice(4, 8)} />
        </section>

        {/* Bestsellers Section */}
        <section className="bg-gray-50 dark:bg-gray-900/50 py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12 text-center md:text-left flex-col md:flex-row gap-6">
              <div className="space-y-2">
                <span className="text-purple-600 font-black text-xs uppercase tracking-[0.3em]">Trending Now</span>
                <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white">The Bestsellers</h2>
              </div>
              <p className="text-gray-500 dark:text-gray-400 max-w-sm font-medium">
                Our community's most-loved pieces, chosen by thousands of style enthusiasts.
              </p>
            </div>
            <ProductGrid products={featuredProducts.slice(0, 4)} />
          </div>
        </section>

        {/* Promotion */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FlashSaleTimer />
        </div>
      </main>
    </div>
  );
}
