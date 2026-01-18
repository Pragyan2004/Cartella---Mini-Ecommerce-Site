'use client';

import { useState, useEffect } from 'react';
import { Timer } from 'lucide-react';

export default function DealsBannerTimer() {
    const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const calculateTimeLeft = () => {
            const now = new Date();
            const target = new Date();
            target.setHours(24, 0, 0, 0); // Next Midnight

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

        setTimeLeft(calculateTimeLeft());

        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    if (!mounted) {
        // Render static placeholder to prevent layout shift, or null
        return (
            <div className="bg-gradient-to-r from-red-500 to-pink-600 rounded-3xl p-6 mb-12 text-white flex flex-col md:flex-row items-center justify-between shadow-xl opacity-0">
                {/* Invisible placeholder */}
            </div>
        );
    }

    return (
        <div className="bg-gradient-to-r from-red-500 to-pink-600 rounded-3xl p-6 mb-12 text-white flex flex-col md:flex-row items-center justify-between shadow-xl animate-fadeIn">
            <div className="flex items-center gap-4 mb-4 md:mb-0">
                <div className="bg-white/20 p-3 rounded-full animate-pulse">
                    <Timer size={32} />
                </div>
                <div>
                    <h3 className="text-xl font-bold">Flash Sale Ends In:</h3>
                    <p className="text-red-100">Don't miss out on extra 50% off select items</p>
                </div>
            </div>
            <div className="flex gap-4 font-black text-2xl md:text-4xl">
                <div className="bg-black/20 rounded-xl px-4 py-2 backdrop-blur-sm min-w-[80px] text-center">
                    {timeLeft.hours.toString().padStart(2, '0')}<span className="text-sm font-normal block text-center opacity-80">hrs</span>
                </div>
                <div className="bg-black/20 rounded-xl px-4 py-2 backdrop-blur-sm min-w-[80px] text-center">
                    {timeLeft.minutes.toString().padStart(2, '0')}<span className="text-sm font-normal block text-center opacity-80">mins</span>
                </div>
                <div className="bg-black/20 rounded-xl px-4 py-2 backdrop-blur-sm min-w-[80px] text-center">
                    {timeLeft.seconds.toString().padStart(2, '0')}<span className="text-sm font-normal block text-center opacity-80">secs</span>
                </div>
            </div>
        </div>
    );
}
