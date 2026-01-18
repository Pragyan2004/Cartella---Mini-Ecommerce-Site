import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Star, Truck, ShieldCheck, ArrowRight, Heart } from 'lucide-react';
import Navbar from '@/components/ui/Navbar';
import AddToCartButton from '@/components/ecommerce/AddToCartButton';
import ProductGrid from '@/components/ecommerce/ProductGrid';
import ProductImageGallery from '@/components/ecommerce/ProductImageGallery';
import { getProductById, getProductsByCategory, getAllProducts } from '@/lib/data';

interface ProductPageProps {
    params: Promise<{
        id: string;
    }>;
}

export async function generateStaticParams() {
    const products = await getAllProducts(100);
    return products.map((product) => ({
        id: product.id,
    }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
    const { id } = await params;
    const product = await getProductById(id);
    if (!product) return { title: 'Product Not Found' };

    return {
        title: `${product.name} | Cartella`,
        description: product.description,
    };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
    const { id } = await params;
    const product = await getProductById(id);

    if (!product) {
        notFound();
    }

    // Fetch related products
    const related = await getProductsByCategory(product.category);
    const relatedProducts = related.filter(p => p.id !== product.id).slice(0, 4);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 font-sans text-gray-900 dark:text-white pb-16">
            <Navbar />

            <main className="pt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-8 overflow-x-auto whitespace-nowrap">
                    <Link href="/" className="hover:text-purple-600">Home</Link>
                    <span>/</span>
                    <Link href="/products" className="hover:text-purple-600">Products</Link>
                    <span>/</span>
                    <Link href={`/products?category=${product.category}`} className="hover:text-purple-600 capitalize">{product.category}</Link>
                    <span>/</span>
                    <span className="text-gray-900 dark:text-white font-medium truncate">{product.name}</span>
                </div>

                <div className="grid md:grid-cols-2 gap-12 lg:gap-16 mb-20 animate-fadeIn">
                    {/* Images Section */}
                    <ProductImageGallery images={product.images} name={product.name} />

                    {/* Details Section */}
                    <div className="flex flex-col">
                        <div className="mb-2">
                            <span className="text-sm font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/30 px-3 py-1 rounded-full">
                                {product.category}
                            </span>
                        </div>

                        <h1 className="text-3xl md:text-5xl font-black mb-4 leading-tight">
                            {product.name}
                        </h1>

                        <div className="flex items-center gap-4 mb-6">
                            <div className="flex items-center bg-amber-50 dark:bg-amber-900/20 px-2 py-1 rounded-lg">
                                <Star className="text-amber-500 fill-amber-500 w-5 h-5 mr-1" />
                                <span className="font-bold text-amber-900 dark:text-amber-400">{product.rating}</span>
                            </div>
                            <span className="text-gray-400">|</span>
                            <span className="text-gray-600 dark:text-gray-400 underline decoration-dotted">{product.reviewCount} verified reviews</span>
                        </div>

                        <div className="prose dark:prose-invert text-gray-600 dark:text-gray-300 mb-8 max-w-none">
                            <p>{product.description}</p>
                        </div>

                        {/* Price Block */}
                        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm mb-8">
                            <div className="flex items-end gap-3 mb-6">
                                <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                                    ₹{(product.discountPrice || product.price).toLocaleString('en-IN')}
                                </span>
                                {product.discountPrice && product.price > product.discountPrice && (
                                    <div className="flex flex-col mb-2">
                                        <span className="text-lg text-gray-400 line-through decoration-red-500 decoration-2">
                                            ₹{product.price.toLocaleString('en-IN')}
                                        </span>
                                        <span className="text-xs text-green-600 font-bold">
                                            {Math.round(((product.price - product.discountPrice) / product.price) * 100)}% OFF
                                        </span>
                                    </div>
                                )}
                            </div>

                            <AddToCartButton product={product} />
                        </div>

                        {/* Features / Specifications */}
                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                                <Truck className="text-blue-600 dark:text-blue-400 w-6 h-6 flex-shrink-0" />
                                <div>
                                    <h4 className="font-bold text-blue-900 dark:text-blue-300 text-sm">Free Shipping</h4>
                                    <p className="text-xs text-blue-700 dark:text-blue-400 mt-1">On orders over ₹1500</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                                <ShieldCheck className="text-green-600 dark:text-green-400 w-6 h-6 flex-shrink-0" />
                                <div>
                                    <h4 className="font-bold text-green-900 dark:text-green-300 text-sm">2 Year Warranty</h4>
                                    <p className="text-xs text-green-700 dark:text-green-400 mt-1">Full coverage protection</p>
                                </div>
                            </div>
                        </div>

                        {/* Specs Table */}
                        <div className="mt-auto">
                            <h3 className="font-bold text-lg mb-4">Specifications</h3>
                            <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
                                {Object.entries(product.specifications || {}).map(([key, value]) => (
                                    <div key={key} className="flex flex-col pb-2 border-b border-gray-100 dark:border-gray-800">
                                        <span className="text-gray-500 dark:text-gray-400 mb-1">{key}</span>
                                        <span className="font-medium">{value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                <div className="border-t border-gray-200 dark:border-gray-800 pt-16">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-3xl font-black">You might also like</h2>
                        <Link href={`/products?category=${product.category}`} className="font-bold text-purple-600 flex items-center hover:gap-2 transition-all">
                            View Brand <ArrowRight size={20} className="ml-1" />
                        </Link>
                    </div>

                    <ProductGrid products={relatedProducts} />
                </div>
            </main>
        </div>
    );
}
