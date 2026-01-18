'use client';

import { useState } from 'react';
import Navbar from '@/components/ui/Navbar';
import Button from '@/components/ui/Button';
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import Link from 'next/link';

export default function ContactPage() {
    const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormState('submitting');
        // Simulate network request
        await new Promise(resolve => setTimeout(resolve, 1500));
        setFormState('success');
    };

    const handleOpenChat = () => {
        // Attempt to click the floating chatbot toggle if it exists
        const toggle = document.querySelector<HTMLElement>('.chatbot-toggle');
        if (toggle) {
            toggle.click();
        } else {
            alert('Chatbot is loading...');
        }
    };

    return (
        <div className="min-h-screen bg-white dark:bg-gray-950 font-sans text-gray-900 dark:text-white">
            <Navbar />

            <main className="pt-32 pb-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="text-center mb-16 animate-fadeIn">
                        <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-4 bg-clip-text bg-gradient-premium">
                            Get in Touch
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Have questions about our premium collection? We&apos;re here to help you every step of the way.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                        {/* Contact Info & Map */}
                        <div className="space-y-8 animate-slideInLeft">
                            <div className="bg-gray-50 dark:bg-gray-900 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-800">
                                <h2 className="text-2xl font-bold mb-6">Contact Information</h2>

                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0">
                                            <Mail size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900 dark:text-white">Email Us</h4>
                                            <p className="text-gray-600 dark:text-gray-400">support@cartella.com</p>
                                            <p className="text-sm text-gray-500">We reply within 24 hours</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                                            <Phone size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900 dark:text-white">Call Us</h4>
                                            <p className="text-gray-600 dark:text-gray-400">+91 9876543210</p>
                                            <p className="text-sm text-gray-500">Mon-Fri: 9am - 6pm IST</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
                                            <MapPin size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900 dark:text-white">Visit Us</h4>
                                            <p className="text-gray-600 dark:text-gray-400">
                                                Tech Park<br />
                                                Vadodara, Gujarat, 390019
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Social Links */}
                                <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800">
                                    <h4 className="font-bold mb-4">Follow Us</h4>
                                    <div className="flex gap-4">
                                        <Link href="#" className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-sm hover:text-purple-600 hover:shadow-md transition-all">
                                            <Facebook size={20} />
                                        </Link>
                                        <Link href="#" className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-sm hover:text-purple-600 hover:shadow-md transition-all">
                                            <Twitter size={20} />
                                        </Link>
                                        <Link href="#" className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-sm hover:text-purple-600 hover:shadow-md transition-all">
                                            <Instagram size={20} />
                                        </Link>
                                        <Link href="#" className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-sm hover:text-purple-600 hover:shadow-md transition-all">
                                            <Linkedin size={20} />
                                        </Link>
                                    </div>
                                </div>

                                {/* Instant Chat Promo */}
                                <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800">
                                    <h4 className="font-bold mb-2">Need a faster response?</h4>
                                    <button
                                        onClick={handleOpenChat}
                                        className="flex items-center gap-2 text-purple-600 font-bold hover:gap-3 transition-all"
                                    >
                                        <MessageSquare size={18} />
                                        Chat with CartellaBot Now
                                    </button>
                                </div>
                            </div>

                            {/* Google Map */}
                            <div className="aspect-video w-full rounded-3xl overflow-hidden shadow-lg border border-gray-100 dark:border-gray-800 bg-gray-200 relative transform hover:scale-[1.02] transition-transform duration-500">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.309009772749!2d73.17066877593683!3d22.304153979685023!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc8b0a9f5d627%3A0x6a1f8789d9f9521!2sTech%20Park%2C%20Vadodara!5e0!3m2!1sen!2sin!4v1709900000000!5m2!1sen!2sin"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Google Map Location"
                                ></iframe>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-800 animate-slideInRight h-fit sticky top-24">
                            {formState === 'success' ? (
                                <div className="text-center py-20 animate-fadeIn">
                                    <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle size={40} className="text-green-600 dark:text-green-400" />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                                    <p className="text-gray-500 mb-8">
                                        Thank you for contacting us. We will get back to you shortly.
                                    </p>
                                    <Button
                                        onClick={() => setFormState('idle')}
                                        variant="outline"
                                    >
                                        Send Another Message
                                    </Button>
                                </div>
                            ) : (
                                <>
                                    <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="grid grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold ml-1">First Name</label>
                                                <input
                                                    required
                                                    name="firstName"
                                                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-none focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                                                    placeholder="John"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold ml-1">Last Name</label>
                                                <input
                                                    required
                                                    name="lastName"
                                                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-none focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                                                    placeholder="Doe"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-bold ml-1">Email Address</label>
                                            <input
                                                required
                                                type="email"
                                                name="email"
                                                className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-none focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                                                placeholder="john@example.com"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-bold ml-1">Subject</label>
                                            <select className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-none focus:ring-2 focus:ring-purple-500 outline-none transition-all">
                                                <option>General Inquiry</option>
                                                <option>Order Support</option>
                                                <option>Returns & Refunds</option>
                                                <option>Business Partnership</option>
                                            </select>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-bold ml-1">Message</label>
                                            <textarea
                                                required
                                                rows={5}
                                                name="message"
                                                className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-none focus:ring-2 focus:ring-purple-500 outline-none transition-all resize-none"
                                                placeholder="How can we help you today?"
                                            />
                                        </div>

                                        <Button
                                            type="submit"
                                            fullWidth
                                            size="lg"
                                            className="bg-gradient-premium shadow-lg font-bold flex items-center justify-center gap-2"
                                            disabled={formState === 'submitting'}
                                        >
                                            {formState === 'submitting' ? (
                                                'Sending...'
                                            ) : (
                                                <>
                                                    <Send size={18} /> Send Message
                                                </>
                                            )}
                                        </Button>
                                    </form>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

