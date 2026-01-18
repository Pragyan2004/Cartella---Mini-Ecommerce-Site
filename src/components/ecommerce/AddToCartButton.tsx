'use client';

import { useState } from 'react';
import { ShoppingCart, Check, Minus, Plus } from 'lucide-react';
import { Product } from '@/types/ecommerce';
import { useCart } from '@/contexts/CartContext';
import Button from '@/components/ui/Button';

interface AddToCartButtonProps {
    product: Product;
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
    const { addToCart } = useCart();
    const [added, setAdded] = useState(false);
    const [quantity, setQuantity] = useState(1);

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) {
            addToCart({
                productId: product.id,
                name: product.name,
                price: product.discountPrice || product.price,
                image: product.images[0],
                maxStock: product.stock,
                category: product.category,
                originalPrice: product.price,
            });
        }

        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-4">
                <div className="flex items-center border-2 border-gray-300 dark:border-gray-700 rounded-xl overflow-hidden bg-white dark:bg-gray-800 h-13">
                    <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-12 h-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors disabled:opacity-50 text-gray-600 dark:text-gray-300 active:bg-gray-200"
                        disabled={quantity <= 1}
                        type="button"
                    >
                        <Minus size={20} />
                    </button>
                    <span className="min-w-12 h-full flex items-center justify-center font-bold text-xl border-x-2 border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-900/50">
                        {quantity}
                    </span>
                    <button
                        onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                        className="w-12 h-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors disabled:opacity-50 text-gray-600 dark:text-gray-300 active:bg-gray-200"
                        disabled={quantity >= product.stock}
                        type="button"
                    >
                        <Plus size={20} />
                    </button>
                </div>

                <Button
                    size="lg"
                    fullWidth
                    className="bg-gradient-premium hover:opacity-90 shadow-lg shadow-purple-500/30 flex items-center justify-center gap-2 font-bold text-white transition-all transform active:scale-95"
                    onClick={handleAddToCart}
                    disabled={product.stock === 0 || added}
                >
                    {added ? (
                        <>
                            <Check size={20} />
                            Added!
                        </>
                    ) : (
                        <>
                            <ShoppingCart size={20} />
                            {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                        </>
                    )}
                </Button>
            </div>

            {added && (
                <div className="text-green-600 dark:text-green-400 text-sm font-medium animate-fadeIn bg-green-50 dark:bg-green-900/20 p-3 rounded-lg border border-green-200 dark:border-green-800">
                    ✓ Added {quantity} item(s) to cart!
                </div>
            )}

            <div className="text-sm">
                {product.stock > 10 ? (
                    <div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-medium">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        In stock - ready to ship
                    </div>
                ) : product.stock > 0 ? (
                    <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-medium">
                        <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                        Only {product.stock} left in stock
                    </div>
                ) : (
                    <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-medium">
                        <span className="w-2 h-2 rounded-full bg-red-500"></span>
                        Out of stock
                    </div>
                )}
            </div>
        </div>
    );
}
