'use client';

import { useEffect } from 'react';
import { AlertCircle, RefreshCw, Home, MessageSquare } from 'lucide-react';
import Navbar from '@/components/ui/Navbar';
import Link from 'next/link';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error('Application Error:', error);
    }, [error]);

    const getRecommendation = (message: string) => {
        const lowerMsg = message.toLowerCase();
        if (lowerMsg.includes('fetch') || lowerMsg.includes('network') || lowerMsg.includes('connection')) {
            return "Please check your internet connection and try again.";
        }
        if (lowerMsg.includes('auth') || lowerMsg.includes('permission') || lowerMsg.includes('access')) {
            return "You might need to sign in again or do not have permission to view this page.";
        }
        if (lowerMsg.includes('timeout')) {
            return "The server took too long to respond. Please refresh the page.";
        }
        return "This seems to be a temporary glitch. Try reloading the page.";
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 font-sans flex flex-col">
            <Navbar />

            <main className="flex-grow flex items-center justify-center p-4 pt-24">
                <div className="text-center max-w-lg mx-auto">
                    <div className="w-24 h-24 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                        <AlertCircle className="text-red-600 dark:text-red-400" size={48} />
                    </div>

                    <h1 className="text-3xl md:text-4xl font-black mb-4 text-gray-900 dark:text-white">
                        Something Went Wrong
                    </h1>

                    <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-6">
                        <p className="font-mono text-sm text-red-700 dark:text-red-300 break-words">
                            {error.message || "An unexpected error occurred"}
                        </p>
                    </div>

                    <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 mb-8 text-left">
                        <h3 className="font-bold mb-3 flex items-center gap-2 text-purple-600 dark:text-purple-400">
                            <MessageSquare size={18} /> Recommended Solution:
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                            {getRecommendation(error.message)}
                        </p>
                        <div className="text-sm text-gray-400 italic">
                            Error Code: {error.digest || 'UNKNOWN'}
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={() => reset()}
                            className="px-8 py-3 bg-gradient-premium text-white font-bold rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-lg"
                        >
                            <RefreshCw size={20} />
                            Try Again
                        </button>

                        <Link href="/">
                            <button className="px-8 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center justify-center gap-2">
                                <Home size={20} />
                                Go Home
                            </button>
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}
