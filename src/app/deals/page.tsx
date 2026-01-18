import { Metadata } from 'next';
import Navbar from '@/components/ui/Navbar';
import DealsClient from '@/components/deals/DealsClient';
import { getAllProducts } from '@/lib/data';

export const metadata: Metadata = {
    title: 'Hot Deals | Cartella',
    description: 'Exclusive limited-time offers on premium products.',
};

export default async function DealsPage() {
    const allProducts = await getAllProducts(100);
    // Filter for significant discounts (e.g. > 10% off)
    const deals = allProducts.filter(p =>
        p.discountPrice && p.price && ((p.price - p.discountPrice) / p.price) > 0.1
    ).sort((a, b) => {
        // Sort by discount percentage descending
        const discountA = (a.price - a.discountPrice!) / a.price;
        const discountB = (b.price - b.discountPrice!) / b.price;
        return discountB - discountA;
    });

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50/50 via-white to-amber-50/30 dark:from-gray-950 dark:via-purple-950/10 dark:to-gray-950">
            <Navbar />
            <main className="pt-24 pb-16">
                <DealsClient deals={deals} />
            </main>
        </div>
    );
}
