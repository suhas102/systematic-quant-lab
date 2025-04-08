
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Search, Menu, X, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/stores/cartStore';
import { Input } from '@/components/ui/input';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { items } = useCartStore();
  
  const cartItemsCount = items.reduce((total, item) => total + item.quantity, 0);
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle search
    console.log('Searching for:', searchQuery);
    // You would typically redirect to search results page
  };

  return (
    <nav className="bg-amazon-secondary text-white">
      {/* Top navbar */}
      <div className="container mx-auto px-4 py-2 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold flex items-center">
          <span className="text-amazon-accent">Shop</span>
          <span>Hub</span>
        </Link>

        {/* Search bar - hide on mobile */}
        <form 
          onSubmit={handleSearchSubmit} 
          className="hidden md:flex flex-grow mx-4 max-w-3xl relative"
        >
          <Input
            type="text"
            placeholder="Search products..."
            className="w-full rounded-l-md text-black border-0"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Button 
            type="submit" 
            className="bg-amazon-accent hover:bg-amazon-accent/90 text-black rounded-r-md rounded-l-none"
          >
            <Search size={20} />
          </Button>
        </form>

        {/* Nav links - desktop */}
        <div className="hidden md:flex items-center space-x-4">
          <Link to="/account" className="hover:text-amazon-accent flex items-center">
            <User size={20} className="mr-1" />
            <span>Account</span>
          </Link>
          <Link to="/cart" className="hover:text-amazon-accent flex items-center relative">
            <ShoppingCart size={20} className="mr-1" />
            <span>Cart</span>
            {cartItemsCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-amazon-accent text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartItemsCount}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden" onClick={toggleMenu}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile search - show only on mobile */}
      <div className="md:hidden px-4 pb-2">
        <form onSubmit={handleSearchSubmit} className="flex">
          <Input
            type="text"
            placeholder="Search products..."
            className="w-full rounded-l-md text-black border-0"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Button 
            type="submit" 
            className="bg-amazon-accent hover:bg-amazon-accent/90 text-black rounded-r-md rounded-l-none"
          >
            <Search size={18} />
          </Button>
        </form>
      </div>

      {/* Categories navbar */}
      <div className="bg-amazon-primary px-4 py-2">
        <div className="container mx-auto flex items-center">
          <div className="hidden md:flex space-x-6 text-sm">
            <Link to="/products" className="hover:text-amazon-accent">All Products</Link>
            <Link to="/category/electronics" className="hover:text-amazon-accent">Electronics</Link>
            <Link to="/category/clothing" className="hover:text-amazon-accent">Clothing</Link>
            <Link to="/category/books" className="hover:text-amazon-accent">Books</Link>
            <Link to="/category/home" className="hover:text-amazon-accent">Home & Kitchen</Link>
            <Link to="/category/toys" className="hover:text-amazon-accent">Toys</Link>
          </div>
          <div className="md:hidden text-sm font-medium">
            <Link to="/products" className="hover:text-amazon-accent">Browse All</Link>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-amazon-secondary text-white absolute top-[116px] left-0 w-full z-50 shadow-lg">
          <div className="flex flex-col p-4 space-y-3">
            <Link to="/account" className="py-2 px-4 hover:bg-amazon-primary flex items-center" onClick={toggleMenu}>
              <User size={18} className="mr-2" />
              Account
            </Link>
            <Link to="/cart" className="py-2 px-4 hover:bg-amazon-primary flex items-center" onClick={toggleMenu}>
              <ShoppingCart size={18} className="mr-2" />
              Cart ({cartItemsCount})
            </Link>
            <div className="border-t border-gray-700 pt-2">
              <h3 className="px-4 py-1 text-xs uppercase text-gray-400">Categories</h3>
              <Link to="/products" className="py-2 px-4 hover:bg-amazon-primary block" onClick={toggleMenu}>All Products</Link>
              <Link to="/category/electronics" className="py-2 px-4 hover:bg-amazon-primary block" onClick={toggleMenu}>Electronics</Link>
              <Link to="/category/clothing" className="py-2 px-4 hover:bg-amazon-primary block" onClick={toggleMenu}>Clothing</Link>
              <Link to="/category/books" className="py-2 px-4 hover:bg-amazon-primary block" onClick={toggleMenu}>Books</Link>
              <Link to="/category/home" className="py-2 px-4 hover:bg-amazon-primary block" onClick={toggleMenu}>Home & Kitchen</Link>
              <Link to="/category/toys" className="py-2 px-4 hover:bg-amazon-primary block" onClick={toggleMenu}>Toys</Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
