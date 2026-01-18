import { Metadata } from 'next';
import Navbar from '@/components/ui/Navbar';
import { RefreshCw, CheckCircle, XCircle, FileText } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Returns & Refunds | Cartella',
    description: 'Our hassle-free return policy.',
};

export default function ReturnsPage() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 font-sans">
            <Navbar />

            <main className="pt-24 pb-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6">
                    <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-8 text-center">
                        Returns & Refunds
                    </h1>

                    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 p-8 space-y-8">
                        <section>
                            <h2 className="text-2xl font-bold flex items-center gap-3 mb-4 text-gray-900 dark:text-white">
                                <RefreshCw className="text-purple-600" />
                                30-Day Easy Returns
                            </h2>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                At Cartella, we want you to love your purchase. If you are not completely satisfied, you may return the item within 30 days of receiving it for a full refund or exchange. The item must be unused, in its original packaging, and in the same condition that you received it.
                            </p>
                        </section>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-xl">
                                <h3 className="font-bold text-green-800 dark:text-green-300 flex items-center gap-2 mb-2">
                                    <CheckCircle size={20} />
                                    Returnable Items
                                </h3>
                                <ul className="list-disc list-inside text-sm text-green-700 dark:text-green-400 space-y-1">
                                    <li>Clothing & Accessories (unworn)</li>
                                    <li>Electronics (unopened/defective)</li>
                                    <li>Home Decor (original condition)</li>
                                </ul>
                            </div>

                            <div className="bg-red-50 dark:bg-red-900/20 p-6 rounded-xl">
                                <h3 className="font-bold text-red-800 dark:text-red-300 flex items-center gap-2 mb-2">
                                    <XCircle size={20} />
                                    Non-Returnable Items
                                </h3>
                                <ul className="list-disc list-inside text-sm text-red-700 dark:text-red-400 space-y-1">
                                    <li>Perishable goods (food, flowers)</li>
                                    <li>Personal care items (opened)</li>
                                    <li>Gift cards & Downloadable software</li>
                                </ul>
                            </div>
                        </div>

                        <section>
                            <h2 className="text-2xl font-bold flex items-center gap-3 mb-4 text-gray-900 dark:text-white">
                                <FileText className="text-purple-600" />
                                How to Start a Return
                            </h2>
                            <ol className="list-decimal list-inside space-y-4 text-gray-600 dark:text-gray-400">
                                <li>Log in to your account and go to <strong>Order History</strong>.</li>
                                <li>Select the order and click <strong>Request Return</strong>.</li>
                                <li>Print the prepaid shipping label sent to your email.</li>
                                <li>Pack the item securely and drop it off at any authorized carrier location.</li>
                            </ol>
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
}

