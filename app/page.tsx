'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import SearchBar from './components/SearchBar';
import { motion } from 'framer-motion';

// Default Fallback Products taaki agar backend band bhi ho toh website par kabhi error na aaye
const defaultProducts = [
  { id: 1, name: "Ultraboost All-Terrain", price: "$180", category: "Running", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600", description: "Ultimate cushioning and comfort." },
  { id: 2, name: "Adizero Boston 12", price: "$160", category: "Performance", image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=600", description: "Built for fast training runs." },
  { id: 3, name: "NMD_R1 V3", price: "$140", category: "Originals", image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=600", description: "Futuristic streetwear style." },
  { id: 4, name: "Superstar Classic", price: "$100", category: "Lifestyle", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=600", description: "The iconic shell-toe design." }
];

export default function Home() {
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [darkMode, setDarkMode] = useState(true);
  const [featuredProducts, setFeaturedProducts] = useState<any[]>(defaultProducts);

  useEffect(() => {
    const savedTheme = localStorage.getItem('site_theme');
    if (savedTheme === 'light') {
      setDarkMode(false);
    }

    // Direct Backend Fetch with Safe Error Handling
    fetch('http://localhost:5000/api/products')
      .then(async (res) => {
        const text = await res.text();
        try {
          const data = JSON.parse(text);
          if (Array.isArray(data) && data.length > 0) {
            setFeaturedProducts(data);
          }
        } catch (e) {
          console.error("Backend returned non-JSON response, using default products.");
        }
      })
      .catch(err => {
        console.log("Backend offline, running smoothly with local products.");
      });
  }, []);

  const toggleTheme = () => {
    const newTheme = !darkMode;
    setDarkMode(newTheme);
    localStorage.setItem('site_theme', newTheme ? 'dark' : 'light');
  };

  const handleAddToCart = (productName: string) => {
    setCartCount(prev => prev + 1);
    alert(`Successfully added ${productName} to Cart! 🛒`);
  };

  const handleAddToWishlist = (productName: string) => {
    setWishlistCount(prev => prev + 1);
    alert(`Added ${productName} to your Wishlist! ❤️`);
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-[#070b19] text-white' : 'bg-gray-100 text-gray-900'} font-sans transition-colors duration-300 overflow-x-hidden`}>
      
      {/* Navbar */}
      <nav className={`max-w-7xl mx-auto px-6 py-6 flex justify-between items-center border-b ${darkMode ? 'border-gray-800/60 bg-[#070b19]/80' : 'border-gray-300 bg-white/80'} backdrop-blur-md sticky top-0 z-50`}>
        <div className="text-2xl font-black tracking-wider text-emerald-400 flex items-center gap-2">
          ADIDAS <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
        </div>

        <div className="hidden md:flex gap-8 text-sm font-semibold tracking-wide items-center">
          <Link href="/men" className="hover:text-emerald-400 transition">Men</Link>
          <Link href="/women" className="hover:text-emerald-400 transition">Women</Link>
          <Link href="/collections" className="hover:text-emerald-400 transition">Collections</Link>
          <Link href="/sale" className="hover:text-emerald-400 transition text-red-500">Sale 🔥</Link>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={toggleTheme}
            className={`px-3.5 py-2 rounded-full text-xs font-bold transition shadow-md flex items-center gap-1.5 ${darkMode ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
          >
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>

          <Link href="/wishlist" className={`px-4 py-2 rounded-full text-xs font-black transition shadow-lg flex items-center gap-1.5 ${darkMode ? 'bg-gray-800 text-red-400 hover:bg-gray-700' : 'bg-gray-200 text-red-600 hover:bg-gray-300'}`}>
            ❤️ ({wishlistCount})
          </Link>

          <Link href="/checkout" className="bg-emerald-400 text-black px-4 py-2 rounded-full text-xs font-black hover:bg-emerald-500 transition shadow-lg flex items-center gap-1.5">
            Cart ({cartCount}) 🛒
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.8 }}
        className="relative min-h-[75vh] flex items-center px-6 py-12 max-w-7xl mx-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full">
          <div>
            <span className="bg-emerald-400/20 text-emerald-400 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-emerald-400/40 inline-block mb-6">
              ⚡ ADIDAS STORE LIVE
            </span>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6 leading-[1.1]">
              Elevate every run with <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">iconic sneakers</span>.
            </h1>
            <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} text-base mb-6 font-medium leading-relaxed`}>
              Discover ultimate comfort, futuristic streetwear styles, and high-performance footwear.
            </p>
            
            <SearchBar />

            <div className="mt-6 flex flex-wrap gap-6 text-xs font-bold text-gray-400">
              <span>✨ 100% Original Products</span>
              <span>🚚 Free Express Shipping</span>
              <span>🔄 Easy 30-Day Returns</span>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=700" 
              alt="Featured Sneaker" 
              className="w-full max-w-md rounded-3xl shadow-2xl transform rotate-6 hover:rotate-0 transition duration-500 object-cover border border-emerald-500/30"
            />
          </div>
        </div>
      </motion.section>

      {/* Products Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 border-t border-gray-800/50">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl md:text-4xl font-black">Featured Inventory</h2>
          <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-3 py-1.5 rounded-full border border-emerald-400/20">
            {featuredProducts.length} Items Live
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((item) => (
            <div key={item.id} className={`${darkMode ? 'bg-[#0f172a] border-gray-800' : 'bg-white border-gray-300'} border rounded-3xl overflow-hidden flex flex-col justify-between shadow-xl hover:border-emerald-400/50 transition duration-300`}>
              <div className="relative h-60 bg-gray-900 overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover hover:scale-105 transition duration-500" />
                <button 
                  onClick={() => handleAddToWishlist(item.name)}
                  className="absolute top-3 right-3 bg-black/60 hover:bg-black p-2 rounded-full text-red-400 transition"
                  title="Add to Wishlist"
                >
                  ❤️
                </button>
              </div>
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className={`text-lg font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{item.name}</h3>
                  <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-xs mb-6 line-clamp-2`}>{item.description}</p>
                </div>
                <div className="pt-4 border-t border-gray-700/40 flex items-center justify-between">
                  <span className="text-xl font-black text-emerald-400">{item.price}</span>
                  <button 
                    onClick={() => handleAddToCart(item.name)}
                    className="bg-emerald-400 text-black px-4 py-2.5 rounded-full text-xs font-black hover:bg-emerald-500 transition shadow-lg"
                  >
                    Add to Cart 🛒
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Cards Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className={`${darkMode ? 'bg-[#0f172a] border-gray-800' : 'bg-white border-gray-300'} border p-8 rounded-3xl shadow-lg`}>
            <div className="text-3xl mb-4">🚀</div>
            <h3 className="text-xl font-bold mb-2">Lightning Fast Delivery</h3>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Get your favorite Adidas sneakers delivered to your doorstep within 48 hours guaranteed.
            </p>
          </div>
          <div className={`${darkMode ? 'bg-[#0f172a] border-gray-800' : 'bg-white border-gray-300'} border p-8 rounded-3xl shadow-lg`}>
            <div className="text-3xl mb-4">🛡️</div>
            <h3 className="text-xl font-bold mb-2">Authentic Guarantee</h3>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Every single pair of shoes is 100% verified authentic and sourced directly from official manufacturers.
            </p>
          </div>
          <div className={`${darkMode ? 'bg-[#0f172a] border-gray-800' : 'bg-white border-gray-300'} border p-8 rounded-3xl shadow-lg`}>
            <div className="text-3xl mb-4">💬</div>
            <h3 className="text-xl font-bold mb-2">24/7 Customer Support</h3>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Have questions regarding sizing or orders? Our expert support team is always online to help you out.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Collections Banner Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-r from-emerald-900/40 to-teal-900/40 border border-emerald-500/30 rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <span className="text-emerald-400 text-xs font-black uppercase tracking-widest bg-emerald-400/20 px-4 py-1.5 rounded-full border border-emerald-400/40 inline-block mb-4">
            🔥 LIMITED EDITION DROPS
          </span>
          <h2 className="text-3xl md:text-5xl font-black mb-4">Explore Our Exclusive Heritage Collections</h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8 text-sm md:text-base">
            Step into the future of urban footwear with cutting-edge cushioning technology and iconic retro designs crafted for trendsetters.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link href="/collections" className="bg-emerald-400 text-black px-8 py-3.5 rounded-full text-xs font-black hover:bg-emerald-500 transition shadow-xl">
              Shop Collections 🚀
            </Link>
            <Link href="/sale" className="bg-transparent border border-emerald-400 text-emerald-400 px-8 py-3.5 rounded-full text-xs font-black hover:bg-emerald-400/10 transition">
              Explore Sale 🔥
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom Footer Note */}
      <section className="max-w-7xl mx-auto px-6 py-12 border-t border-gray-800/50">
        <div className="text-center text-gray-500 text-xs italic">
          * Designed for Adidas Store. Fully responsive and error-proof.
        </div>
      </section>

    </div>
  );
}