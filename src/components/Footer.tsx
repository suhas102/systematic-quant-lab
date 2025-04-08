
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-amazon-secondary text-white">
      {/* Back to top button */}
      <div className="bg-amazon-primary py-3 text-center hover:bg-amazon-primary/90 cursor-pointer">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-sm font-medium"
        >
          Back to top
        </button>
      </div>
      
      {/* Main footer content */}
      <div className="container mx-auto py-10 px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1 */}
          <div>
            <h3 className="text-lg font-bold mb-4">Get to Know Us</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/about" className="hover:text-white hover:underline">About Us</Link></li>
              <li><Link to="/careers" className="hover:text-white hover:underline">Careers</Link></li>
              <li><Link to="/blog" className="hover:text-white hover:underline">Blog</Link></li>
              <li><Link to="/investor-relations" className="hover:text-white hover:underline">Investor Relations</Link></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-lg font-bold mb-4">Make Money with Us</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/sell" className="hover:text-white hover:underline">Sell products on ShopHub</Link></li>
              <li><Link to="/affiliate" className="hover:text-white hover:underline">Become an Affiliate</Link></li>
              <li><Link to="/advertise" className="hover:text-white hover:underline">Advertise Your Products</Link></li>
              <li><Link to="/publish" className="hover:text-white hover:underline">Self-Publish with Us</Link></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-lg font-bold mb-4">Payment Products</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/card" className="hover:text-white hover:underline">ShopHub Credit Card</Link></li>
              <li><Link to="/reload" className="hover:text-white hover:underline">Reload Your Balance</Link></li>
              <li><Link to="/currency" className="hover:text-white hover:underline">Currency Converter</Link></li>
              <li><Link to="/giftcard" className="hover:text-white hover:underline">Gift Cards</Link></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="text-lg font-bold mb-4">Let Us Help You</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/account" className="hover:text-white hover:underline">Your Account</Link></li>
              <li><Link to="/orders" className="hover:text-white hover:underline">Your Orders</Link></li>
              <li><Link to="/shipping" className="hover:text-white hover:underline">Shipping Rates & Policies</Link></li>
              <li><Link to="/help" className="hover:text-white hover:underline">Help Center</Link></li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 pt-6 border-t border-gray-700 text-center text-sm text-gray-400">
          <Link to="/" className="text-xl font-bold flex items-center justify-center mb-4">
            <span className="text-amazon-accent">Shop</span>
            <span className="text-white">Hub</span>
          </Link>
          <p>© {currentYear} ShopHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
