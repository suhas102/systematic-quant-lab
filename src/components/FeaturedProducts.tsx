
import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { Product } from '@/types/product';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

interface FeaturedProductsProps {
  title: string;
  products: Product[];
}

const FeaturedProducts = ({ title, products }: FeaturedProductsProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const isMobile = useIsMobile();
  
  const itemsPerPage = isMobile ? 1 : 4;
  const totalPages = Math.ceil(products.length / itemsPerPage);
  
  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalPages);
  };
  
  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + totalPages) % totalPages);
  };
  
  // Auto-advance slides every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    
    return () => clearInterval(interval);
  }, [currentIndex]);
  
  const visibleProducts = products.slice(
    currentIndex * itemsPerPage,
    Math.min((currentIndex + 1) * itemsPerPage, products.length)
  );
  
  return (
    <div className="relative py-6">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      
      <div className="relative">
        {/* Navigation buttons */}
        {totalPages > 1 && (
          <>
            <Button
              variant="outline"
              size="icon"
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 rounded-full h-10 w-10 -ml-5"
              onClick={prevSlide}
            >
              <ChevronLeft size={20} />
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 rounded-full h-10 w-10 -mr-5"
              onClick={nextSlide}
            >
              <ChevronRight size={20} />
            </Button>
          </>
        )}
        
        {/* Product carousel */}
        <div className="overflow-hidden">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {visibleProducts.map((product) => (
              <div 
                key={product.id} 
                className={`w-full ${!isMobile ? 'px-3' : ''}`}
                style={{ flex: `0 0 ${100 / itemsPerPage}%` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
        
        {/* Pagination dots */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-4">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                className={`h-2 w-2 rounded-full mx-1 ${
                  index === currentIndex ? 'bg-amazon-accent' : 'bg-gray-300'
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FeaturedProducts;
