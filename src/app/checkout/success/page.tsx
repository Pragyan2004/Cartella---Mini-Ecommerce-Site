'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/ui/Navbar';
import Button from '@/components/ui/Button';
import { Check, ArrowRight, Download } from 'lucide-react';
import { Suspense } from 'react';

function SuccessContent() {
    const searchParams = useSearchParams();
    const orderId = searchParams.get('orderId') || '12345';
    const amount = searchParams.get('amount') || '0';

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 font-sans text-gray-900 dark:text-white">
            <Navbar />

            <main className="pt-32 pb-16 flex flex-col items-center justify-center min-h-[80vh] px-4">

                <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 md:p-12 shadow-2xl max-w-lg w-full text-center relative overflow-hidden animate-scaleIn">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 to-emerald-600"></div>

                    <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Check size={48} className="text-green-600 dark:text-green-400" />
                    </div>

                    <h1 className="text-3xl font-black mb-2 text-gray-900 dark:text-white">Order Successful!</h1>
                    <p className="text-gray-500 dark:text-gray-400 mb-8">
                        Thank you for your purchase. Your order has been confirmed.
                    </p>

                    <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 mb-8 text-left space-y-3">
                        <div className="flex justify-between">
                            <span className="text-gray-500">Order ID</span>
                            <span className="font-mono font-bold">#{orderId}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Date</span>
                            <span className="font-medium">{new Date().toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between pt-3 border-t border-gray-200 dark:border-gray-700">
                            <span className="font-bold">Total Amount</span>
                            <span className="font-black text-purple-600 text-lg">₹{parseFloat(amount).toLocaleString('en-IN')}</span>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <Link href="/products">
                            <Button size="lg" fullWidth className="bg-gradient-premium shadow-lg font-bold flex items-center justify-center gap-2">
                                Continue Shopping <ArrowRight size={20} />
                            </Button>
                        </Link>

                        <Button variant="ghost" fullWidth className="flex items-center justify-center gap-2 text-gray-500">
                            <Download size={18} /> Download Invoice
                        </Button>
                    </div>
                </div>

                <p className="mt-8 text-gray-500 text-sm max-w-xs text-center">
                    A confirmation email has been sent to your registered email address.
                </p>

            </main>
        </div>
    );
}

export default function SuccessPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SuccessContent />
        </Suspense>
    );
}
