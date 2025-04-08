
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FeaturedProducts from '@/components/FeaturedProducts';
import ProductGrid from '@/components/ProductGrid';
import { Button } from '@/components/ui/button';
import { getFeaturedProducts, getTopRatedProducts, getNewArrivals } from '@/data/mockProducts';

const Index = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [topRatedProducts, setTopRatedProducts] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const navigate = useNavigate();
  
  useEffect(() => {
    // In a real app, these would be API calls
    setFeaturedProducts(getFeaturedProducts(8));
    setTopRatedProducts(getTopRatedProducts(4));
    setNewArrivals(getNewArrivals(4));
  }, []);
  
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-amazon-secondary to-amazon-primary text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to ShopHub</h1>
            <p className="text-xl md:text-2xl mb-8">
              Discover amazing products at unbeatable prices
            </p>
            <div className="flex justify-center gap-4">
              <Button 
                onClick={() => navigate('/products')}
                className="amazon-button text-lg px-8 py-2"
              >
                Shop Now
              </Button>
              <Button 
                onClick={() => navigate('/deals')}
                className="amazon-button-secondary text-lg px-8 py-2"
              >
                Today's Deals
              </Button>
            </div>
          </div>
        </div>
        
        {/* Featured Products Carousel */}
        <div className="container mx-auto px-4 py-8">
          <FeaturedProducts title="Featured Products" products={featuredProducts} />
        </div>
        
        {/* Categories Grid */}
        <div className="bg-gray-100 py-10">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-6">Shop by Category</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: 'Electronics', image: 'https://loremflickr.com/320/240/electronics', path: '/category/electronics' },
                { name: 'Clothing', image: 'https://loremflickr.com/320/240/clothing', path: '/category/clothing' },
                { name: 'Home & Kitchen', image: 'https://loremflickr.com/320/240/kitchen', path: '/category/home' },
                { name: 'Books', image: 'https://loremflickr.com/320/240/books', path: '/category/books' },
              ].map((category) => (
                <div 
                  key={category.name}
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => navigate(category.path)}
                >
                  <div className="h-32 md:h-44 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-semibold text-gray-800">{category.name}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Top Rated Products */}
        <div className="container mx-auto px-4 py-10">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Top Rated Products</h2>
            <Button 
              variant="link" 
              onClick={() => navigate('/products')}
              className="text-amazon-accent hover:text-amazon-accent/80"
            >
              View all
            </Button>
          </div>
          <ProductGrid products={topRatedProducts} />
        </div>
        
        {/* New Arrivals */}
        <div className="bg-gray-100 py-10">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">New Arrivals</h2>
              <Button 
                variant="link" 
                onClick={() => navigate('/products')}
                className="text-amazon-accent hover:text-amazon-accent/80"
              >
                View all
              </Button>
            </div>
            <ProductGrid products={newArrivals} />
          </div>
        </div>
        
        {/* Promotion Banner */}
        <div className="container mx-auto px-4 py-10">
          <div className="bg-amazon-accent/10 rounded-lg p-6 md:p-8 flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0 md:mr-8">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                Join ShopHub Prime Today
              </h3>
              <p className="text-gray-600 mb-4">
                Get free shipping, exclusive deals, and more with ShopHub Prime
              </p>
              <Button className="amazon-button px-6">
                Try Prime Free
              </Button>
            </div>
            <div className="w-full md:w-1/3">
              <img 
                src="https://loremflickr.com/320/240/delivery" 
                alt="ShopHub Prime" 
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
