'use client';

import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, User } from 'lucide-react';

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'bot';
    timestamp: Date;
}

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: 'Hello! Welcome to Cartella! 👋 How can I help you today?',
            sender: 'bot',
            timestamp: new Date(),
        },
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const getBotResponse = (userMessage: string): string => {
        const lowercaseMessage = userMessage.toLowerCase();

        // Order related
        if (lowercaseMessage.includes('order') || lowercaseMessage.includes('track')) {
            return 'You can track your order in the "My Orders" section. If you need specific help with an order, please provide your order number.';
        }

        // Shipping related
        if (lowercaseMessage.includes('shipping') || lowercaseMessage.includes('deliver')) {
            return 'We offer free shipping on orders over ₹8,000! Standard delivery takes 5-7 business  days, express takes 2-3 days. Visit our Shipping page for more details.';
        }

        // Returns related
        if (lowercaseMessage.includes('return') || lowercaseMessage.includes('refund')) {
            return 'We have a 30-day hassle-free return policy! Just go to "Returns" page or contact our support team to initiate a return.';
        }

        // Payment related
        if (lowercaseMessage.includes('payment') || lowercaseMessage.includes('pay')) {
            return 'We accept all major credit cards, debit cards, UPI, and net banking. All transactions are 100% secure!';
        }

        // Product related
        if (lowercaseMessage.includes('product') || lowercaseMessage.includes('available')) {
            return 'Browse our shop to see all available products! Use the search and filters to find exactly what you need.';
        }

        // Deals related
        if (lowercaseMessage.includes('deal') || lowercaseMessage.includes('discount') || lowercaseMessage.includes('offer')) {
            return 'Check out our Hot Deals page for amazing discounts up to 70% off! Deals refresh daily at midnight.';
        }

        // Cart related
        if (lowercaseMessage.includes('cart')) {
            return 'You can view your cart anytime by clicking the cart icon in the top right. Add items while browsing and checkout when ready!';
        }

        // Help/Contact
        if (lowercaseMessage.includes('help') || lowercaseMessage.includes('support') || lowercaseMessage.includes('contact')) {
            return 'Our support team is here to help! Visit our Contact page or email us at support@cartella.com. We typically respond within 24 hours.';
        }

        // Default response
        return 'I\'m here to help! You can ask me about orders, shipping, returns, payments, products, or deals. What would you like to know?';
    };

    const handleSend = () => {
        if (!input.trim()) return;

        // Add user message
        const userMessage: Message = {
            id: Date.now().toString(),
            text: input,
            sender: 'user',
            timestamp: new Date(),
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        // Simulate bot thinking
        setTimeout(() => {
            const botResponse: Message = {
                id: (Date.now() + 1).toString(),
                text: getBotResponse(input),
                sender: 'bot',
                timestamp: new Date(),
            };

            setMessages(prev => [...prev, botResponse]);
            setIsTyping(false);
        }, 1000);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <>
            {/* Chatbot Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="chatbot-toggle fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-linear-to-r from-purple-600 to-violet-600 text-white shadow-2xl hover:scale-110 transition-transform flex items-center justify-center animate-bounce"
                >
                    <Bot size={32} />
                </button>
            )}

            {/* Chatbot Window */}
            {isOpen && (
                <div className="fixed bottom-6 right-6 z-50 w-96 h-150 bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-800 flex flex-col overflow-hidden">
                    {/* Header */}
                    <div className="bg-linear-to-r from-purple-600 to-violet-600 p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                                <Bot size={24} className="text-white" />
                            </div>
                            <div>
                                <h3 className="font-bold text-white">Cartella Assistant</h3>
                                <p className="text-xs text-purple-100">Online · Ready to help</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-white hover:bg-white/20 rounded-lg p-2 transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-950">
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={`flex items-start gap-2 ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
                                    }`}
                            >
                                <div
                                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${message.sender === 'bot'
                                        ? 'bg-linear-to-r from-purple-500 to-violet-500'
                                        : 'bg-linear-to-r from-amber-400 to-orange-500'
                                        }`}
                                >
                                    {message.sender === 'bot' ? (
                                        <Bot size={18} className="text-white" />
                                    ) : (
                                        <User size={18} className="text-white" />
                                    )}
                                </div>
                                <div
                                    className={`max-w-[75%] rounded-2xl p-3 ${message.sender === 'bot'
                                        ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white'
                                        : 'bg-linear-to-r from-purple-600 to-violet-600 text-white'
                                        }`}
                                >
                                    <p className="text-sm">{message.text}</p>
                                    <p className="text-xs opacity-70 mt-1">
                                        {message.timestamp.toLocaleTimeString('en-IN', {
                                            hour: '2-digit',
                                            minute: '2-digit',
                                        })}
                                    </p>
                                </div>
                            </div>
                        ))}

                        {isTyping && (
                            <div className="flex items-start gap-2">
                                <div className="w-8 h-8 rounded-full bg-linear-to-r from-purple-500 to-violet-500 flex items-center justify-center">
                                    <Bot size={18} className="text-white" />
                                </div>
                                <div className="bg-white dark:bg-gray-800 rounded-2xl p-3">
                                    <div className="flex gap-1">
                                        <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                        <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                        <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="p-4 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Type your message..."
                                className="flex-1 px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                            />
                            <button
                                onClick={handleSend}
                                disabled={!input.trim()}
                                className="px-4 py-3 rounded-xl bg-linear-to-r from-purple-600 to-violet-600 text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
                            >
                                <Send size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
