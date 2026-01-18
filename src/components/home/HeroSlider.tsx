'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const slides = [
    {
        id: 1,
        title: 'Summer Collection 2026',
        subtitle: 'Experience elegance with our curated fashion lineup.',
        image: '/banners/fashion.png',
        link: '/products?category=fashion',
        buttonText: 'Shop Fashion',
        color: 'from-[#c05d4a]/40 to-black/60'
    },
    {
        id: 2,
        title: 'Next-Gen Electronics',
        subtitle: 'Future-ready gadgets for the tech-savvy individual.',
        image: '/banners/electronics.png',
        link: '/products?category=electronics',
        buttonText: 'Explore Tech',
        color: 'from-[#1a1a1a]/60 to-black/80'
    },
    {
        id: 3,
        title: 'Elevate Your Living Space',
        subtitle: 'Artisan furniture and decor for a premium home.',
        image: '/banners/home.png',
        link: '/products?category=home-living',
        buttonText: 'Decorate Now',
        color: 'from-[#d4a373]/40 to-black/60'
    },
    {
        id: 4,
        title: 'Discover Natural Radiance',
        subtitle: 'Premium beauty and skincare for your daily glow.',
        image: '/banners/beauty.png',
        link: '/products?category=beauty',
        buttonText: 'Shop Beauty',
        color: 'from-[#e2725b]/40 to-black/60'
    }
];

export default function HeroSlider() {
    const [current, setCurrent] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [direction, setDirection] = useState(0); // -1 for left, 1 for right

    const nextSlide = useCallback(() => {
        setDirection(1);
        setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, []);

    const prevSlide = () => {
        setDirection(-1);
        setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    };

    useEffect(() => {
        if (isPaused) return;

        const timer = setInterval(() => {
            nextSlide();
        }, 6000);

        return () => clearInterval(timer);
    }, [nextSlide, isPaused]);

    const slideVariants = {
        enter: (direction: number) => ({
            x: direction > 0 ? '100%' : '-100%',
            opacity: 0,
            scale: 1.1,
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
            scale: 1,
            transition: {
                x: { type: 'spring' as any, stiffness: 300, damping: 30 },
                opacity: { duration: 0.8 },
                scale: { duration: 1.2, ease: "easeOut" as any }
            }
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? '50%' : '-50%',
            opacity: 0,
            scale: 0.95,
            transition: {
                x: { type: 'spring' as any, stiffness: 300, damping: 30 },
                opacity: { duration: 0.5 }
            }
        })
    };

    return (
        <section
            className="relative h-[450px] md:h-[650px] w-full overflow-hidden rounded-[2.5rem] mb-12 group shadow-[0_20px_50px_rgba(0,0,0,0.1)]"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <AnimatePresence initial={false} custom={direction}>
                <motion.div
                    key={current}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="absolute inset-0 w-full h-full"
                >
                    {/* Background Image with Zoom Animation */}
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{
                            backgroundImage: `url(${slides[current].image})`,
                        }}
                    >
                        {/* Overlay Gradient */}
                        <div className={`absolute inset-0 bg-gradient-to-r ${slides[current].color} mix-blend-multiply opacity-90`} />
                        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" />
                    </div>

                    {/* Content */}
                    <div className="relative h-full flex flex-col justify-center px-8 md:px-20 text-white max-w-5xl">
                        <motion.div
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                        >
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-xs md:text-sm font-black tracking-[0.2em] uppercase mb-6">
                                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                Exclusive Reveal
                            </span>
                            <h2 className="text-3xl sm:text-5xl md:text-8xl font-black mb-6 leading-[0.9] tracking-tighter">
                                {slides[current].title.split(' ').map((word, i) => (
                                    <span key={i} className="inline-block mr-2 sm:mr-4">{word}</span>
                                ))}
                            </h2>
                            <p className="text-xl md:text-2xl text-white/70 mb-10 max-w-2xl font-medium leading-relaxed">
                                {slides[current].subtitle}
                            </p>
                            <div className="flex flex-wrap gap-6 items-center">
                                <Link href={slides[current].link}>
                                    <button className="px-6 py-3 sm:px-10 sm:py-5 bg-white text-gray-950 rounded-2xl font-black text-sm sm:text-lg hover:scale-105 active:scale-95 transition-all shadow-[0_20px_40px_rgba(255,255,255,0.2)] flex items-center gap-3 group/btn">
                                        {slides[current].buttonText}
                                        <ArrowRight size={20} className="sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </Link>
                                <div className="hidden md:flex items-center gap-4 text-white/50 font-bold border-l border-white/20 pl-6 uppercase tracking-widest text-xs">
                                    <span>Scroll to Explore</span>
                                    <motion.div
                                        animate={{ y: [0, 10, 0] }}
                                        transition={{ repeat: Infinity, duration: 2 }}
                                        className="w-1 h-8 rounded-full bg-gradient-to-b from-white to-transparent"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Whole Slide Clickable Area */}
                    <Link href={slides[current].link} className="absolute inset-0 z-[5]" aria-hidden="true" />
                </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-6 pointer-events-none z-20">
                <button
                    onClick={(e) => { e.preventDefault(); prevSlide(); }}
                    className="pointer-auto w-14 h-14 rounded-full bg-black/10 hover:bg-black/30 backdrop-blur-md border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all active:scale-90 pointer-events-auto"
                >
                    <ChevronLeft size={28} />
                </button>
                <button
                    onClick={(e) => { e.preventDefault(); nextSlide(); }}
                    className="pointer-auto w-14 h-14 rounded-full bg-black/10 hover:bg-black/30 backdrop-blur-md border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all active:scale-90 pointer-events-auto"
                >
                    <ChevronRight size={28} />
                </button>
            </div>

            {/* Pagination Dots */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 z-20">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => {
                            setDirection(index > current ? 1 : -1);
                            setCurrent(index);
                        }}
                        className="relative group p-2"
                        aria-label={`Go to slide ${index + 1}`}
                    >
                        <div className={`transition-all duration-500 rounded-full ${index === current
                            ? 'w-12 h-2.5 bg-white'
                            : 'w-2.5 h-2.5 bg-white/30 group-hover:bg-white/60'
                            }`}
                        />
                    </button>
                ))}
            </div>
        </section>
    );
}
