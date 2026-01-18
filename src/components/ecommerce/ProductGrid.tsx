import { Product } from '@/types/ecommerce';
import ProductCard from './ProductCard';

interface ProductGridProps {
    products: Product[];
    columns?: 1 | 2 | 3 | 4;
    layout?: 'grid' | 'list';
}

export default function ProductGrid({ products, columns = 4, layout }: ProductGridProps) {
    const gridCols = {
        1: 'grid-cols-1',
        2: 'grid-cols-1 sm:grid-cols-2',
        3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
        4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
    };

    return (
        <div className={`grid ${gridCols[columns]} gap-6`}>
            {products.map((product, index) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                    layout={layout ? layout : (columns === 1 ? 'list' : 'grid')}
                />
            ))}
        </div>
    );
}
