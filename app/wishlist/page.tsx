'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState<any[]>([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('user_wishlist') || '[]');
    setWishlist(saved);
  }, []);

  const removeFromWishlist = (id: number) => {
    const updated = wishlist.filter(item => item.id !== id);
    setWishlist(updated);
    localStorage.setItem('user_wishlist', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-[#070b19] text-white p-8 md:p-12 font-sans selection:bg-emerald-400 selection:text-black">
      {/* Top Navbar */}
      <div className="max-w-7xl mx-auto flex justify-between items-center border-b border-gray-800 pb-6 mb-10">
        <div className="text-xl font-bold tracking-widest text-emerald-400">❤️ MY WISHLIST & PROFILE</div>
        <Link href="/" className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-emerald-400 transition">
          Back to Home
        </Link>
      </div>

      <div className="max-w-7xl mx-auto mb-10 bg-[#0f172a] border border-gray-800 p-8 rounded-3xl flex flex-col md:flex-row justify-between items-center shadow-2xl">
        <div>
          <h1 className="text-3xl font-black mb-2">Welcome Back, User!</h1>
          <p className="text-gray-400 text-sm">Here are your saved favorite sneakers ready for purchase.</p>
        </div>
        <div className="mt-4 md:mt-0 bg-gray-900 border border-gray-700 px-6 py-3 rounded-2xl text-center">
          <span className="text-xs text-gray-400 block uppercase tracking-wider">Saved Items</span>
          <span className="text-2xl font-bold text-emerald-400">{wishlist.length} Shoes</span>
        </div>
      </div>

      {/* Wishlist Items Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {wishlist.length === 0 ? (
          <div className="col-span-full text-center py-20 bg-[#0f172a] border border-gray-800 rounded-3xl">
            <h2 className="text-2xl font-bold mb-3 text-gray-300">Your Wishlist is Empty 💔</h2>
            <p className="text-gray-500 text-sm mb-6">Explore collections and add your favorite sneakers to your wishlist!</p>
            <Link href="/collections" className="bg-emerald-400 text-black px-8 py-3 rounded-full font-bold text-sm hover:bg-emerald-500 transition shadow-lg">
              Explore Collections
            </Link>
          </div>
        ) : (
          wishlist.map((item) => (
            <div key={item.id} className="bg-[#0f172a] border border-gray-800 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-emerald-500 transition duration-300 shadow-xl">
              <div className="relative h-64 bg-gray-900 overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                <button 
                  onClick={() => removeFromWishlist(item.id)}
                  className="absolute top-3 right-3 bg-red-600/80 hover:bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition shadow-md"
                  title="Remove from Wishlist"
                >
                  ✕
                </button>
              </div>
              <div className="p-5 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="text-lg font-bold mb-1">{item.name}</h3>
                  <p className="text-emerald-400 font-bold text-xl mb-4">{item.price}</p>
                </div>
                <div className="flex gap-2 border-t border-gray-800 pt-4">
                  <Link href={`/collections/${item.id}`} className="bg-emerald-400 text-black flex-grow py-2.5 rounded-xl text-xs font-bold hover:bg-emerald-500 transition text-center shadow-md">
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