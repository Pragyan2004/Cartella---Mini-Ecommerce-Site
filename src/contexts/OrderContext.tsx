'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Order, OrderItem } from '@/types/ecommerce';

interface OrderContextType {
    orders: Order[];
    addOrder: (items: OrderItem[], totalAmount: number, totalSavings: number) => void;
    getTotalOrders: () => number;
    getTotalSavings: () => number;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const useOrders = () => {
    const context = useContext(OrderContext);
    if (!context) {
        throw new Error('useOrders must be used within a OrderProvider');
    }
    return context;
};

interface OrderProviderProps {
    children: ReactNode;
}

export const OrderProvider: React.FC<OrderProviderProps> = ({ children }) => {
    const [orders, setOrders] = useState<Order[]>([]);

    // Load orders from localStorage on mount
    useEffect(() => {
        const savedOrders = localStorage.getItem('cartella_orders');
        if (savedOrders) {
            try {
                setOrders(JSON.parse(savedOrders));
            } catch (error) {
                console.error('Failed to load orders from localStorage:', error);
            }
        } else {
            // Initial mock data to show functionality
            const mockOrders: Order[] = [
                {
                    id: 'ORD-12345',
                    items: [],
                    totalAmount: 15000,
                    totalSavings: 4500,
                    date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
                    status: 'completed'
                },
                {
                    id: 'ORD-67890',
                    items: [],
                    totalAmount: 25000,
                    totalSavings: 8000,
                    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
                    status: 'completed'
                }
            ];
            setOrders(mockOrders);
            localStorage.setItem('cartella_orders', JSON.stringify(mockOrders));
        }
    }, []);

    // Save orders to localStorage whenever they change
    useEffect(() => {
        if (orders.length > 0) {
            localStorage.setItem('cartella_orders', JSON.stringify(orders));
        }
    }, [orders]);

    const addOrder = (items: OrderItem[], totalAmount: number, totalSavings: number) => {
        const newOrder: Order = {
            id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
            items,
            totalAmount,
            totalSavings,
            date: new Date().toISOString(),
            status: 'completed'
        };
        setOrders(prev => [newOrder, ...prev]);
    };

    const getTotalOrders = () => orders.length;

    const getTotalSavings = () => {
        return orders.reduce((total, order) => total + order.totalSavings, 0);
    };

    return (
        <OrderContext.Provider
            value={{
                orders,
                addOrder,
                getTotalOrders,
                getTotalSavings
            }}
        >
            {children}
        </OrderContext.Provider>
    );
};
