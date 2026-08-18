'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function CollectionsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [sortBy, setSortBy] = useState('default');
  const [cartCount, setCartCount] = useState(0);

  const collectionProducts = [
    { id: 1, name: "Ultraboost All-Terrain", priceNum: 190, price: "$190", category: "FEATURED", size: "UK 8", description: "All-weather grip with maximum responsive cushioning.", image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=600" },
    { id: 2, name: "Adizero Prime X", priceNum: 220, price: "$220", category: "PERFORMANCE", size: "UK 9", description: "Pushing the boundaries of running speed and technology.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600" },
    { id: 3, name: "NMD Runner Classic", priceNum: 150, price: "$150", category: "ORIGINALS", size: "UK 8", description: "Urban style meets top-tier comfort.", image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=600" },
    { id: 4, name: "Superstar Heritage", priceNum: 110, price: "$110", category: "HERITAGE", size: "UK 10", description: "The iconic shell-toe design built for generations.", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=600" },
    { id: 5, name: "Galaxy 6 Pro", priceNum: 75, price: "$75", category: "DAILY RUN", size: "UK 7", description: "Lightweight and breathable for all-day wear.", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=600" },
    { id: 6, name: "Stan Smith Edition", priceNum: 130, price: "$130", category: "LIFESTYLE", size: "UK 9", description: "Clean, minimalist court-inspired look.", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=600" },
    { id: 7, name: "Duramo Speed Elite", priceNum: 90, price: "$90", category: "TRAINING", size: "UK 8", description: "Fast support for gym workouts.", image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=600" },
    { id: 8, name: "Forum Low OG", priceNum: 100, price: "$100", category: "BASKETBALL", size: "UK 10", description: "80s hoops legacy styled for the streets.", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=600" },
    { id: 9, name: "ZXZ 90 Runner", priceNum: 120, price: "$120", category: "VINTAGE", size: "UK 8", description: "Retro-inspired cushioning comfort.", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=600" },
    { id: 10, name: "Adizero Adios Pro", priceNum: 250, price: "$250", category: "MARATHON", size: "UK 9", description: "Elite marathon racing shoes.", image: "https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?auto=format&fit=crop&q=80&w=600" },
    { id: 11, name: "Terrex Agravic Flow", priceNum: 140, price: "$140", category: "OUTDOOR", size: "UK 11", description: "Trail running grip and stability.", image: "https://images.unsplash.com/photo-1514989940723-e8e5eb6ab561?auto=format&fit=crop&q=80&w=600" },
    { id: 12, name: "AlphaBounce+ Lux", priceNum: 105, price: "$105", category: "ATHLETICS", size: "UK 8", description: "Flexible multi-directional support.", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=600" }
  ];

  // Add to Wishlist Handler function
  const addToWishlist = (product: any) => {
    const existing = JSON.parse(localStorage.getItem('user_wishlist') || '[]');
    if (!existing.some((item: any) => item.id === product.id)) {
      existing.push(product);
      localStorage.setItem('user_wishlist', JSON.stringify(existing));
      alert(`Successfully added ${product.name} to your Wishlist! ❤️`);
    } else {
      alert('This product is already in your Wishlist! ✨');
    }
  };

  const filteredProducts = collectionProducts.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'low-high') return a.priceNum - b.priceNum;
    if (sortBy === 'high-low') return b.priceNum - a.priceNum;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return 0;
  });

  const categories = ['ALL', 'FEATURED', 'PERFORMANCE', 'ORIGINALS', 'HERITAGE', 'LIFESTYLE'];

  return (
    <div className="min-h-screen bg-[#070b19] text-white p-8 md:p-12 font-sans selection:bg-emerald-400 selection:text-black">
      {/* Header */}
      <div className="max-w-7xl mx-auto flex justify-between items-center border-b border-gray-800 pb-6 mb-10">
        <div className="text-xl font-bold tracking-widest text-emerald-400">PREMIUM COLLECTION CATALOG</div>
        <div className="flex gap-4">
          <Link href="/wishlist" className="bg-red-500/20 text-red-400 border border-red-500/30 px-4 py-2 rounded-full text-sm font-semibold hover:bg-red-500 hover:text-white transition">
            ❤️ My Wishlist
          </Link>
          <Link href="/" className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-emerald-400 transition">
            Back to Home
          </Link>
        </div>
      </div>

      {/* Hero Intro */}
      <div className="max-w-7xl mx-auto mb-8">
        <span className="text-emerald-400 text-xs font-bold tracking-widest uppercase">Shop with advanced filters</span>
        <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-4">Discover Styles with Smart Filters</h1>
        
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-[#0f172a] border border-gray-800 p-4 rounded-2xl">
          <input 
            type="text" 
            placeholder="Search shoes by name or category..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-gray-900 border border-gray-700 px-4 py-2.5 rounded-xl text-sm w-full md:w-96 text-white focus:outline-none focus:border-emerald-400"
          />

          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <span className="text-xs text-gray-400 font-bold uppercase">Sort By:</span>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-gray-900 border border-gray-700 text-white text-xs px-4 py-2.5 rounded-xl focus:outline-none focus:border-emerald-400"
            >
              <option value="default">Featured / Default</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
              <option value="name">Alphabetical (A-Z)</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                selectedCategory === cat 
                  ? 'bg-emerald-400 text-black shadow-lg shadow-emerald-400/20' 
                  : 'bg-[#0f172a] text-gray-300 border border-gray-800 hover:border-gray-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {sortedProducts.length === 0 ? (
          <div className="col-span-full text-center py-20 text-gray-400 text-xl">
            No matching products found for your filter. Try resetting filters!
          </div>
        ) : (
          sortedProducts.map((item) => (
            <div key={item.id} className="bg-[#0f172a] border border-gray-800 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-emerald-500 transition duration-300 shadow-xl group">
              <div className="relative h-72 w-full bg-gray-900 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
                />
                <span className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {item.category}
                </span>
                {/* Quick Add to Wishlist Heart Button */}
                <button 
                  onClick={() => addToWishlist(item)}
                  className="absolute top-3 left-3 bg-black/60 hover:bg-red-600 backdrop-blur-md text-white w-9 h-9 rounded-full flex items-center justify-center transition shadow-md"
                  title="Add to Wishlist"
                >
                  ❤️
                </button>
              </div>
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                  <p className="text-gray-400 text-sm mb-6 leading-relaxed">{item.description}</p>
                </div>
                <div className="flex justify-between items-center border-t border-gray-800 pt-4">
                  <span className="text-2xl font-bold text-emerald-400">{item.price}</span>
                  <Link href={`/collections/${item.id}`} className="bg-emerald-400 text-black px-4 py-2 rounded-full text-sm font-bold hover:bg-emerald-500 transition text-center">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}