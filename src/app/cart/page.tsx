'use client';

import { Metadata } from 'next';
import { ShoppingCart, X, Plus, Minus, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/ui/Navbar';
import Button from '@/components/ui/Button';
import { useCart } from '@/contexts/CartContext';

export default function CartPage() {
    const { cart, clearCart, getCartCount, getCartTotal, removeFromCart, updateQuantity } = useCart();
    const cartCount = getCartCount();
    const cartTotal = getCartTotal();

    // INR pricing calculations
    const freeShippingThreshold = 8000; // ₹8000 for free shipping
    const shippingCost = 80; // ₹80 shipping
    const shipping = cartTotal > freeShippingThreshold ? 0 : shippingCost;
    const gst = cartTotal * 0.18; // 18% GST for India
    const total = cartTotal + shipping + gst;

    const getCategoryEmoji = (name: string) => {
        if (name.includes('Headphone')) return '🎧';
        if (name.includes('Wallet')) return '👛';
        if (name.includes('Watch')) return '⌚';
        if (name.includes('Sunglasses')) return '🕶️';
        if (name.includes('Diffuser')) return '🏠';
        if (name.includes('Skincare')) return '💄';
        if (name.includes('Yoga')) return '⚽';
        if (name.includes('Book')) return '📚';
        return '🛍️';
    };

    if (cart.length === 0) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-purple-50/50 via-white to-amber-50/30 dark:from-gray-950 dark:via-purple-950/10 dark:to-gray-950">
                <Navbar />

                <main className="pt-24 pb-16">
                    <div className="max-w-lg mx-auto px-4 text-center">
                        <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 flex items-center justify-center">
                            <ShoppingCart size={60} className="text-purple-600 dark:text-purple-400" />
                        </div>
                        <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-4">Your cart is empty</h1>
                        <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
                            Looks like you haven't added any items to your cart yet.
                        </p>
                        <Link href="/shop">
                            <Button size="lg" className="bg-gradient-premium hover:opacity-90 shadow-lg shadow-purple-500/30 flex items-center gap-2 mx-auto">
                                <ArrowLeft size={20} />
                                Continue Shopping
                            </Button>
                        </Link>
                    </div>
                </main>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50/50 via-white to-amber-50/30 dark:from-gray-950 dark:via-purple-950/10 dark:to-gray-950">
            <Navbar />

            <main className="pt-24 pb-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-2">Shopping Cart</h1>
                    <p className="text-gray-600 dark:text-gray-400 mb-8">
                        {cartCount} item{cartCount !== 1 ? 's' : ''} in your cart
                    </p>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Cart Items */}
                        <div className="lg:col-span-2">
                            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800">
                                {/* Header */}
                                <div className="hidden md:grid grid-cols-12 gap-4 p-6 border-b border-gray-100 dark:border-gray-800 text-sm font-bold text-gray-500 dark:text-gray-400">
                                    <div className="col-span-6">Product</div>
                                    <div className="col-span-2 text-center">Price</div>
                                    <div className="col-span-2 text-center">Quantity</div>
                                    <div className="col-span-2 text-center">Total</div>
                                </div>

                                {/* Cart Items */}
                                <div className="divide-y divide-gray-100 dark:border-gray-800">
                                    {cart.map((item) => {
                                        const itemTotal = item.price * item.quantity;

                                        return (
                                            <div key={item.id} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                                <div className="flex flex-col md:flex-row md:items-center gap-4">
                                                    {/* Product Image and Info */}
                                                    <div className="flex flex-1 items-center gap-4">
                                                        <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 flex items-center justify-center flex-shrink-0 shadow-md">
                                                            <span className="text-4xl">{getCategoryEmoji(item.name)}</span>
                                                        </div>

                                                        <div className="flex-1">
                                                            <h3 className="font-bold text-gray-900 dark:text-white mb-1">{item.name}</h3>
                                                            <p className="text-sm text-gray-500 dark:text-gray-400">Item #{item.productId}</p>
                                                        </div>
                                                    </div>

                                                    {/* Price */}
                                                    <div className="md:w-32 text-center">
                                                        <div className="text-lg font-bold text-gray-900 dark:text-white">
                                                            ₹{item.price.toLocaleString('en-IN')}
                                                        </div>
                                                        <div className="text-sm text-gray-500 dark:text-gray-400 md:hidden">Price</div>
                                                    </div>

                                                    {/* Quantity */}
                                                    <div className="md:w-40">
                                                        <div className="flex items-center justify-center gap-2">
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                                disabled={item.quantity <= 1}
                                                                className="w-8 h-8 p-0 hover:bg-purple-100 dark:hover:bg-purple-900/20"
                                                            >
                                                                <Minus size={16} />
                                                            </Button>

                                                            <span className="w-12 text-center font-bold text-lg">{item.quantity}</span>

                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                                disabled={item.quantity >= item.maxStock}
                                                                className="w-8 h-8 p-0 hover:bg-purple-100 dark:hover:bg-purple-900/20"
                                                            >
                                                                <Plus size={16} />
                                                            </Button>
                                                        </div>
                                                        <div className="text-sm text-gray-500 dark:text-gray-400 text-center mt-1 md:hidden">Quantity</div>
                                                    </div>

                                                    {/* Total */}
                                                    <div className="md:w-32 text-center">
                                                        <div className="text-lg font-black text-gradient-purple">
                                                            ₹{itemTotal.toLocaleString('en-IN')}
                                                        </div>
                                                        <div className="text-sm text-gray-500 dark:text-gray-400 md:hidden">Total</div>
                                                    </div>

                                                    {/* Remove */}
                                                    <div className="md:w-20 text-center">
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() => removeFromCart(item.id)}
                                                            className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                                                        >
                                                            <X size={20} />
                                                        </Button>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Actions */}
                                <div className="p-6 border-t border-gray-100 dark:border-gray-800">
                                    <div className="flex flex-wrap justify-between items-center gap-4">
                                        <Link href="/shop">
                                            <Button variant="outline" className="flex items-center gap-2 border-purple-300 dark:border-purple-700">
                                                <ArrowLeft size={16} />
                                                Continue Shopping
                                            </Button>
                                        </Link>
                                        <Button
                                            variant="ghost"
                                            onClick={clearCart}
                                            className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                                        >
                                            Clear Cart
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 p-6 sticky top-24">
                                <h2 className="text-2xl font-black mb-6 text-gray-900 dark:text-white">Order Summary</h2>

                                <div className="space-y-4 mb-6">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">Subtotal ({cartCount} items)</span>
                                        <span className="font-bold text-gray-900 dark:text-white">₹{cartTotal.toLocaleString('en-IN')}</span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">Shipping</span>
                                        <span className="font-bold">
                                            {shipping === 0 ? (
                                                <span className="text-green-600 dark:text-green-400">Free</span>
                                            ) : (
                                                <span className="text-gray-900 dark:text-white">₹{shipping.toLocaleString('en-IN')}</span>
                                            )}
                                        </span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">GST (18%)</span>
                                        <span className="font-bold text-gray-900 dark:text-white">₹{gst.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                                    </div>

                                    {cartTotal < freeShippingThreshold && (
                                        <div className="text-sm text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 p-3 rounded-lg font-medium">
                                            Add ₹{(freeShippingThreshold - cartTotal).toLocaleString('en-IN')} more for free shipping!
                                        </div>
                                    )}
                                </div>

                                <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mb-6">
                                    <div className="flex justify-between text-xl font-black">
                                        <span className="text-gray-900 dark:text-white">Total</span>
                                        <span className="text-gradient-purple">₹{total.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                                    </div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Including GST and shipping</p>
                                </div>

                                <Link href="/checkout">
                                    <Button size="lg" fullWidth className="bg-gradient-premium hover:opacity-90 shadow-lg shadow-purple-500/30 mb-4 font-bold">
                                        Proceed to Checkout
                                    </Button>
                                </Link>

                                <div className="text-sm text-gray-500 dark:text-gray-400 text-center">
                                    <p>Free returns • 2-year warranty • Secure checkout</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
