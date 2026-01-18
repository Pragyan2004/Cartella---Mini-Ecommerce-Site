'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function FlashSaleTimer() {
    const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const calculateTimeLeft = () => {
            const now = new Date();
            const target = new Date();
            target.setHours(24, 0, 0, 0); // Next Midnight

            // If already passed (unlikely with above logic, but safe check)
            if (now > target) {
                target.setDate(target.getDate() + 1);
            }

            const diff = target.getTime() - now.getTime();

            return {
                hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((diff / 1000 / 60) % 60),
                seconds: Math.floor((diff / 1000) % 60)
            };
        };

        // Initial set
        setTimeLeft(calculateTimeLeft());

        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    if (!mounted) return null; // Avoid hydration mismatch

    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-slideUp">
            <div className="bg-gradient-to-r from-red-500 via-orange-500 to-amber-500 rounded-3xl shadow-2xl p-8 md:p-12 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl -mr-32 -mt-32 animate-pulse"></div>

                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="max-w-xl text-center md:text-left">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-sm font-bold mb-4 animate-bounce">
                            ⚡ FLASH SALE LIVE
                        </div>

                        <h2 className="text-4xl md:text-5xl font-black mb-4 leading-tight">
                            Flash Sale Ends In:
                        </h2>
                        <p className="text-xl text-white/90 mb-6">
                            Don't miss out on extra <span className="font-black bg-white text-red-600 px-2 rounded">50% OFF</span> select items.
                        </p>

                        <Link href="/deals">
                            <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 shadow-xl font-bold px-8">
                                Shop The Sale
                            </Button>
                        </Link>
                    </div>

                    {/* Timer */}
                    <div className="flex gap-4 md:gap-6">
                        <div className="flex flex-col items-center">
                            <div className="w-20 h-20 md:w-24 md:h-24 bg-white/20 backdrop-blur-md rounded-2xl border border-white/30 flex items-center justify-center mb-2">
                                <span className="text-4xl md:text-5xl font-black font-mono">
                                    {timeLeft.hours.toString().padStart(2, '0')}
                                </span>
                            </div>
                            <span className="text-sm font-bold tracking-wider uppercase">Hrs</span>
                        </div>

                        <div className="flex items-center h-20 md:h-24 pb-2">
                            <span className="text-4xl font-black opacity-50">:</span>
                        </div>

                        <div className="flex flex-col items-center">
                            <div className="w-20 h-20 md:w-24 md:h-24 bg-white/20 backdrop-blur-md rounded-2xl border border-white/30 flex items-center justify-center mb-2">
                                <span className="text-4xl md:text-5xl font-black font-mono">
                                    {timeLeft.minutes.toString().padStart(2, '0')}
                                </span>
                            </div>
                            <span className="text-sm font-bold tracking-wider uppercase">Mins</span>
                        </div>

                        <div className="flex items-center h-20 md:h-24 pb-2">
                            <span className="text-4xl font-black opacity-50">:</span>
                        </div>

                        <div className="flex flex-col items-center">
                            <div className="w-20 h-20 md:w-24 md:h-24 bg-white text-red-600 rounded-2xl shadow-lg flex items-center justify-center mb-2 animate-pulse">
                                <span className="text-4xl md:text-5xl font-black font-mono">
                                    {timeLeft.seconds.toString().padStart(2, '0')}
                                </span>
                            </div>
                            <span className="text-sm font-bold tracking-wider uppercase">Secs</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
