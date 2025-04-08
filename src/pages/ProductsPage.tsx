
import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductGrid from '@/components/ProductGrid';
import CategoryFilter, { FilterOptions } from '@/components/CategoryFilter';
import { mockProducts, getCategories, getBrands } from '@/data/mockProducts';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ProductsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [products, setProducts] = useState(mockProducts);
  const [filteredProducts, setFilteredProducts] = useState(mockProducts);
  const [categories, setCategories] = useState<string[]>([]);
  const [brands, setBrands] = useState<string[]>([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;
  
  useEffect(() => {
    // Get categories and brands for filters
    setCategories(getCategories());
    setBrands(getBrands());
    
    // Check if there's a category in the URL path
    const pathParts = location.pathname.split('/');
    if (pathParts.length >= 3 && pathParts[1] === 'category') {
      const categoryFromUrl = decodeURIComponent(pathParts[2]);
      // Filter products by category from URL
      const filteredByCategory = mockProducts.filter(
        product => product.category.toLowerCase() === categoryFromUrl.toLowerCase()
      );
      setProducts(filteredByCategory);
      setFilteredProducts(filteredByCategory);
    } else {
      setProducts(mockProducts);
      setFilteredProducts(mockProducts);
    }
  }, [location.pathname]);
  
  const handleFilterChange = (filters: FilterOptions) => {
    let filtered = [...products];
    
    // Filter by categories if selected
    if (filters.categories.length > 0) {
      filtered = filtered.filter(product => 
        filters.categories.includes(product.category)
      );
    }
    
    // Filter by brands if selected
    if (filters.brands.length > 0) {
      filtered = filtered.filter(product => 
        filters.brands.includes(product.brand)
      );
    }
    
    // Filter by price range
    filtered = filtered.filter(product => 
      product.price >= filters.price[0] && product.price <= filters.price[1]
    );
    
    // Filter by rating
    if (filters.rating > 0) {
      filtered = filtered.filter(product => product.rating >= filters.rating);
    }
    
    // Filter by free shipping
    if (filters.freeShipping) {
      filtered = filtered.filter(product => product.freeShipping);
    }
    
    // Filter by prime
    if (filters.prime) {
      filtered = filtered.filter(product => product.prime);
    }
    
    setFilteredProducts(filtered);
    // Reset to first page when filters change
    setCurrentPage(1);
  };
  
  // Calculate pagination
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  
  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    // Scroll to top when changing pages
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const pathParts = location.pathname.split('/');
  const categoryTitle = pathParts.length >= 3 && pathParts[1] === 'category' 
    ? decodeURIComponent(pathParts[2])
    : 'All Products';
  
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-8">
          {/* Mobile filter toggle */}
          <div className="md:hidden mb-4">
            <Button 
              variant="outline" 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="w-full"
            >
              {isFilterOpen ? 'Hide Filters' : 'Show Filters'}
            </Button>
          </div>
          
          <div className="flex flex-col md:flex-row gap-8">
            {/* Filters - hidden on mobile unless toggled */}
            <aside className={`md:w-1/4 lg:w-1/5 ${isFilterOpen ? 'block' : 'hidden'} md:block`}>
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-lg font-semibold mb-6">Filter Products</h2>
                <CategoryFilter 
                  onFilterChange={handleFilterChange}
                  categories={categories}
                  brands={brands}
                />
              </div>
            </aside>
            
            {/* Products */}
            <div className="md:w-3/4 lg:w-4/5">
              <div className="mb-6">
                <h1 className="text-2xl font-bold mb-2">{categoryTitle}</h1>
                <p className="text-gray-600">{filteredProducts.length} products found</p>
              </div>
              
              <ProductGrid products={currentProducts} />
              
              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center mt-8">
                  <nav className="flex items-center">
                    <Button 
                      variant="outline" 
                      size="icon"
                      onClick={() => paginate(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="mr-2"
                    >
                      <ChevronLeft size={16} />
                    </Button>
                    
                    <div className="flex space-x-1">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                        <Button
                          key={pageNum}
                          variant={pageNum === currentPage ? "default" : "outline"}
                          size="sm"
                          onClick={() => paginate(pageNum)}
                          className={pageNum === currentPage ? "bg-amazon-accent text-black" : ""}
                        >
                          {pageNum}
                        </Button>
                      ))}
                    </div>
                    
                    <Button 
                      variant="outline" 
                      size="icon"
                      onClick={() => paginate(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="ml-2"
                    >
                      <ChevronRight size={16} />
                    </Button>
                  </nav>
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

export default ProductsPage;
