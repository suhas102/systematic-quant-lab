
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartItem from '@/components/CartItem';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/stores/cartStore';
import { ShoppingCart, ArrowRight, CreditCard } from 'lucide-react';
import { toast } from 'sonner';

const Cart = () => {
  const { items, clearCart, getTotal } = useCartStore();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const navigate = useNavigate();
  
  const total = getTotal();
  const itemCount = items.reduce((count, item) => count + item.quantity, 0);
  
  const handleCheckout = () => {
    if (items.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }
    
    setIsCheckingOut(true);
    
    // Simulate a checkout process
    setTimeout(() => {
      toast.success("Order placed successfully!");
      clearCart();
      navigate('/');
      setIsCheckingOut(false);
    }, 2000);
  };
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };
  
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-8 flex items-center">
            <ShoppingCart size={32} className="mr-3" />
            Your Shopping Cart
          </h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart items */}
            <div className="lg:col-span-2">
              {items.length > 0 ? (
                <div className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex justify-between border-b border-gray-200 pb-4 mb-4">
                    <h2 className="text-xl font-semibold">Shopping Cart ({itemCount} {itemCount === 1 ? 'item' : 'items'})</h2>
                    <button 
                      onClick={() => {
                        clearCart();
                        toast.success("Cart cleared!");
                      }}
                      className="text-gray-500 hover:text-gray-700 text-sm"
                    >
                      Clear cart
                    </button>
                  </div>
                  
                  <div className="space-y-0">
                    {items.map((item) => (
                      <CartItem key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow-md p-8 text-center">
                  <div className="text-6xl text-gray-300 mb-4 flex justify-center">
                    <ShoppingCart size={60} />
                  </div>
                  <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
                  <p className="text-gray-600 mb-6">Looks like you haven't added anything to your cart yet.</p>
                  <Button 
                    onClick={() => navigate('/products')}
                    className="amazon-button px-6"
                  >
                    Continue Shopping
                  </Button>
                </div>
              )}
            </div>
            
            {/* Order summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
                <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Items ({itemCount}):</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping:</span>
                    <span>{items.some(item => item.prime) ? 'FREE' : formatPrice(items.length > 0 ? 8.99 : 0)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Estimated tax:</span>
                    <span>{formatPrice(total * 0.07)}</span>
                  </div>
                  
                  <div className="border-t border-gray-200 pt-3 mt-3">
                    <div className="flex justify-between font-semibold text-lg">
                      <span>Order total:</span>
                      <span>{formatPrice(total + (items.some(item => item.prime) ? 0 : (items.length > 0 ? 8.99 : 0)) + (total * 0.07))}</span>
                    </div>
                  </div>
                </div>
                
                <Button
                  onClick={handleCheckout}
                  className="amazon-button w-full py-2 flex items-center justify-center"
                  disabled={items.length === 0 || isCheckingOut}
                >
                  {isCheckingOut ? (
                    <div className="flex items-center">
                      <div className="animate-spin mr-2 h-4 w-4 border-2 border-b-transparent border-white rounded-full"></div>
                      Processing...
                    </div>
                  ) : (
                    <>
                      <CreditCard size={18} className="mr-2" />
                      Proceed to Checkout
                    </>
                  )}
                </Button>
                
                {/* Secure checkout message */}
                <div className="mt-4 text-xs text-gray-500 flex items-center justify-center">
                  <span className="mr-1">🔒</span>
                  <span>Secure Checkout</span>
                </div>
              </div>
              
              {/* Recently viewed or saved items */}
              {items.length > 0 && (
                <div className="bg-white rounded-lg shadow-md p-6 mt-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-semibold">Saved for later (0 items)</h3>
                    <button className="text-amazon-accent text-sm">View all</button>
                  </div>
                  
                  <div className="text-center py-6 text-gray-500">
                    <p>You haven't saved any items for later.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Cart;
