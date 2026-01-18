'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { ShoppingBag, Star, TrendingUp, Sparkles } from 'lucide-react';
import { useOrders } from '@/contexts/OrderContext';
import Link from 'next/link';

export default function WelcomeBanner() {
    const { user } = useAuth();
    const { getTotalOrders, getTotalSavings } = useOrders();
    const [greeting, setGreeting] = useState('');

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour >= 5 && hour < 12) setGreeting('Good Morning');
        else if (hour >= 12 && hour < 17) setGreeting('Good Afternoon');
        else if (hour >= 17 && hour < 22) setGreeting('Good Evening');
        else setGreeting('Good Night');
    }, []);

    const containerVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                staggerChildren: 0.1,
                ease: [0.21, 0.47, 0.32, 0.98] as any
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <motion.section
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="mb-12"
        >
            <div className="bg-white/40 dark:bg-gray-900/40 backdrop-blur-3xl rounded-[3rem] p-8 md:p-12 border border-white/20 dark:border-gray-800/50 shadow-2xl relative overflow-hidden group hover:border-primary/20 transition-all duration-700">
                {/* Dynamic Background Effects */}
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.1, 0.2, 0.1],
                        x: [0, 50, 0],
                        y: [0, -30, 0]
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-24 -right-24 w-96 h-96 bg-primary/20 rounded-full blur-[120px]"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.1, 0.2, 0.1],
                        x: [0, -40, 0],
                        y: [0, 40, 0]
                    }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                    className="absolute -bottom-24 -left-24 w-96 h-96 bg-secondary/30 rounded-full blur-[120px]"
                />

                <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
                    <div className="space-y-8 max-w-2xl text-center lg:text-left">
                        <motion.div
                            variants={itemVariants}
                            className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-secondary/80 dark:bg-primary/20 text-primary dark:text-primary-foreground text-[10px] font-black uppercase tracking-[0.2em] border border-primary/20 shadow-sm"
                        >
                            <Sparkles className="animate-pulse" size={14} />
                            <span>Premium Membership Active</span>
                        </motion.div>

                        <motion.h1
                            variants={itemVariants}
                            className="text-4xl sm:text-5xl md:text-7xl font-black leading-[0.9] tracking-tighter text-gray-900 dark:text-white"
                        >
                            {greeting}, <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#c05d4a] to-primary-dark">
                                {user?.displayName?.split(' ')[0] || 'Guest'}
                            </span>
                        </motion.h1>

                        <motion.p
                            variants={itemVariants}
                            className="text-xl md:text-2xl text-gray-500 dark:text-gray-400 font-medium leading-relaxed max-w-xl"
                        >
                            Welcome back to your curated space. We've handpicked new treasures that align with your aesthetic.
                        </motion.p>

                        <motion.div
                            variants={itemVariants}
                            className="flex flex-wrap gap-5 pt-4 justify-center lg:justify-start"
                        >
                            <Link href="/deals">
                                <button className="group relative px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-2xl font-black hover:scale-105 active:scale-95 transition-all shadow-[0_20px_40px_rgba(0,0,0,0.1)] flex items-center gap-3">
                                    <TrendingUp size={20} className="group-hover:rotate-12 transition-transform" />
                                    Your Offers
                                    <div className="absolute -top-2 -right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center text-[10px] text-white animate-bounce">
                                        3
                                    </div>
                                </button>
                            </Link>
                            <Link href="/new-arrivals">
                                <button className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-100 dark:border-gray-700 rounded-2xl font-black hover:bg-gray-50 dark:hover:bg-gray-700 transition-all flex items-center gap-3 active:scale-95 shadow-sm">
                                    <ShoppingBag size={20} />
                                    New Drops
                                </button>
                            </Link>
                        </motion.div>
                    </div>

                    {/* Stats Dashboard */}
                    <motion.div
                        variants={itemVariants}
                        className="w-full lg:w-auto"
                    >
                        <div className="grid grid-cols-2 gap-6">
                            {[
                                {
                                    icon: ShoppingBag,
                                    label: 'Orders',
                                    value: getTotalOrders().toString().padStart(2, '0'),
                                    color: 'bg-primary/10 text-primary'
                                },
                                {
                                    icon: TrendingUp,
                                    label: 'Savings',
                                    value: `₹${(getTotalSavings() / 1000).toFixed(1)}k`,
                                    color: 'bg-green-500/10 text-green-600'
                                }
                            ].map((stat, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ y: -5, scale: 1.02 }}
                                    className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-white dark:border-gray-700/50 rounded-[2rem] p-8 flex flex-col items-center gap-4 shadow-xl shadow-black/5"
                                >
                                    <div className={`p-4 rounded-2xl ${stat.color} transition-transform`}>
                                        <stat.icon size={28} />
                                    </div>
                                    <div className="text-center">
                                        <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1">{stat.label}</p>
                                        <p className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter">{stat.value}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
}
