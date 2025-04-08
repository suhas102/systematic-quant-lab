
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Product } from '@/types/product';
import { useCartStore } from '@/stores/cartStore';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem } = useCartStore();
  
  const handleAddToCart = () => {
    addItem(product);
    toast.success(`Added ${product.name} to cart!`);
  };
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };
  
  return (
    <div className="product-card bg-white">
      <Link to={`/product/${product.id}`}>
        <div className="overflow-hidden">
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="product-image"
          />
        </div>
        <div className="p-4">
          <h3 className="font-medium text-gray-800 line-clamp-2 h-12">{product.name}</h3>
          
          {/* Rating */}
          <div className="flex items-center mt-2">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={16} 
                className={i < product.rating ? "fill-amazon-accent text-amazon-accent" : "text-gray-300"} 
              />
            ))}
            <span className="text-sm text-gray-500 ml-1">
              ({product.reviewCount})
            </span>
          </div>
          
          {/* Price */}
          <div className="mt-2">
            <span className="text-lg font-semibold">{formatPrice(product.price)}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-sm text-gray-500 line-through ml-2">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          
          {/* Prime or shipping info */}
          {product.prime ? (
            <div className="mt-1 text-xs text-blue-600 font-medium">
              Prime - Free Delivery
            </div>
          ) : (
            <div className="mt-1 text-xs text-gray-500">
              {product.freeShipping ? 'Free Shipping' : 'Shipping fees apply'}
            </div>
          )}
        </div>
      </Link>
      
      {/* Add to cart button */}
      <div className="px-4 pb-4">
        <Button 
          onClick={handleAddToCart}
          className="amazon-button w-full flex items-center justify-center mt-2"
        >
          <ShoppingCart size={16} className="mr-1" />
          Add to Cart
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
