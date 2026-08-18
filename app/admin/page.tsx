'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState('');

  useEffect(() => {
    // Load products or initialize default ones
    const savedProducts = localStorage.getItem('admin_db_products');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      const initial = [
        { id: 1, name: "Ultraboost All-Terrain", price: "$190", category: "FEATURED", image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=600" },
        { id: 2, name: "Adizero Prime X", price: "$220", category: "PERFORMANCE", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600" }
      ];
      setProducts(initial);
      localStorage.setItem('admin_db_products', JSON.stringify(initial));
    }
  }, []);

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price || !image) {
      alert('Please fill out all product fields!');
      return;
    }

    const newProduct = {
      id: Date.now(),
      name,
      price: price.startsWith('$') ? price : `$${price}`,
      category: category || 'GENERAL',
      image
    };

    const updated = [newProduct, ...products];
    setProducts(updated);
    localStorage.setItem('admin_db_products', JSON.stringify(updated));

    // Clear form inputs
    setName('');
    setPrice('');
    setCategory('');
    setImage('');
    alert('Product successfully added to the database! 📦');
  };

  const handleDeleteProduct = (id: number) => {
    const updated = products.filter(item => item.id !== id);
    setProducts(updated);
    localStorage.setItem('admin_db_products', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-[#070b19] text-white p-8 md:p-12 font-sans selection:bg-emerald-400 selection:text-black">
      <div className="max-w-6xl mx-auto flex justify-between items-center border-b border-gray-800 pb-6 mb-10">
        <div className="text-xl font-bold tracking-widest text-emerald-400">⚡ DATABASE & ADMIN DASHBOARD</div>
        <Link href="/" className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-emerald-400 transition">
          Back to Home
        </Link>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Add Product Form */}
        <form onSubmit={handleAddProduct} className="bg-[#0f172a] border border-gray-800 p-6 rounded-3xl shadow-xl space-y-4 h-fit">
          <h2 className="text-xl font-black mb-2 text-emerald-400">Add New Product</h2>
          
          <div>
            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Sneaker Name</label>
            <input 
              type="text" 
              placeholder="e.g. Adidas Predator" 
              value={name} 
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 px-4 py-2.5 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-400" 
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Price</label>
            <input 
              type="text" 
              placeholder="$150" 
              value={price} 
              onChange={(e) => setPrice(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 px-4 py-2.5 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-400" 
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Category</label>
            <input 
              type="text" 
              placeholder="FEATURED / RUNNING" 
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 px-4 py-2.5 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-400" 
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Image URL</label>
            <input 
              type="text" 
              placeholder="https://images.unsplash.com/..." 
              value={image} 
              onChange={(e) => setImage(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 px-4 py-2.5 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-400" 
            />
          </div>

          <button type="submit" className="w-full bg-emerald-400 text-black py-3 rounded-xl font-black text-xs hover:bg-emerald-500 transition shadow-lg mt-2">
            Save to Database 🚀
          </button>
        </form>

        {/* Product Database List */}
        <div className="lg:col-span-2 bg-[#0f172a] border border-gray-800 p-6 rounded-3xl shadow-xl">
          <h2 className="text-xl font-black mb-4">Database Inventory ({products.length} Items)</h2>
          
          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
            {products.map((item) => (
              <div key={item.id} className="flex items-center justify-between bg-gray-900 border border-gray-800 p-4 rounded-2xl gap-4">
                <img src={item.image} alt={item.name} className="w-14 h-14 object-cover rounded-xl border border-gray-700" />
                <div className="flex-grow">
                  <h4 className="font-bold text-sm text-white">{item.name}</h4>
                  <span className="text-[10px] text-emerald-400 uppercase tracking-wider">{item.category}</span>
                </div>
                <div className="text-right">
                  <div className="font-bold text-emerald-400 text-sm mb-1">{item.price}</div>
                  <button 
                    onClick={() => handleDeleteProduct(item.id)}
                    className="bg-red-600/20 text-red-400 hover:bg-red-600 hover:text-white px-3 py-1 rounded-lg text-xs font-bold transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}