'use client';
import { useState } from 'react';
import Link from 'next/link';

interface SearchBarProps {
  onSearch?: (query: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState('');

  const allProducts = [
    { id: 1, name: "Ultraboost All-Terrain", price: "$190", category: "FEATURED", image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=600" },
    { id: 2, name: "Adizero Prime X", price: "$220", category: "PERFORMANCE", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600" },
    { id: 3, name: "NMD Runner Classic", price: "$150", category: "ORIGINALS", image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=600" },
    { id: 4, name: "Superstar Heritage", price: "$110", category: "HERITAGE", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=600" },
    { id: 5, name: "Galaxy 6 Pro", price: "$75", category: "DAILY RUN", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=600" },
    { id: 6, name: "Stan Smith Edition", price: "$130", category: "LIFESTYLE", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=600" }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    if (onSearch) {
      onSearch(val);
    }
  };

  const suggestions = query.trim() === '' ? [] : allProducts.filter(item => 
    item.name.toLowerCase().includes(query.toLowerCase()) || 
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="relative w-full max-w-xl mx-auto my-6">
      <div className="relative">
        <input 
          type="text"
          placeholder="Search sneakers in real-time..."
          value={query}
          onChange={handleInputChange}
          className="w-full bg-[#0f172a] border border-gray-700 text-white text-sm px-5 py-3.5 rounded-2xl focus:outline-none focus:border-emerald-400 shadow-lg"
        />
        <span className="absolute right-4 top-3.5 text-gray-400 text-sm">🔍</span>
      </div>

      {suggestions.length > 0 && (
        <div className="absolute left-0 right-0 mt-2 bg-[#0f172a] border border-gray-700 rounded-2xl shadow-2xl z-50 overflow-hidden backdrop-blur-md">
          {suggestions.map((item) => (
            <Link 
              key={item.id} 
              href={`/collections/${item.id}`}
              onClick={() => setQuery('')}
              className="flex items-center gap-4 p-3 hover:bg-gray-800/80 transition border-b border-gray-800 last:border-none"
            >
              <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-xl" />
              <div className="flex-grow">
                <h4 className="text-sm font-bold text-white">{item.name}</h4>
                <span className="text-[10px] text-emerald-400 uppercase tracking-wider">{item.category}</span>
              </div>
              <span className="text-sm font-bold text-gray-200">{item.price}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}