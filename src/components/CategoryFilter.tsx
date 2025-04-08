
import { useState } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Star } from 'lucide-react';

interface CategoryFilterProps {
  onFilterChange: (filters: FilterOptions) => void;
  categories: string[];
  brands: string[];
}

export interface FilterOptions {
  categories: string[];
  brands: string[];
  price: [number, number];
  rating: number;
  freeShipping: boolean;
  prime: boolean;
}

const CategoryFilter = ({ onFilterChange, categories, brands }: CategoryFilterProps) => {
  const [filters, setFilters] = useState<FilterOptions>({
    categories: [],
    brands: [],
    price: [0, 1000],
    rating: 0,
    freeShipping: false,
    prime: false,
  });
  
  const handleCategoryChange = (category: string, checked: boolean) => {
    const updatedCategories = checked 
      ? [...filters.categories, category]
      : filters.categories.filter(c => c !== category);
    
    const updatedFilters = { ...filters, categories: updatedCategories };
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };
  
  const handleBrandChange = (brand: string, checked: boolean) => {
    const updatedBrands = checked 
      ? [...filters.brands, brand]
      : filters.brands.filter(b => b !== brand);
    
    const updatedFilters = { ...filters, brands: updatedBrands };
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };
  
  const handlePriceChange = (value: number[]) => {
    const updatedFilters = { ...filters, price: [value[0], value[1]] as [number, number] };
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };
  
  const handleRatingChange = (rating: number) => {
    const updatedFilters = { ...filters, rating };
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };
  
  const handleShippingChange = (checked: boolean) => {
    const updatedFilters = { ...filters, freeShipping: checked };
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };
  
  const handlePrimeChange = (checked: boolean) => {
    const updatedFilters = { ...filters, prime: checked };
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };
  
  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(value);
  };
  
  return (
    <div className="space-y-6">
      {/* Categories filter */}
      <div>
        <h3 className="font-semibold text-lg mb-3">Categories</h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category} className="flex items-center">
              <Checkbox 
                id={`category-${category}`}
                checked={filters.categories.includes(category)}
                onCheckedChange={(checked) => 
                  handleCategoryChange(category, checked === true)
                }
              />
              <label 
                htmlFor={`category-${category}`}
                className="ml-2 text-sm font-medium text-gray-700 cursor-pointer"
              >
                {category}
              </label>
            </div>
          ))}
        </div>
      </div>
      
      {/* Price range filter */}
      <div>
        <h3 className="font-semibold text-lg mb-3">Price Range</h3>
        <Slider 
          defaultValue={[filters.price[0], filters.price[1]]} 
          min={0} 
          max={1000} 
          step={10}
          onValueChange={handlePriceChange}
          className="mt-6"
        />
        <div className="flex justify-between mt-2 text-sm text-gray-600">
          <span>{formatPrice(filters.price[0])}</span>
          <span>{formatPrice(filters.price[1])}</span>
        </div>
      </div>
      
      {/* Brands filter */}
      <div>
        <h3 className="font-semibold text-lg mb-3">Brands</h3>
        <div className="space-y-2">
          {brands.map((brand) => (
            <div key={brand} className="flex items-center">
              <Checkbox 
                id={`brand-${brand}`}
                checked={filters.brands.includes(brand)}
                onCheckedChange={(checked) => 
                  handleBrandChange(brand, checked === true)
                }
              />
              <label 
                htmlFor={`brand-${brand}`}
                className="ml-2 text-sm font-medium text-gray-700 cursor-pointer"
              >
                {brand}
              </label>
            </div>
          ))}
        </div>
      </div>
      
      {/* Customer Rating filter */}
      <div>
        <h3 className="font-semibold text-lg mb-3">Customer Rating</h3>
        <div className="space-y-2">
          {[4, 3, 2, 1].map((rating) => (
            <div 
              key={rating} 
              className="flex items-center cursor-pointer" 
              onClick={() => handleRatingChange(rating)}
            >
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    className={i < rating ? "fill-amazon-accent text-amazon-accent" : "text-gray-300"} 
                  />
                ))}
              </div>
              <span className="ml-2 text-sm text-gray-700">& Up</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Shipping Options */}
      <div>
        <h3 className="font-semibold text-lg mb-3">Shipping Options</h3>
        <div className="space-y-2">
          <div className="flex items-center">
            <Checkbox 
              id="free-shipping"
              checked={filters.freeShipping}
              onCheckedChange={(checked) => 
                handleShippingChange(checked === true)
              }
            />
            <label 
              htmlFor="free-shipping"
              className="ml-2 text-sm font-medium text-gray-700 cursor-pointer"
            >
              Free Shipping
            </label>
          </div>
          <div className="flex items-center">
            <Checkbox 
              id="prime"
              checked={filters.prime}
              onCheckedChange={(checked) => 
                handlePrimeChange(checked === true)
              }
            />
            <label 
              htmlFor="prime"
              className="ml-2 text-sm font-medium text-gray-700 cursor-pointer flex items-center"
            >
              <span>Prime</span>
              <span className="ml-1 text-xs text-blue-600">✓</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryFilter;
