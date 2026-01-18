'use client';

import React from 'react';
import Navbar from '@/components/ui/Navbar';
import { useAuth } from '@/contexts/AuthContext';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import Link from 'next/link';

export default function ShippingPage() {
    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-gradient-to-br from-purple-50/50 via-white to-amber-50/30 dark:from-gray-950 dark:via-purple-950/10 dark:to-gray-950 font-sans">
                <Navbar />

                <main className="pt-24 pb-16">
                    {/* Hero Section */}
                    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
                        <div className="text-center max-w-3xl mx-auto">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 dark:bg-purple-900/30 border border-purple-200 dark:border-purple-800 text-purple-600 dark:text-purple-400 text-sm font-bold mb-6 animate-slide-up">
                                <span>ðŸ“¦</span>
                                DELIVERY INFO
                            </div>

                            <h1 className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white mb-6 tracking-tight">
                                Shipping <span className="text-gradient">Information</span>
                            </h1>

                            <p className="text-xl text-gray-600 dark:text-gray-400">
                                Fast, reliable delivery to your doorstep. We've got you covered worldwide.
                            </p>
                        </div>
                    </section>

                    {/* Shipping Options */}
                    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
                        <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-8 text-center">Shipping Options</h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 p-8 card-hover">
                                <div className="w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-4xl shadow-lg">
                                    ðŸšš
                                </div>
                                <h3 className="font-black text-2xl text-gray-900 dark:text-white mb-3">Standard Shipping</h3>
                                <div className="mb-4">
                                    <span className="text-3xl font-black text-green-600 dark:text-green-400">FREE</span>
                                    <span className="text-gray-600 dark:text-gray-400 ml-2">on orders over $100</span>
                                </div>
                                <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                                    <li className="flex items-start gap-2">
                                        <span className="text-green-500 mt-1">âœ“</span>
                                        <span>5-7 business days delivery</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-green-500 mt-1">âœ“</span>
                                        <span>Tracking included</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-green-500 mt-1">âœ“</span>
                                        <span>â‚¹80 for orders under â‚¹8,000</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border-2 border-purple-300 dark:border-purple-700 p-8 card-hover relative overflow-hidden">
                                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-purple-600 text-white text-xs font-bold">
                                    POPULAR
                                </div>
                                <div className="w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center text-4xl shadow-lg">
                                    âš¡
                                </div>
                                <h3 className="font-black text-2xl text-gray-900 dark:text-white mb-3">Express Shipping</h3>
                                <div className="mb-4">
                                    <span className="text-3xl font-black text-purple-600 dark:text-purple-400">$14.99</span>
                                </div>
                                <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                                    <li className="flex items-start gap-2">
                                        <span className="text-purple-500 mt-1">âœ“</span>
                                        <span>2-3 business days delivery</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-purple-500 mt-1">âœ“</span>
                                        <span>Priority handling</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-purple-500 mt-1">âœ“</span>
                                        <span>Real-time tracking updates</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 p-8 card-hover">
                                <div className="w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-4xl shadow-lg">
                                    ðŸš€
                                </div>
                                <h3 className="font-black text-2xl text-gray-900 dark:text-white mb-3">Next Day Delivery</h3>
                                <div className="mb-4">
                                    <span className="text-3xl font-black text-amber-600 dark:text-amber-400">$29.99</span>
                                </div>
                                <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                                    <li className="flex items-start gap-2">
                                        <span className="text-amber-500 mt-1">âœ“</span>
                                        <span>Next business day delivery</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-amber-500 mt-1">âœ“</span>
                                        <span>Order by 2 PM for same-day dispatch</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-amber-500 mt-1">âœ“</span>
                                        <span>Signature required on delivery</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* International Shipping */}
                    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
                        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl shadow-2xl p-8 md:p-12 text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48"></div>

                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-6">
                                    <span className="text-5xl">ðŸŒ</span>
                                    <h2 className="text-3xl md:text-4xl font-black">International Shipping</h2>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div>
                                        <h3 className="font-bold text-xl mb-4">We Ship Worldwide</h3>
                                        <ul className="space-y-3">
                                            <li className="flex items-start gap-2">
                                                <span className="text-cyan-200 mt-1">âœ“</span>
                                                <span>Available to 50+ countries</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <span className="text-cyan-200 mt-1">âœ“</span>
                                                <span>Delivery in 7-21 business days</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <span className="text-cyan-200 mt-1">âœ“</span>
                                                <span>All duties & taxes calculated at checkout</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <span className="text-cyan-200 mt-1">âœ“</span>
                                                <span>No surprise fees upon delivery</span>
                                            </li>
                                        </ul>
                                    </div>

                                    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">
                                        <h4 className="font-bold text-lg mb-3">Shipping Rates by Region</h4>
                                        <div className="space-y-2 text-sm">
                                            <div className="flex justify-between py-2 border-b border-white/20">
                                                <span>Canada</span>
                                                <span className="font-bold">$12.99</span>
                                            </div>
                                            <div className="flex justify-between py-2 border-b border-white/20">
                                                <span>Europe</span>
                                                <span className="font-bold">$19.99</span>
                                            </div>
                                            <div className="flex justify-between py-2 border-b border-white/20">
                                                <span>Asia-Pacific</span>
                                                <span className="font-bold">$24.99</span>
                                            </div>
                                            <div className="flex justify-between py-2">
                                                <span>Rest of World</span>
                                                <span className="font-bold">$29.99</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Order Processing */}
                    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
                        <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-8 text-center">Order Processing Timeline</h2>

                        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-800 p-8 md:p-12">
                            <div className="space-y-8">
                                <div className="flex gap-6">
                                    <div className="flex flex-col items-center">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center text-white font-bold shadow-lg">
                                            1
                                        </div>
                                        <div className="w-1 h-full bg-purple-200 dark:bg-purple-900 mt-2"></div>
                                    </div>
                                    <div className="flex-1 pb-8">
                                        <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-2">Order Placed</h3>
                                        <p className="text-gray-600 dark:text-gray-400">You'll receive an order confirmation email immediately with your order number and details.</p>
                                    </div>
                                </div>

                                <div className="flex gap-6">
                                    <div className="flex flex-col items-center">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center text-white font-bold shadow-lg">
                                            2
                                        </div>
                                        <div className="w-1 h-full bg-purple-200 dark:bg-purple-900 mt-2"></div>
                                    </div>
                                    <div className="flex-1 pb-8">
                                        <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-2">Processing (1-2 Business Days)</h3>
                                        <p className="text-gray-600 dark:text-gray-400">Your items are being picked, packed, and quality checked at our fulfillment center.</p>
                                    </div>
                                </div>

                                <div className="flex gap-6">
                                    <div className="flex flex-col items-center">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center text-white font-bold shadow-lg">
                                            3
                                        </div>
                                        <div className="w-1 h-full bg-purple-200 dark:bg-purple-900 mt-2"></div>
                                    </div>
                                    <div className="flex-1 pb-8">
                                        <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-2">Shipped</h3>
                                        <p className="text-gray-600 dark:text-gray-400">Your order is on its way! You'll receive a tracking number to monitor your delivery.</p>
                                    </div>
                                </div>

                                <div className="flex gap-6">
                                    <div className="flex flex-col items-center">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white font-bold shadow-lg">
                                            âœ“
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-2">Delivered</h3>
                                        <p className="text-gray-600 dark:text-gray-400">Enjoy your premium Cartella purchase! Don't forget to leave a review.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Additional Info */}
                    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 p-8">
                                <h3 className="font-bold text-2xl text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                    <span>ðŸ“</span>
                                    Order Tracking
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-4">
                                    Track your order anytime using the tracking number sent to your email. You can also view real-time updates in your account dashboard.
                                </p>
                                <Link href="/account/orders" className="text-purple-600 dark:text-purple-400 font-bold hover:underline">
                                    Track Your Order â†’
                                </Link>
                            </div>

                            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 p-8">
                                <h3 className="font-bold text-2xl text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                    <span>ðŸ“¦</span>
                                    Packaging
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-4">
                                    All orders are carefully packed in eco-friendly materials to ensure your items arrive in perfect condition. We use recyclable packaging whenever possible.
                                </p>
                                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-sm font-bold">
                                    â™»ï¸ Eco-Friendly
                                </span>
                            </div>
                        </div>
                    </section>

                    {/* CTA Section */}
                    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
                        <div className="bg-gradient-to-r from-purple-600 via-violet-600 to-purple-700 rounded-3xl shadow-2xl p-8 md:p-12 text-white relative overflow-hidden text-center">
                            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48"></div>

                            <div className="relative z-10">
                                <h2 className="text-3xl md:text-4xl font-black mb-4">Questions About Shipping?</h2>
                                <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
                                    Our customer support team is available 24/7 to help with any shipping inquiries.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <Link
                                        href="/contact"
                                        className="px-8 py-4 rounded-xl bg-white text-purple-600 font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
                                    >
                                        Contact Support
                                    </Link>
                                    <Link
                                        href="/faq"
                                        className="px-8 py-4 rounded-xl border-2 border-white text-white font-bold hover:bg-white/10 transition-all"
                                    >
                                        View FAQs
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </section>
                </main>
            </div>
        </ProtectedRoute>
    );
}

