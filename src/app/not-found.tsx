import Link from 'next/link';
import { Home, Search } from 'lucide-react';
import Navbar from '@/components/ui/Navbar';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 font-sans flex flex-col">
            <Navbar />

            <main className="flex-grow flex items-center justify-center p-4">
                <div className="text-center max-w-lg mx-auto">
                    <div className="w-24 h-24 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                        <span className="text-4xl">🕵️</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-black mb-4 text-gray-900 dark:text-white">
                        Page Not Found
                    </h1>

                    <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                    </p>

                    <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 mb-8 text-left">
                        <h3 className="font-bold mb-2 flex items-center gap-2">
                            <Search size={18} /> Recommendation:
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            1. Check the URL for typos.<br />
                            2. Use the navigation menu to browse categories.<br />
                            3. Search for the product directly.
                        </p>
                    </div>

                    <Link href="/">
                        <button className="px-8 py-3 bg-gradient-premium text-white font-bold rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2 mx-auto shadow-lg">
                            <Home size={20} />
                            Back to Home
                        </button>
                    </Link>
                </div>
            </main>
        </div>
    );
}
