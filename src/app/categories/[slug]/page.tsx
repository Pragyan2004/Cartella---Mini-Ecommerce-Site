import { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/ui/Navbar';
import CategoryClient from '@/components/shop/CategoryClient';
import { getAllCategories, getAllProducts } from '@/lib/data';

interface CategoryPageProps {
    params: Promise<{
        slug: string;
    }>;
    searchParams: Promise<{
        sort?: string;
    }>;
}

export async function generateStaticParams() {
    const categories = getAllCategories();
    return categories.map((category) => ({
        slug: category.slug,
    }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
    const { slug } = await params;
    const categories = getAllCategories();
    const category = categories.find(c => c.slug === slug);

    if (!category) {
        return {
            title: 'Category Not Found',
        };
    }

    return {
        title: `${category.name} | Cartella`,
        description: category.description,
    };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
    const { slug } = await params;
    const { sort } = await searchParams;

    const categories = getAllCategories();
    const category = categories.find(c => c.slug === slug);

    // Fetch all products and filter
    const allProducts = await getAllProducts();
    const categoryProducts = allProducts.filter(p => p.category === slug);

    if (!category) {
        return (
            <div className="min-h-screen bg-white dark:bg-black font-sans text-gray-900 dark:text-white">
                <Navbar />
                <div className="pt-32 pb-16 text-center">
                    <h1 className="text-4xl font-bold mb-4">Category Not Found</h1>
                    <Link href="/categories" className="text-purple-600 hover:underline">
                        ← Back to Categories
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white dark:bg-black font-sans text-gray-900 dark:text-white">
            <Navbar />
            <main className="pt-24 pb-16">
                <CategoryClient
                    category={category}
                    products={categoryProducts}
                    initialSort={sort}
                />
            </main>
        </div>
    );
}
