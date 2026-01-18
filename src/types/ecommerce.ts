export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    discountPrice?: number;
    category: string;
    images: string[];
    stock: number;
    rating: number;
    reviewCount: number;
    tags: string[];
    specifications?: Record<string, string>;
}

export interface Category {
    id: string;
    name: string;
    slug: string;
    description: string;
    image?: string;
    icon?: string;
    color?: string;
}

// CartItem should be a simplified version for storage
export interface CartItem {
    id: string;
    productId: string;
    name: string;
    price: number;
    image: string; // Single thumbnail
    quantity: number;
    maxStock: number;
    category: string;
    originalPrice?: number;
}

export type Cart = CartItem[];

export interface OrderItem extends CartItem {
    originalPrice?: number;
}

export interface Order {
    id: string;
    items: OrderItem[];
    totalAmount: number;
    totalSavings: number;
    date: string;
    status: 'completed' | 'pending' | 'shipped';
}
