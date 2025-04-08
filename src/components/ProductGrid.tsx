
import { useState } from 'react';
import ProductCard from './ProductCard';
import { Product } from '@/types/product';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';

interface ProductGridProps {
  products: Product[];
  title?: string;
}

type SortOption = 'featured' | 'priceAsc' | 'priceDesc' | 'newest' | 'bestRated';

const ProductGrid = ({ products, title }: ProductGridProps) => {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  
  const getSortedProducts = () => {
    switch (sortBy) {
      case 'priceAsc':
        return [...products].sort((a, b) => a.price - b.price);
      case 'priceDesc':
        return [...products].sort((a, b) => b.price - a.price);
      case 'newest':
        return [...products].sort((a, b) => 
          new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime()
        );
      case 'bestRated':
        return [...products].sort((a, b) => b.rating - a.rating);
      case 'featured':
      default:
        // Assume featured products are already in the correct order
        return products;
    }
  };
  
  const sortedProducts = getSortedProducts();
  
  return (
    <div>
      {/* Header and sorting options */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        {title && <h2 className="text-2xl font-bold text-gray-800">{title}</h2>}
        
        <div className="mt-2 sm:mt-0">
          <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="priceAsc">Price: Low to High</SelectItem>
              <SelectItem value="priceDesc">Price: High to Low</SelectItem>
              <SelectItem value="newest">Newest Arrivals</SelectItem>
              <SelectItem value="bestRated">Best Rated</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {sortedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      {/* Empty state */}
      {products.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No products found.</p>
        </div>
      )}
    </div>
  );
};

export default ProductGrid;
