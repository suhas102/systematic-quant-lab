
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus, X } from 'lucide-react';
import { CartItem as CartItemType } from '@/types/cart';
import { useCartStore } from '@/stores/cartStore';

interface CartItemProps {
  item: CartItemType;
}

const CartItem = ({ item }: CartItemProps) => {
  const { updateItemQuantity, removeItem } = useCartStore();
  const [isRemoving, setIsRemoving] = useState(false);
  
  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1) {
      updateItemQuantity(item.id, newQuantity);
    }
  };
  
  const handleRemove = () => {
    setIsRemoving(true);
    // Slight delay to allow for animation
    setTimeout(() => {
      removeItem(item.id);
    }, 300);
  };
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };
  
  return (
    <div className={`flex border-b border-gray-200 py-4 transition-opacity duration-300 ${isRemoving ? 'opacity-0' : 'opacity-100'}`}>
      {/* Product image */}
      <div className="w-24 h-24 flex-shrink-0">
        <Link to={`/product/${item.id}`}>
          <img 
            src={item.imageUrl} 
            alt={item.name} 
            className="w-full h-full object-contain"
          />
        </Link>
      </div>
      
      {/* Product details */}
      <div className="ml-4 flex-grow">
        <div className="flex justify-between">
          <Link to={`/product/${item.id}`} className="text-lg font-medium hover:text-amazon-accent line-clamp-2">
            {item.name}
          </Link>
          <button onClick={handleRemove} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>
        
        {item.inStock ? (
          <div className="text-sm text-green-600 mt-1">In Stock</div>
        ) : (
          <div className="text-sm text-red-600 mt-1">Out of Stock</div>
        )}
        
        {item.prime && (
          <div className="text-xs text-blue-600 font-medium mt-1">
            Prime - Free Delivery
          </div>
        )}
        
        <div className="mt-2 flex items-center justify-between">
          {/* Quantity selector */}
          <div className="flex items-center border border-gray-300 rounded">
            <button 
              className="px-2 py-1 text-gray-600 hover:bg-gray-100"
              onClick={() => handleQuantityChange(item.quantity - 1)}
              disabled={item.quantity <= 1}
            >
              <Minus size={16} />
            </button>
            <span className="px-4 py-1 text-center min-w-[40px]">
              {item.quantity}
            </span>
            <button 
              className="px-2 py-1 text-gray-600 hover:bg-gray-100"
              onClick={() => handleQuantityChange(item.quantity + 1)}
            >
              <Plus size={16} />
            </button>
          </div>
          
          {/* Price */}
          <div className="text-right">
            <div className="text-lg font-semibold">
              {formatPrice(item.price * item.quantity)}
            </div>
            {item.quantity > 1 && (
              <div className="text-sm text-gray-500">
                ({formatPrice(item.price)} each)
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
