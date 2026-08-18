'use client';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import { useCart } from '../../context/CardContext';
import Link from 'next/link';

export default function WomenProductDetailPage() {
  const params = useParams();
  const id = params.id;
  const { addToCart } = useCart();

  const [selectedSize, setSelectedSize] = useState('UK 6');
  const [selectedColor, setSelectedColor] = useState('Rose Pink');

  const womenProducts = [
    { id: 1, name: "Ultraboost Light Women", price: "$190", category: "RUNNING", description: "Responsive cushioning tailored specifically for women's biomechanics and continuous energy return.", material: "Primeknit+ Textile Upper, Light BOOST Midsole", rating: "4.9 (1,150 reviews)", image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=600" },
    { id: 2, name: "NMD_R1 W Streetwear", price: "$150", category: "ORIGINALS", description: "Modern street style meets heritage running design with signature plugs.", material: "Stretch-Mesh Upper, Boost Cushioning", rating: "4.7 (780 reviews)", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=600" },
    { id: 3, name: "Superstar W Classic", price: "$110", category: "HERITAGE", description: "The timeless shell-toe icon designed for everyday lifestyle wear.", material: "Coated Leather Upper, Rubber Shell Toe", rating: "4.9 (2,900 reviews)", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=600" },
    { id: 4, name: "Adizero Boston 12 W", price: "$160", category: "PERFORMANCE", description: "Fast daily training shoes built for speed sessions and race days.", material: "Energyrods 2.0, Lightstrike Pro Cushioning", rating: "4.8 (640 reviews)", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600" },
    { id: 5, name: "Galaxy 6 Women Running", price: "$75", category: "DAILY RUN", description: "Breathable mesh upper keeps your feet cool all day long.", material: "Mesh Upper, OrthoLite Sockliner", rating: "4.5 (310 reviews)", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=600" },
    { id: 6, name: "Stan Smith Lux W", price: "$130", category: "LIFESTYLE", description: "Clean court-inspired style built with premium supple leather.", material: "Supple Leather Upper, Rubber Cupsole", rating: "4.8 (1,400 reviews)", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=600" }
  ];

  const product = womenProducts.find((p) => p.id.toString() === id) || womenProducts[0];

  const colorImages: { [key: string]: string } = {
    'Rose Pink': 'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=600',
    'Core Black': 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=600',
    'Cloud White': 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=600',
    'Mint Green': 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600'
  };

  const currentImage = colorImages[selectedColor] || product.image;

  const sizes = ['UK 5', 'UK 5.5', 'UK 6', 'UK 6.5', 'UK 7', 'UK 7.5', 'UK 8', 'UK 8.5'];
  const colors = ['Rose Pink', 'Core Black', 'Cloud White', 'Mint Green'];

  return (
    <div className="min-h-screen bg-[#070b19] text-white p-6 md:p-12 font-sans">
      <div className="max-w-6xl mx-auto mb-6">
        <Link href="/women" className="text-emerald-400 hover:underline text-sm font-semibold">
          ← Back to Women's Catalog
        </Link>
      </div>

      <div className="max-w-6xl mx-auto bg-[#0f172a] border border-gray-800 rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2 shadow-2xl">
        {/* Dynamic Image */}
        <div className="h-96 md:h-full bg-gray-900 relative overflow-hidden">
          <img 
            src={currentImage} 
            alt={product.name} 
            className="w-full h-full object-cover transition-all duration-500 ease-in-out hover:scale-105" 
          />
          <span className="absolute top-4 left-4 bg-black/70 backdrop-blur-md text-emerald-400 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest border border-gray-800">
            {product.category}
          </span>
        </div>

        {/* Info */}
        <div className="p-8 md:p-12 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-400 font-medium">⭐ {product.rating}</span>
              <span className="text-xs text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full font-semibold">In Stock & Ready</span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold mb-3">{product.name}</h1>
            <p className="text-3xl font-bold text-emerald-400 mb-6">{product.price}</p>
            <p className="text-gray-300 leading-relaxed text-sm md:text-base mb-6">{product.description}</p>

            <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-4 mb-6">
              <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-1">Specifications & Material</h4>
              <p className="text-sm text-gray-300">{product.material}</p>
            </div>

            {/* Colors */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                Select Color: <span className="text-emerald-400 font-bold">{selectedColor}</span>
              </label>
              <div className="flex gap-3 flex-wrap">
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                      selectedColor === color 
                        ? 'border-emerald-400 bg-emerald-400/10 text-emerald-400 shadow-md ring-2 ring-emerald-400/30' 
                        : 'border-gray-800 bg-gray-900 text-gray-400 hover:border-gray-700'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="mb-8">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                Select Size (UK): <span className="text-emerald-400 font-bold">{selectedSize}</span>
              </label>
              <div className="grid grid-cols-4 gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2 rounded-xl text-xs font-bold border transition text-center ${
                      selectedSize === size 
                        ? 'border-emerald-400 bg-emerald-400 text-black shadow-lg font-extrabold' 
                        : 'border-gray-800 bg-gray-900 text-gray-300 hover:border-gray-700'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button 
            onClick={() => addToCart({ id: product.id, name: `${product.name} (${selectedColor}, ${selectedSize})`, price: product.price, image: currentImage })}
            className="w-full bg-emerald-400 text-black py-4 rounded-full font-bold text-lg hover:bg-emerald-500 transition shadow-xl text-center active:scale-95"
          >
            Add to Cart 🛒
          </button>
        </div>
      </div>
    </div>
  );
}