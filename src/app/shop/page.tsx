import { Metadata } from 'next';
import ShopClient from '@/components/shop/ShopClient';
import { getAllProducts, getAllCategories } from '@/lib/data';

export const metadata: Metadata = {
    title: 'Shop All Products | Cartella',
    description: 'Browse our complete catalog of premium products.',
};

export default async function ShopPage() {
    const products = await getAllProducts();
    const categories = getAllCategories();

    return <ShopClient products={products} categories={categories} />;
}

