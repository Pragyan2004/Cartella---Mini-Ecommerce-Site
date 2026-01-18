import { Metadata } from 'next';
import Navbar from '@/components/ui/Navbar';
import NewArrivalsClient from '@/components/shop/NewArrivalsClient';
import { getAllProducts } from '@/lib/data';

export const metadata: Metadata = {
    title: 'New Arrivals | Cartella',
    description: 'Check out the latest additions to our premium collection.',
};

export default async function NewArrivalsPage() {
    // In a real app, sort by date. Here we take last 20 items or randomize
    const allProducts = await getAllProducts(100);
    const newArrivals = allProducts.slice(0, 40); // More items to show pagination

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50/50 via-white to-amber-50/30 dark:from-gray-950 dark:via-purple-950/10 dark:to-gray-950">
            <Navbar />
            <main className="pt-24 pb-16">
                <NewArrivalsClient products={newArrivals} />
            </main>
        </div>
    );
}

