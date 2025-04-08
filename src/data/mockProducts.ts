
import { Product } from '@/types/product';

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Apple iPhone 13 Pro Max - 256GB - Sierra Blue",
    description: "Apple iPhone 13 Pro Max. Superfast 5G. A15 Bionic, the fastest chip in a smartphone. Super Retina XDR display with ProMotion. Durable design and the best battery life ever in an iPhone.",
    price: 1099.99,
    originalPrice: 1199.99,
    imageUrl: "https://loremflickr.com/320/240/smartphone",
    category: "Electronics",
    brand: "Apple",
    rating: 4.8,
    reviewCount: 2564,
    stock: 15,
    dateAdded: "2023-01-15",
    prime: true,
    freeShipping: true,
    images: [
      "https://loremflickr.com/320/240/smartphone?lock=1",
      "https://loremflickr.com/320/240/smartphone?lock=2",
      "https://loremflickr.com/320/240/smartphone?lock=3"
    ],
    features: [
      "6.7-inch Super Retina XDR display with ProMotion",
      "Cinematic mode in 1080p at 30 fps",
      "A15 Bionic chip",
      "Pro 12MP camera system (telephoto, wide, and ultra wide)",
      "Up to 28 hours video playback"
    ],
    inStock: true
  },
  {
    id: "2",
    name: "Samsung 55-inch QLED 4K TV - Q80A Series",
    description: "Samsung QLED 4K Smart TV with Quantum Processor 4K with 4K AI Upscaling. Quantum HDR 12X delivers our best HDR picture with detailed, stunning colors.",
    price: 899.99,
    originalPrice: 1099.99,
    imageUrl: "https://loremflickr.com/320/240/television",
    category: "Electronics",
    brand: "Samsung",
    rating: 4.6,
    reviewCount: 1283,
    stock: 8,
    dateAdded: "2023-02-10",
    prime: true,
    freeShipping: true,
    images: [
      "https://loremflickr.com/320/240/television?lock=1",
      "https://loremflickr.com/320/240/television?lock=2",
      "https://loremflickr.com/320/240/television?lock=3"
    ],
    features: [
      "Quantum Processor 4K with 4K AI Upscaling",
      "100% Color Volume with Quantum Dot",
      "Object Tracking Sound Lite",
      "Quantum HDR 12X",
      "Motion Xcelerator Turbo+"
    ],
    inStock: true
  },
  {
    id: "3",
    name: "Sony WH-1000XM4 Wireless Noise Cancelling Headphones",
    description: "Industry-leading noise cancellation with Dual Noise Sensor technology. Next-level music with Edge-AI, co-developed with Sony Music Studios Tokyo.",
    price: 279.99,
    originalPrice: 349.99,
    imageUrl: "https://loremflickr.com/320/240/headphones",
    category: "Electronics",
    brand: "Sony",
    rating: 4.9,
    reviewCount: 3756,
    stock: 22,
    dateAdded: "2023-03-05",
    prime: true,
    freeShipping: true,
    images: [
      "https://loremflickr.com/320/240/headphones?lock=1",
      "https://loremflickr.com/320/240/headphones?lock=2",
      "https://loremflickr.com/320/240/headphones?lock=3"
    ],
    features: [
      "Industry-leading noise cancellation",
      "Up to 30-hour battery life",
      "Superior call quality with precise voice pickup",
      "Wearing detection and speak-to-chat technology",
      "Touch controls for music, calls, and voice assistance"
    ],
    inStock: true
  },
  {
    id: "4",
    name: "Instant Pot Duo Plus 9-in-1 Electric Pressure Cooker",
    description: "Instant Pot Duo Plus 9-in-1 Electric Pressure Cooker, Slow Cooker, Rice Cooker, Steamer, Sauté, Yogurt Maker, Warmer & Sterilizer, 6 Quart, Stainless Steel/Black",
    price: 119.99,
    originalPrice: 149.99,
    imageUrl: "https://loremflickr.com/320/240/kitchenappliance",
    category: "Home & Kitchen",
    brand: "Instant Pot",
    rating: 4.7,
    reviewCount: 5642,
    stock: 35,
    dateAdded: "2023-01-25",
    prime: true,
    freeShipping: true,
    images: [
      "https://loremflickr.com/320/240/kitchenappliance?lock=1",
      "https://loremflickr.com/320/240/kitchenappliance?lock=2",
      "https://loremflickr.com/320/240/kitchenappliance?lock=3"
    ],
    features: [
      "9-in-1 functionality",
      "Easy-to-use control panel",
      "15 customizable Smart Programs",
      "Cooks up to 70% faster",
      "10+ safety features with UL certification"
    ],
    inStock: true
  },
  {
    id: "5",
    name: "Kindle Paperwhite (8GB) - Now with a 6.8\" display and adjustable warm light",
    description: "Kindle Paperwhite – Now with a 6.8" display and adjustable warm light, with ads. The thinnest, lightest Kindle Paperwhite yet—with a flush-front design and 300 ppi glare-free display.",
    price: 139.99,
    originalPrice: 159.99,
    imageUrl: "https://loremflickr.com/320/240/ereader",
    category: "Electronics",
    brand: "Amazon",
    rating: 4.6,
    reviewCount: 2187,
    stock: 18,
    dateAdded: "2023-02-15",
    prime: true,
    freeShipping: true,
    images: [
      "https://loremflickr.com/320/240/ereader?lock=1",
      "https://loremflickr.com/320/240/ereader?lock=2",
      "https://loremflickr.com/320/240/ereader?lock=3"
    ],
    features: [
      "6.8" display with adjustable warm light",
      "Flush-front design with 300 ppi glare-free display",
      "Up to 10 weeks of battery life",
      "20% faster page turns",
      "Waterproof (IPX8) to protect against accidental immersion"
    ],
    inStock: true
  },
  {
    id: "6",
    name: "Dyson V11 Torque Drive Cordless Vacuum Cleaner",
    description: "Dyson's most intelligent cordless vacuum. Twice the suction of any other cordless vacuum. Intelligently optimizes suction and run time across all floor types.",
    price: 599.99,
    originalPrice: 699.99,
    imageUrl: "https://loremflickr.com/320/240/vacuum",
    category: "Home & Kitchen",
    brand: "Dyson",
    rating: 4.5,
    reviewCount: 1423,
    stock: 7,
    dateAdded: "2023-03-20",
    prime: true,
    freeShipping: true,
    images: [
      "https://loremflickr.com/320/240/vacuum?lock=1",
      "https://loremflickr.com/320/240/vacuum?lock=2",
      "https://loremflickr.com/320/240/vacuum?lock=3"
    ],
    features: [
      "High Torque cleaner head",
      "Up to 60 minutes of runtime",
      "LCD screen displays run time countdown",
      "Advanced whole-machine filtration",
      "Transforms to a handheld for quick clean ups, spot cleaning and cleaning difficult places"
    ],
    inStock: true
  },
  {
    id: "7",
    name: "Nike Air Zoom Pegasus 38 Men's Running Shoes",
    description: "The road is your runway. Get ready to take flight in the workhorse with wings. Back with extra bounce that's perfect for hitting the tarmac.",
    price: 120.00,
    imageUrl: "https://loremflickr.com/320/240/shoes",
    category: "Clothing",
    brand: "Nike",
    rating: 4.4,
    reviewCount: 876,
    stock: 25,
    dateAdded: "2023-04-05",
    prime: false,
    freeShipping: true,
    images: [
      "https://loremflickr.com/320/240/shoes?lock=1",
      "https://loremflickr.com/320/240/shoes?lock=2",
      "https://loremflickr.com/320/240/shoes?lock=3"
    ],
    features: [
      "Mesh in the upper provides lightweight breathability",
      "Wider forefoot for extra comfort",
      "Nike React foam delivers responsive cushioning",
      "Midfoot webbing provides a snug fit at higher speeds",
      "Foam cushioning in the heel absorbs impact forces"
    ],
    inStock: true
  },
  {
    id: "8",
    name: "The Psychology of Money: Timeless lessons on wealth, greed, and happiness",
    description: "Doing well with money isn't necessarily about what you know. It's about how you behave. And behavior is hard to teach, even to really smart people.",
    price: 14.99,
    imageUrl: "https://loremflickr.com/320/240/book",
    category: "Books",
    brand: "Harriman House",
    rating: 4.7,
    reviewCount: 3221,
    stock: 42,
    dateAdded: "2023-01-10",
    prime: true,
    freeShipping: true,
    images: [
      "https://loremflickr.com/320/240/book?lock=1",
      "https://loremflickr.com/320/240/book?lock=2",
      "https://loremflickr.com/320/240/book?lock=3"
    ],
    features: [
      "19 short stories exploring the strange ways people think about money",
      "Hardcover, 256 pages",
      "Published by Harriman House",
      "Bestseller with over 2 million copies sold",
      "Available in Kindle, audiobook, and hardcover formats"
    ],
    inStock: true
  },
  {
    id: "9",
    name: "LEGO Star Wars: The Mandalorian The Razor Crest",
    description: "Kids can play out exciting Star Wars: The Mandalorian stories with this awesome LEGO brick version of The Razor Crest starship.",
    price: 129.99,
    originalPrice: 149.99,
    imageUrl: "https://loremflickr.com/320/240/toys",
    category: "Toys",
    brand: "LEGO",
    rating: 4.9,
    reviewCount: 1876,
    stock: 12,
    dateAdded: "2023-02-20",
    prime: true,
    freeShipping: true,
    images: [
      "https://loremflickr.com/320/240/toys?lock=1",
      "https://loremflickr.com/320/240/toys?lock=2",
      "https://loremflickr.com/320/240/toys?lock=3"
    ],
    features: [
      "1,023 pieces",
      "Includes 4 LEGO minifigures: The Mandalorian, Greef Karga, Scout Trooper and the Child",
      "Features the Mandalorian's Razor Crest gunship",
      "Age range: 10+ years",
      "Contains small parts, not for children under 3 years"
    ],
    inStock: true
  },
  {
    id: "10",
    name: "Fitbit Charge 5 Advanced Fitness & Health Tracker",
    description: "The Fitbit Charge 5 is our most advanced health and fitness tracker with built-in GPS, stress management tools, sleep tracking, 24/7 heart rate and more.",
    price: 149.95,
    originalPrice: 179.95,
    imageUrl: "https://loremflickr.com/320/240/fitnesstracker",
    category: "Electronics",
    brand: "Fitbit",
    rating: 4.3,
    reviewCount: 952,
    stock: 19,
    dateAdded: "2023-03-15",
    prime: true,
    freeShipping: true,
    images: [
      "https://loremflickr.com/320/240/fitnesstracker?lock=1",
      "https://loremflickr.com/320/240/fitnesstracker?lock=2",
      "https://loremflickr.com/320/240/fitnesstracker?lock=3"
    ],
    features: [
      "Built-in GPS",
      "24/7 heart rate tracking",
      "EDA Scan app for stress management",
      "ECG app for heart rhythm assessment",
      "Up to 7 days of battery life"
    ],
    inStock: true
  },
  {
    id: "11",
    name: "Bose QuietComfort 45 Bluetooth Wireless Noise Cancelling Headphones",
    description: "The perfect balance of quiet, comfort, and sound. Bose QuietComfort 45 headphones feature high-fidelity audio and the world's most effective noise cancelling.",
    price: 329.00,
    imageUrl: "https://loremflickr.com/320/240/headphones",
    category: "Electronics",
    brand: "Bose",
    rating: 4.7,
    reviewCount: 1432,
    stock: 14,
    dateAdded: "2023-04-10",
    prime: true,
    freeShipping: true,
    images: [
      "https://loremflickr.com/320/240/headphones?lock=4",
      "https://loremflickr.com/320/240/headphones?lock=5",
      "https://loremflickr.com/320/240/headphones?lock=6"
    ],
    features: [
      "World-class noise cancellation",
      "Up to 24 hours battery life",
      "Comfortable and lightweight design",
      "High-fidelity audio",
      "Bluetooth connectivity with up to 30 feet of range"
    ],
    inStock: true
  },
  {
    id: "12",
    name: "Nintendo Switch OLED Model",
    description: "Introducing the newest member of the Nintendo Switch family, with a vibrant 7-inch OLED screen, a wide adjustable stand, a dock with a wired LAN port, 64 GB of internal storage, and enhanced audio.",
    price: 349.99,
    imageUrl: "https://loremflickr.com/320/240/nintendoswitch",
    category: "Electronics",
    brand: "Nintendo",
    rating: 4.8,
    reviewCount: 2187,
    stock: 9,
    dateAdded: "2023-01-30",
    prime: true,
    freeShipping: true,
    images: [
      "https://loremflickr.com/320/240/nintendoswitch?lock=1",
      "https://loremflickr.com/320/240/nintendoswitch?lock=2",
      "https://loremflickr.com/320/240/nintendoswitch?lock=3"
    ],
    features: [
      "7-inch OLED screen",
      "Wide adjustable stand",
      "Wired LAN port",
      "64 GB internal storage",
      "Enhanced audio"
    ],
    inStock: true
  }
];

export const getProductById = (id: string): Product | undefined => {
  return mockProducts.find(product => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return mockProducts.filter(product => product.category.toLowerCase() === category.toLowerCase());
};

export const getCategories = (): string[] => {
  return Array.from(new Set(mockProducts.map(product => product.category)));
};

export const getBrands = (): string[] => {
  return Array.from(new Set(mockProducts.map(product => product.brand)));
};

export const getFeaturedProducts = (limit: number = 6): Product[] => {
  // In a real app, you might have a 'featured' flag on products
  // Here we'll just select random products
  const shuffled = [...mockProducts].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, limit);
};

export const getTopRatedProducts = (limit: number = 6): Product[] => {
  return [...mockProducts]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
};

export const getNewArrivals = (limit: number = 6): Product[] => {
  return [...mockProducts]
    .sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime())
    .slice(0, limit);
};

export const searchProducts = (query: string): Product[] => {
  const lowercaseQuery = query.toLowerCase();
  return mockProducts.filter(product => 
    product.name.toLowerCase().includes(lowercaseQuery) || 
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.brand.toLowerCase().includes(lowercaseQuery) ||
    product.category.toLowerCase().includes(lowercaseQuery)
  );
};
