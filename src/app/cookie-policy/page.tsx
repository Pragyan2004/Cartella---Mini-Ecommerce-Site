import { Metadata } from 'next';
import Navbar from '@/components/ui/Navbar';
import { Cookie } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Cookie Policy | cartella',
    description: 'How we use cookies.',
};

export default function CookiePolicyPage() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 font-sans">
            <Navbar />

            <main className="pt-24 pb-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6">
                    <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-8 text-center flex items-center justify-center gap-4">
                        <Cookie className="text-amber-500" size={48} />
                        Cookie Policy
                    </h1>

                    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 p-8 space-y-6 text-gray-600 dark:text-gray-400">
                        <p>Last updated: January 2026</p>

                        <p>
                            This Cookie Policy explains what cookies are and how Cartella uses them.
                        </p>

                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-6">What are cookies?</h3>
                        <p>
                            Cookies are small text files that are sent to your web browser by a website you visit. A cookie file is stored in your web browser and allows the Service or a third-party to recognize you and make your next visit easier and the Service more useful to you.
                        </p>

                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-6">How Cartella uses cookies</h3>
                        <p>
                            When you use and access the Service, we may place a number of cookies files in your web browser. We use cookies for the following purposes:
                        </p>
                        <ul className="list-disc list-inside space-y-2 pl-4">
                            <li>To enable certain functions of the Service (e.g. Shopping Cart).</li>
                            <li>To provide analytics.</li>
                            <li>To store your preferences (e.g. Dark Mode).</li>
                            <li>To enable advertisements delivery, including behavioral advertising.</li>
                        </ul>

                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-6">Contact Us</h3>
                        <p>
                            If you have any questions about this Cookie Policy, please contact us at support@cartella.com.
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
}

