import { Product, Category } from '@/types/ecommerce';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://dummyjson.com';

// Map DummyJSON categories to our Cartella categories for consistent styling
const CATEGORY_MAPPING: Record<string, string> = {
    'smartphones': 'electronics',
    'laptops': 'electronics',
    'fragrances': 'beauty',
    'skincare': 'beauty',
    'groceries': 'home-living',
    'home-decoration': 'home-living',
    'furniture': 'home-living',
    'tops': 'fashion',
    'womens-dresses': 'fashion',
    'womens-shoes': 'fashion',
    'mens-shirts': 'fashion',
    'mens-shoes': 'fashion',
    'mens-watches': 'fashion',
    'womens-watches': 'fashion',
    'womens-bags': 'fashion',
    'sunglasses': 'fashion',
    'automotive': 'sports',
    'motorcycle': 'sports',
    'lighting': 'home-living',
};

// Transform API product to our Product type
const transformProduct = (apiProduct: any): Product => {
    // Calculate a discount price if discountPercentage exists
    // Base price from API is treated as USD. Convert to INR (approx x85)
    const usdPrice = apiProduct.price;
    const conversionRate = 85;

    // Calculate final selling price in INR
    const priceInr = Math.round(usdPrice * conversionRate);

    const discountPercentage = apiProduct.discountPercentage || 0;

    // Calculate original price (before discount)
    const originalPriceInr = Math.round(priceInr / (1 - discountPercentage / 100));

    // Ensure nice round numbers (e.g. 1999 instead of 1997)
    const formattedPrice = Math.round(priceInr / 10) * 10 - 1;
    const formattedOriginal = Math.round(originalPriceInr / 10) * 10 - 1;

    return {
        id: apiProduct.id.toString(),
        name: apiProduct.title,
        description: apiProduct.description,
        price: formattedOriginal > formattedPrice ? formattedOriginal : Math.round(formattedPrice * 1.2), // Ensure original is higher
        discountPrice: formattedPrice, // Current selling price
        category: CATEGORY_MAPPING[apiProduct.category] || 'electronics',
        images: apiProduct.images || [apiProduct.thumbnail],
        stock: apiProduct.stock,
        rating: apiProduct.rating,
        reviewCount: apiProduct.reviews?.length || Math.floor(Math.random() * 500) + 50,
        tags: apiProduct.tags || [],
        specifications: {
            'Brand': apiProduct.brand || 'Generic',
            'SKU': apiProduct.sku || 'N/A',
            'Weight': apiProduct.weight ? `${apiProduct.weight}g` : 'N/A',
            'Dimensions': apiProduct.dimensions ? `${apiProduct.dimensions.width} x ${apiProduct.dimensions.height} x ${apiProduct.dimensions.depth} cm` : 'N/A',
            'Warranty': apiProduct.warrantyInformation || 'Standard Warranty',
            'Shipping': apiProduct.shippingInformation || 'Standard Shipping',
        }
    };
};

export const categories: Category[] = [
    {
        id: '1',
        name: 'Electronics',
        slug: 'electronics',
        description: 'Latest gadgets and tech essentials',
        image: 'https://images.unsplash.com/photo-1498049381929-c81600b08537?auto=format&fit=crop&q=80&w=500',
    },
    {
        id: '2',
        name: 'Fashion',
        slug: 'fashion',
        description: 'Trendsetting styles for men and women',
        image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=500',
    },
    {
        id: '3',
        name: 'Home & Living',
        slug: 'home-living',
        description: 'Elevate your living space',
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=500',
    },
    {
        id: '4',
        name: 'Beauty',
        slug: 'beauty',
        description: 'Premium skincare and cosmetics',
        image: 'https://images.unsplash.com/photo-1596462502278-27bfdd403348?auto=format&fit=crop&q=80&w=500',
    },
];

export async function getAllProducts(limit = 100): Promise<Product[]> {
    try {
        const res = await fetch(`${API_BASE_URL}/products?limit=${limit}`, {
            next: { revalidate: 3600 } // Cache for 1 hour
        });
        if (!res.ok) throw new Error('Failed to fetch products');
        const data = await res.json();
        return data.products.map(transformProduct);
    } catch (error) {
        console.error("Error fetching products:", error);
        return [];
    }
}

export async function getProductById(id: string): Promise<Product | undefined> {
    try {
        const res = await fetch(`${API_BASE_URL}/products/${id}`);
        if (!res.ok) return undefined;
        const data = await res.json();
        return transformProduct(data);
    } catch (error) {
        console.error(`Error fetching product ${id}:`, error);
        return undefined;
    }
}

export async function getProductsByCategory(slug: string): Promise<Product[]> {
    // Since DummyJSON categories don't match 1:1, we'll fetch all and filter client-side 
    // or fetch specific dummyjson categories if we wanted to be more efficient.
    // For simplicity and "All Products" feel, let's fetch all and filter.
    const allProducts = await getAllProducts();
    return allProducts.filter(p => p.category === slug);
}

export async function getFeaturedProducts(): Promise<Product[]> {
    const allProducts = await getAllProducts(30);
    // Return highly rated products
    return allProducts.filter(p => p.rating > 4.5).slice(0, 8);
}

export const getAllCategories = () => categories;
