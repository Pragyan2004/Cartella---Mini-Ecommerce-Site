'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

interface ToastMessage {
    id: string;
    type: ToastType;
    message: string;
    description?: string;
}

interface ToastContextType {
    showToast: (type: ToastType, message: string, description?: string) => void;
    removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
};

export function ToastProvider({ children }: { children: ReactNode }) {
    const [toasts, setToasts] = useState<ToastMessage[]>([]);

    const removeToast = useCallback((id: string) => {
        setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, []);

    const showToast = useCallback((type: ToastType, message: string, description?: string) => {
        const id = Math.random().toString(36).substring(7);
        setToasts((prev) => [...prev, { id, type, message, description }]);

        // Auto remove after 5 seconds
        setTimeout(() => {
            removeToast(id);
        }, 5000);
    }, [removeToast]);

    return (
        <ToastContext.Provider value={{ showToast, removeToast }}>
            {children}

            {/* Toast Container */}
            <div className="fixed top-24 right-4 z-50 flex flex-col gap-3 w-full max-w-sm pointer-events-none">
                {toasts.map((toast) => (
                    <div
                        key={toast.id}
                        className={`
                            pointer-events-auto transform transition-all duration-300 animate-slideInRight
                            rounded-xl shadow-2xl p-4 border flex gap-3 items-start relative overflow-hidden backdrop-blur-md
                            ${toast.type === 'success' ? 'bg-green-50/90 dark:bg-green-900/90 border-green-200 dark:border-green-800' : ''}
                            ${toast.type === 'error' ? 'bg-red-50/90 dark:bg-red-900/90 border-red-200 dark:border-red-800' : ''}
                            ${toast.type === 'info' ? 'bg-blue-50/90 dark:bg-blue-900/90 border-blue-200 dark:border-blue-800' : ''}
                            ${toast.type === 'warning' ? 'bg-amber-50/90 dark:bg-amber-900/90 border-amber-200 dark:border-amber-800' : ''}
                        `}
                    >
                        {/* Icon */}
                        <div className="flex-shrink-0 mt-0.5">
                            {toast.type === 'success' && <CheckCircle className="text-green-600 dark:text-green-400" size={20} />}
                            {toast.type === 'error' && <AlertCircle className="text-red-600 dark:text-red-400" size={20} />}
                            {toast.type === 'info' && <Info className="text-blue-600 dark:text-blue-400" size={20} />}
                            {toast.type === 'warning' && <AlertTriangle className="text-amber-600 dark:text-amber-400" size={20} />}
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                            <h4 className={`font-bold text-sm ${toast.type === 'success' ? 'text-green-900 dark:text-green-100' :
                                    toast.type === 'error' ? 'text-red-900 dark:text-red-100' :
                                        toast.type === 'info' ? 'text-blue-900 dark:text-blue-100' :
                                            'text-amber-900 dark:text-amber-100'
                                }`}>
                                {toast.message}
                            </h4>
                            {toast.description && (
                                <p className={`text-xs mt-1 ${toast.type === 'success' ? 'text-green-700 dark:text-green-200' :
                                        toast.type === 'error' ? 'text-red-700 dark:text-red-200' :
                                            toast.type === 'info' ? 'text-blue-700 dark:text-blue-200' :
                                                'text-amber-700 dark:text-amber-200'
                                    }`}>
                                    {toast.description}
                                </p>
                            )}

                            {/* Recommendation for Error */}
                            {toast.type === 'error' && (
                                <div className="mt-2 text-[10px] font-bold uppercase tracking-wider text-red-600 dark:text-red-300 bg-red-100 dark:bg-red-950/50 px-2 py-1 rounded inline-block">
                                    Suggestion: {
                                        toast.message.toLowerCase().includes('network') ? 'Check your internet connection' :
                                            toast.message.toLowerCase().includes('auth') || toast.message.toLowerCase().includes('login') ? 'Try logging in again' :
                                                toast.message.toLowerCase().includes('found') ? 'Check the URL or search query' :
                                                    'Please try again later or contact support'
                                    }
                                </div>
                            )}
                        </div>

                        {/* Close Button */}
                        <button
                            onClick={() => removeToast(toast.id)}
                            className="p-1 hover:bg-black/5 rounded transition-colors text-gray-500"
                        >
                            <X size={16} />
                        </button>

                        {/* Progress Bar (Pure CSS animation could be added here) */}
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
}
