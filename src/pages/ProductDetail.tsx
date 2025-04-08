
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Star, ShoppingCart, Heart, Truck, Package, Check } from 'lucide-react';
import { Product } from '@/types/product';
import { getProductById, getSimilarProducts, getTopRatedProducts } from '@/data/mockProducts';
import { useCartStore } from '@/stores/cartStore';
import { toast } from 'sonner';
import ProductGrid from '@/components/ProductGrid';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [mainImage, setMainImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const { addItem } = useCartStore();
  const navigate = useNavigate();
  
  useEffect(() => {
    if (id) {
      const fetchedProduct = getProductById(id);
      if (fetchedProduct) {
        setProduct(fetchedProduct);
        setMainImage(fetchedProduct.imageUrl);
        // In a real app, you'd fetch similar products based on category/tags
        setRelatedProducts(getTopRatedProducts(4));
      } else {
        navigate('/not-found');
      }
    }
  }, [id, navigate]);
  
  const handleAddToCart = () => {
    if (product) {
      // Add quantity times
      for (let i = 0; i < quantity; i++) {
        addItem(product);
      }
      toast.success(`Added ${quantity} ${quantity > 1 ? 'items' : 'item'} to cart!`);
    }
  };
  
  const handleBuyNow = () => {
    if (product) {
      addItem(product);
      navigate('/cart');
    }
  };
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };
  
  if (!product) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-12 flex-grow">
          <div className="text-center">
            <p className="text-xl text-gray-600">Loading product...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }
  
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-8">
          {/* Breadcrumbs */}
          <div className="text-sm text-gray-500 mb-6">
            <button onClick={() => navigate('/')} className="hover:text-amazon-accent">Home</button>
            <span className="mx-2">/</span>
            <button onClick={() => navigate('/category/' + product.category.toLowerCase())} className="hover:text-amazon-accent">
              {product.category}
            </button>
            <span className="mx-2">/</span>
            <span className="text-gray-700">{product.name}</span>
          </div>
          
          {/* Product detail section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* Product images */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg overflow-hidden shadow-md mb-4">
                <img 
                  src={mainImage} 
                  alt={product.name} 
                  className="w-full h-auto object-contain p-4"
                  style={{ height: '400px' }}
                />
              </div>
              
              {/* Thumbnail images */}
              {product.images && product.images.length > 0 && (
                <div className="grid grid-cols-5 gap-2">
                  {[product.imageUrl, ...product.images].map((img, index) => (
                    <div 
                      key={index}
                      className={`border-2 rounded cursor-pointer overflow-hidden ${mainImage === img ? 'border-amazon-accent' : 'border-gray-200'}`}
                      onClick={() => setMainImage(img)}
                    >
                      <img 
                        src={img} 
                        alt={`${product.name} thumbnail ${index}`}
                        className="w-full h-16 object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {/* Product info */}
            <div className="lg:col-span-1">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">{product.name}</h1>
              
              <div className="mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={18} 
                      className={i < product.rating ? "fill-amazon-accent text-amazon-accent" : "text-gray-300"} 
                    />
                  ))}
                  <span className="ml-2 text-blue-600 hover:underline cursor-pointer">
                    {product.reviewCount} ratings
                  </span>
                </div>
              </div>
              
              <div className="border-b border-gray-200 pb-4 mb-4">
                <div className="text-3xl font-semibold text-amazon-accent mb-1">
                  {formatPrice(product.price)}
                </div>
                
                {product.originalPrice && product.originalPrice > product.price && (
                  <div className="flex items-center">
                    <span className="text-gray-500 line-through mr-2">
                      {formatPrice(product.originalPrice)}
                    </span>
                    <span className="text-green-600 font-medium">
                      Save {formatPrice(product.originalPrice - product.price)} ({Math.round((1 - product.price / product.originalPrice) * 100)}%)
                    </span>
                  </div>
                )}
              </div>
              
              <div className="mb-6">
                <p className="text-gray-700 mb-4">{product.description}</p>
                
                {/* Product features */}
                {product.features && product.features.length > 0 && (
                  <div className="mb-4">
                    <h3 className="font-semibold text-gray-800 mb-2">Features:</h3>
                    <ul className="list-disc pl-5 space-y-1">
                      {product.features.map((feature, index) => (
                        <li key={index} className="text-gray-600">{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
            
            {/* Buy box */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="text-2xl font-semibold mb-2">
                  {formatPrice(product.price)}
                </div>
                
                {product.originalPrice && product.originalPrice > product.price && (
                  <div className="text-green-600 font-medium mb-4">
                    You save: {formatPrice(product.originalPrice - product.price)}
                  </div>
                )}
                
                {/* Delivery info */}
                <div className="mb-4">
                  {product.prime ? (
                    <div className="flex items-center text-blue-600 mb-1">
                      <Check size={18} className="mr-2" />
                      <span className="font-medium">Prime - FREE Delivery</span>
                    </div>
                  ) : product.freeShipping ? (
                    <div className="flex items-center text-gray-700 mb-1">
                      <Truck size={18} className="mr-2" />
                      <span>FREE Delivery</span>
                    </div>
                  ) : (
                    <div className="flex items-center text-gray-700 mb-1">
                      <Truck size={18} className="mr-2" />
                      <span>Delivery fees apply</span>
                    </div>
                  )}
                  
                  <div className="text-gray-700">
                    Delivery by: {new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                  </div>
                </div>
                
                {/* Stock status */}
                <div className="mb-6">
                  {product.inStock ? (
                    <div className="text-green-600 font-medium">In Stock</div>
                  ) : (
                    <div className="text-red-600 font-medium">Out of Stock</div>
                  )}
                </div>
                
                {/* Quantity selector */}
                <div className="mb-4">
                  <label className="block text-gray-700 mb-2">Quantity:</label>
                  <select
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full border border-gray-300 rounded-md py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-amazon-accent focus:border-transparent"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <option key={num} value={num}>
                        {num}
                      </option>
                    ))}
                  </select>
                </div>
                
                {/* Action buttons */}
                <div className="space-y-3">
                  <Button 
                    onClick={handleAddToCart}
                    className="amazon-button w-full py-2"
                    disabled={!product.inStock}
                  >
                    <ShoppingCart size={18} className="mr-2" />
                    Add to Cart
                  </Button>
                  
                  <Button 
                    onClick={handleBuyNow}
                    className="bg-amazon-accent hover:bg-amazon-accent/90 text-black font-medium w-full py-2 rounded-full transition-colors duration-200"
                    disabled={!product.inStock}
                  >
                    Buy Now
                  </Button>
                  
                  <Button 
                    variant="outline"
                    className="w-full py-2 text-gray-700"
                  >
                    <Heart size={18} className="mr-2" />
                    Add to Wish List
                  </Button>
                </div>
                
                {/* Secure transaction */}
                <div className="mt-4 text-sm text-gray-600 flex items-start">
                  <Package size={16} className="mr-2 mt-0.5" />
                  <span>Secure transaction. Return policy: Eligible for Return, Refund or Replacement.</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Product details tabs */}
          <div className="mb-12">
            <Tabs defaultValue="description">
              <TabsList className="w-full mb-6 border-b">
                <TabsTrigger value="description" className="text-lg">Description</TabsTrigger>
                <TabsTrigger value="specifications" className="text-lg">Specifications</TabsTrigger>
                <TabsTrigger value="reviews" className="text-lg">Customer Reviews</TabsTrigger>
              </TabsList>
              
              <TabsContent value="description" className="p-4">
                <div className="prose max-w-none">
                  <p className="text-gray-700 leading-relaxed">{product.description}</p>
                  
                  {product.features && product.features.length > 0 && (
                    <>
                      <h3 className="text-xl font-semibold mt-6 mb-3">Features:</h3>
                      <ul className="list-disc pl-6 space-y-2">
                        {product.features.map((feature, index) => (
                          <li key={index} className="text-gray-600">{feature}</li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </TabsContent>
              
              <TabsContent value="specifications" className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">General</h3>
                    <table className="w-full">
                      <tbody>
                        <tr className="border-b border-gray-200">
                          <td className="py-2 pr-6 font-medium text-gray-600">Brand</td>
                          <td className="py-2 text-gray-800">{product.brand}</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-2 pr-6 font-medium text-gray-600">Category</td>
                          <td className="py-2 text-gray-800">{product.category}</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-2 pr-6 font-medium text-gray-600">Date Added</td>
                          <td className="py-2 text-gray-800">{new Date(product.dateAdded).toLocaleDateString()}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Additional Information</h3>
                    <table className="w-full">
                      <tbody>
                        <tr className="border-b border-gray-200">
                          <td className="py-2 pr-6 font-medium text-gray-600">Prime Eligible</td>
                          <td className="py-2 text-gray-800">{product.prime ? 'Yes' : 'No'}</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-2 pr-6 font-medium text-gray-600">Free Shipping</td>
                          <td className="py-2 text-gray-800">{product.freeShipping ? 'Yes' : 'No'}</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-2 pr-6 font-medium text-gray-600">Stock Status</td>
                          <td className="py-2 text-gray-800">{product.inStock ? 'In Stock' : 'Out of Stock'}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="reviews" className="p-4">
                <div className="flex flex-col md:flex-row gap-8">
                  {/* Rating summary */}
                  <div className="md:w-1/3">
                    <div className="text-center mb-6">
                      <div className="text-5xl font-bold text-gray-800 mb-2">{product.rating.toFixed(1)}</div>
                      <div className="flex justify-center mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            size={24} 
                            className={i < Math.round(product.rating) ? "fill-amazon-accent text-amazon-accent" : "text-gray-300"} 
                          />
                        ))}
                      </div>
                      <div className="text-sm text-gray-500">{product.reviewCount} ratings</div>
                    </div>
                    
                    {/* Rating bars */}
                    <div className="space-y-2">
                      {[5, 4, 3, 2, 1].map((star) => (
                        <div key={star} className="flex items-center">
                          <div className="w-1/4 text-sm text-gray-600">{star} star</div>
                          <div className="w-1/2 mx-2">
                            <div className="h-2 bg-gray-200 rounded overflow-hidden">
                              <div 
                                className="h-full bg-amazon-accent" 
                                style={{ width: `${Math.random() * 100}%` }}
                              ></div>
                            </div>
                          </div>
                          <div className="w-1/4 text-sm text-gray-600">{Math.floor(Math.random() * 100)}%</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Reviews */}
                  <div className="md:w-2/3">
                    <h3 className="text-xl font-semibold mb-4">Top reviews</h3>
                    <div className="space-y-6">
                      {/* We'll use mock reviews for now */}
                      {[1, 2, 3].map((reviewId) => (
                        <div key={reviewId} className="border-b border-gray-200 pb-6">
                          <div className="flex items-center mb-2">
                            <div className="rounded-full bg-gray-200 w-10 h-10 flex items-center justify-center text-gray-600 font-bold mr-3">
                              {String.fromCharCode(64 + reviewId)}
                            </div>
                            <div className="text-sm text-gray-600">Customer {reviewId}</div>
                          </div>
                          
                          <div className="flex items-center mb-2">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                size={16} 
                                className={i < 5 - (reviewId % 2) ? "fill-amazon-accent text-amazon-accent" : "text-gray-300"} 
                              />
                            ))}
                            <span className="ml-2 font-semibold text-gray-800">
                              Great {reviewId === 1 ? 'product' : reviewId === 2 ? 'purchase' : 'value'}!
                            </span>
                          </div>
                          
                          <div className="text-sm text-gray-500 mb-2">
                            Reviewed on {new Date(Date.now() - reviewId * 5 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                          </div>
                          
                          <div className="text-gray-700">
                            {reviewId === 1 ? (
                              "This product exceeded my expectations. The quality is fantastic and it works exactly as described. Shipping was quick and the packaging was secure. I would definitely buy from this seller again."
                            ) : reviewId === 2 ? (
                              "I'm very pleased with this purchase. The price was reasonable and the product quality is excellent. It has all the features I was looking for and so far has been very reliable."
                            ) : (
                              "Great value for the money. This product does everything it claims to do and seems well-built. Setup was easy and the instructions were clear. Would recommend to others looking for similar items."
                            )}
                          </div>
                          
                          <div className="mt-2 text-sm">
                            <span className="text-gray-500">
                              {Math.floor(Math.random() * 100) + 10} people found this helpful
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
          
          {/* Related products */}
          <div>
            <h2 className="text-2xl font-bold mb-6">You might also like</h2>
            <ProductGrid products={relatedProducts} />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ProductDetail;
