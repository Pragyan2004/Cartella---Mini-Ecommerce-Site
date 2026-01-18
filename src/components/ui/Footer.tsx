'use client';

import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function Footer() {
    const pathname = usePathname();
    const isAuthPage = pathname === '/auth/login' || pathname === '/auth/signup';

    if (isAuthPage) return null;

    return (
        <footer className="bg-gray-50 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Column */}
                    <div className="space-y-4">
                        <Link href="/" className="text-2xl bg-gradient-premium bg-clip-text text-transparent">
                            Cartella
                        </Link>
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                            Your premier destination for curated luxury goods. We bring quality, style, and authenticity directly to your doorstep.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="p-2 bg-white dark:bg-gray-900 rounded-full shadow hover:text-purple-600 transition-colors">
                                <Facebook size={18} />
                            </Link>
                            <Link href="#" className="p-2 bg-white dark:bg-gray-900 rounded-full shadow hover:text-purple-600 transition-colors">
                                <Twitter size={18} />
                            </Link>
                            <Link href="#" className="p-2 bg-white dark:bg-gray-900 rounded-full shadow hover:text-purple-600 transition-colors">
                                <Instagram size={18} />
                            </Link>
                            <Link href="#" className="p-2 bg-white dark:bg-gray-900 rounded-full shadow hover:text-purple-600 transition-colors">
                                <Linkedin size={18} />
                            </Link>
                        </div>
                    </div>

                    {/* Shop Column */}
                    <div>
                        <h3 className="font-bold text-gray-900 dark:text-white mb-4">Shop</h3>
                        <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                            <li><Link href="/products" className="hover:text-purple-600 transition-colors">All Products</Link></li>
                            <li><Link href="/new-arrivals" className="hover:text-purple-600 transition-colors">New Arrivals</Link></li>
                            <li><Link href="/deals" className="hover:text-purple-600 transition-colors">Hot Deals</Link></li>
                            <li><Link href="/categories/electronics" className="hover:text-purple-600 transition-colors">Electronics</Link></li>
                            <li><Link href="/categories/fashion" className="hover:text-purple-600 transition-colors">Fashion</Link></li>
                        </ul>
                    </div>

                    {/* Support Column */}
                    <div>
                        <h3 className="font-bold text-gray-900 dark:text-white mb-4">Support</h3>
                        <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                            <li><Link href="/contact" className="hover:text-purple-600 transition-colors">Contact Us</Link></li>
                            <li><Link href="/faq" className="hover:text-purple-600 transition-colors">FAQs</Link></li>
                            <li><Link href="/returns" className="hover:text-purple-600 transition-colors">Returns & Exchanges</Link></li>
                            <li><Link href="#" className="hover:text-purple-600 transition-colors">Track Order</Link></li>
                        </ul>
                    </div>

                    {/* Legal Column */}
                    <div>
                        <h3 className="font-bold text-gray-900 dark:text-white mb-4">Legal</h3>
                        <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                            <li><Link href="/privacy" className="hover:text-purple-600 transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="hover:text-purple-600 transition-colors">Terms of Service</Link></li>
                            <li><Link href="/cookie-policy" className="hover:text-purple-600 transition-colors">Cookie Policy</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                    <p>© 2026 Cartella. All rights reserved.</p>
                    <div className="flex items-center gap-1">
                        <span>Made with</span>
                        <Heart size={14} className="fill-red-500 text-red-500 animate-pulse" />
                        <span>by Cartella for User</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
