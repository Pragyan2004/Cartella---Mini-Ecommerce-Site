'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/contexts/CartContext';
import { useOrders } from '@/contexts/OrderContext';
import Navbar from '@/components/ui/Navbar';
import Button from '@/components/ui/Button';
import { CreditCard, Truck, ShieldCheck, Lock, Smartphone, CheckCircle } from 'lucide-react';

export default function CheckoutPage() {
    const router = useRouter();
    const { cart, getCartTotal, clearCart } = useCart();
    const { addOrder } = useOrders();
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);
    const [step, setStep] = useState(1); // 1: Shipping, 2: Payment
    const [paymentMethod, setPaymentMethod] = useState('card');

    // Form States
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        address: '',
        city: '',
        zip: '',
        cardNumber: '',
        expiry: '',
        cvv: '',
        upiId: '',
    });

    const cartTotal = getCartTotal();
    const shipping = cartTotal > 8000 ? 0 : 80;
    const gst = cartTotal * 0.18;
    const total = cartTotal + shipping + gst;

    useEffect(() => {
        // Check if cart is empty, redirect if so
        if (cart.length === 0) {
            router.push('/cart');
        } else {
            setLoading(false);
        }
    }, [cart, router]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePayment = async (e: React.FormEvent) => {
        e.preventDefault();
        setProcessing(true);

        // Simulate Payment Gateway processing time
        await new Promise(resolve => setTimeout(resolve, 2500));

        // Calculate total savings for this order
        const totalSavings = cart.reduce((acc, item) => {
            const savings = (item.originalPrice || item.price) - item.price;
            return acc + (savings * item.quantity);
        }, 0);

        // Record the order
        addOrder(cart, total, totalSavings);

        // Success flow
        clearCart();
        router.push(`/checkout/success?orderId=${Math.floor(Math.random() * 1000000)}&amount=${total}`);
    };

    if (loading) return null;

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 font-sans text-gray-900 dark:text-white pb-16">
            <Navbar />

            <main className="pt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-black mb-8 flex items-center gap-3">
                    <Lock className="text-purple-600" />
                    Secure Checkout
                </h1>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Form Area */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* Step 1: Shipping */}
                        <div className={`bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg border-2 transition-colors ${step === 1 ? 'border-purple-600' : 'border-transparent'}`}>
                            <div className="flex items-center gap-4 mb-6">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${step === 1 ? 'bg-purple-600 text-white' : 'bg-green-500 text-white'}`}>
                                    {step > 1 ? <CheckCircle /> : '1'}
                                </div>
                                <h2 className="text-xl font-bold">Shipping Information</h2>
                            </div>

                            {step === 1 && (
                                <form id="shipping-form" className="space-y-4" onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-bold mb-1">First Name</label>
                                            <input
                                                required
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleInputChange}
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 outline-none"
                                                placeholder="John"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold mb-1">Last Name</label>
                                            <input
                                                required
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleInputChange}
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 outline-none"
                                                placeholder="Doe"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold mb-1">Email Address</label>
                                        <input
                                            required type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 outline-none"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold mb-1">Street Address</label>
                                        <input
                                            required
                                            name="address"
                                            value={formData.address}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 outline-none"
                                            placeholder="123 Luxury Lane"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-bold mb-1">City</label>
                                            <input
                                                required
                                                name="city"
                                                value={formData.city}
                                                onChange={handleInputChange}
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 outline-none"
                                                placeholder="Mumbai"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold mb-1">ZIP / Postal Code</label>
                                            <input
                                                required
                                                name="zip"
                                                value={formData.zip}
                                                onChange={handleInputChange}
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 outline-none"
                                                placeholder="400001"
                                            />
                                        </div>
                                    </div>
                                    <div className="pt-4">
                                        <Button type="submit" fullWidth size="lg" className="bg-gradient-premium shadow-lg font-bold">
                                            Continue to Payment
                                        </Button>
                                    </div>
                                </form>
                            )}
                        </div>

                        {/* Step 2: Payment */}
                        <div className={`bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg border-2 transition-colors ${step === 2 ? 'border-purple-600' : 'border-transparent'}`}>
                            <div className="flex items-center gap-4 mb-6">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${step === 2 ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                                    2
                                </div>
                                <h2 className="text-xl font-bold">Payment Method</h2>
                            </div>

                            {step === 2 && (
                                <div className="animate-fadeIn">
                                    {/* Payment Method Tabs */}
                                    <div className="flex gap-4 mb-6">
                                        <button
                                            onClick={() => setPaymentMethod('card')}
                                            className={`flex-1 py-3 rounded-xl border-2 font-bold flex items-center justify-center gap-2 transition-all ${paymentMethod === 'card' ? 'border-purple-600 bg-purple-50 dark:bg-purple-900/20 text-purple-600' : 'border-gray-200 dark:border-gray-700 hover:border-purple-300'}`}
                                        >
                                            <CreditCard size={20} /> Card
                                        </button>
                                        <button
                                            onClick={() => setPaymentMethod('upi')}
                                            className={`flex-1 py-3 rounded-xl border-2 font-bold flex items-center justify-center gap-2 transition-all ${paymentMethod === 'upi' ? 'border-purple-600 bg-purple-50 dark:bg-purple-900/20 text-purple-600' : 'border-gray-200 dark:border-gray-700 hover:border-purple-300'}`}
                                        >
                                            <Smartphone size={20} /> UPI
                                        </button>
                                    </div>

                                    <form onSubmit={handlePayment} className="space-y-4">
                                        {paymentMethod === 'card' ? (
                                            <>
                                                <div>
                                                    <label className="block text-sm font-bold mb-1">Card Number</label>
                                                    <input
                                                        required
                                                        name="cardNumber"
                                                        maxLength={19}
                                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 outline-none font-mono"
                                                        placeholder="0000 0000 0000 0000"
                                                    />
                                                </div>
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div>
                                                        <label className="block text-sm font-bold mb-1">Expiry Date</label>
                                                        <input
                                                            required
                                                            name="expiry"
                                                            maxLength={5}
                                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 outline-none font-mono"
                                                            placeholder="MM/YY"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm font-bold mb-1">CVV</label>
                                                        <input
                                                            required
                                                            type="password"
                                                            name="cvv"
                                                            maxLength={3}
                                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 outline-none font-mono"
                                                            placeholder="123"
                                                        />
                                                    </div>
                                                </div>
                                            </>
                                        ) : (
                                            <div>
                                                <label className="block text-sm font-bold mb-1">UPI ID</label>
                                                <input
                                                    required
                                                    name="upiId"
                                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 outline-none"
                                                    placeholder="username@okaxis"
                                                />
                                                <p className="text-xs text-gray-500 mt-2">Open your UPI app to approve the request after clicking Pay.</p>
                                            </div>
                                        )}

                                        <div className="pt-6">
                                            <Button
                                                type="submit"
                                                fullWidth
                                                size="lg"
                                                className="bg-gradient-premium shadow-lg font-bold h-14 relative overflow-hidden"
                                                disabled={processing}
                                            >
                                                {processing ? (
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                                        Processing Payment...
                                                    </div>
                                                ) : (
                                                    `Pay ₹${total.toLocaleString('en-IN')}`
                                                )}
                                            </Button>
                                            <div className="flex items-center justify-center gap-2 mt-4 text-xs text-gray-500">
                                                <ShieldCheck size={14} className="text-green-500" />
                                                SSL Encrypted & Secure Transaction
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sidebar: Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 p-6 sticky top-24">
                            <h3 className="font-black text-xl mb-4">Order Summary</h3>

                            <div className="flex flex-col gap-4 mb-6 max-h-80 overflow-y-auto pr-2">
                                {cart.map(item => (
                                    <div key={item.id} className="flex gap-3">
                                        <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                                            🛍️
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-sm line-clamp-1">{item.name}</h4>
                                            <div className="text-xs text-gray-500">Qty: {item.quantity}</div>
                                            <div className="text-sm font-bold text-purple-600">₹{(item.price * item.quantity).toLocaleString('en-IN')}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-3 pt-4 border-t border-gray-100 dark:border-gray-800">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                                    <span className="font-medium">₹{cartTotal.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600 dark:text-gray-400">Shipping</span>
                                    <span className="font-medium">{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600 dark:text-gray-400">GST (18%)</span>
                                    <span className="font-medium">₹{gst.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="flex justify-between text-xl font-black pt-2 border-t border-dashed border-gray-200">
                                    <span>Total</span>
                                    <span className="text-gradient-purple">₹{total.toLocaleString('en-IN')}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
