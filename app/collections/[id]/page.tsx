'use client';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function CollectionDetailPage() {
  const params = useParams();
  const id = params.id;
  
  const [selectedSize, setSelectedSize] = useState('UK 8');
  const [selectedColor, setSelectedColor] = useState('Core White');
  const [cartCount, setCartCount] = useState(0);

  const sizes = ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'];
  const colors = ['Core White', 'Midnight Black', 'Solar Red'];

  const collectionProducts = [
    { id: 1, name: "Ultraboost All-Terrain", price: "$190", category: "FEATURED", description: "All-weather grip with maximum responsive cushioning built for ultimate urban and trail endurance.", image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=800" },
    { id: 2, name: "Adizero Prime X", price: "$220", category: "PERFORMANCE", description: "Pushing the boundaries of running speed and technology with cutting-edge carbon-rod stiffness.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800" },
    { id: 3, name: "NMD Runner Classic", price: "$150", category: "ORIGINALS", description: "Urban style meets top-tier comfort with distinctive midsole plugs and flexible knit upper.", image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=800" },
    { id: 4, name: "Superstar Heritage", price: "$110", category: "HERITAGE", description: "The iconic shell-toe design built for generations of trendsetters and streetwear culture.", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=800" },
    { id: 5, name: "Galaxy 6 Pro", price: "$75", category: "DAILY RUN", description: "Lightweight and breathable mesh design crafted for all-day running comfort and ease.", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800" },
    { id: 6, name: "Stan Smith Edition", price: "$130", category: "LIFESTYLE", description: "Clean, minimalist court-inspired look featuring premium recycled upper materials.", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=800" },
    { id: 7, name: "Duramo Speed Elite", price: "$90", category: "TRAINING", description: "Fast lightweight support engineered for high-intensity gym workouts and short interval runs.", image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=800" },
    { id: 8, name: "Forum Low OG", price: "$100", category: "BASKETBALL", description: "80s hoops legacy styled for the streets with adjustable ankle strap and premium leather.", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=800" },
    { id: 9, name: "ZXZ 90 Runner", price: "$120", category: "VINTAGE", description: "Retro-inspired cushioning comfort bringing back classic 90s athletic runner aesthetics.", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=800" },
    { id: 10, name: "Adizero Adios Pro", price: "$250", category: "MARATHON", description: "Elite marathon racing shoes designed to break personal records with high energy return.", image: "https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?auto=format&fit=crop&q=80&w=800" },
    { id: 11, name: "Terrex Agravic Flow", price: "$140", category: "OUTDOOR", description: "Trail running grip and stability featuring Continental Rubber outsole for rocky terrain.", image: "https://images.unsplash.com/photo-1514989940723-e8e5eb6ab561?auto=format&fit=crop&q=80&w=800" },
    { id: 12, name: "AlphaBounce+ Lux", price: "$105", category: "ATHLETICS", description: "Flexible multi-directional support with bouncy midsole foam for explosive movements.", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=800" },
    { id: 13, name: "Court Silk Sneaker", price: "$85", category: "CASUAL", description: "Sleek tennis silhouette with plush sockliner for effortless everyday style.", image: "https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&q=80&w=800" },
    { id: 14, name: "Swift Run 22", price: "$95", category: "STREET", description: "Sporty comfort for active days with embroidered detailing and supportive knit.", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&q=80&w=800" },
    { id: 15, name: "Kaptir 2.0 Modern", price: "$90", category: "MODERN", description: "Plush midsole knit design delivering modern runner look with pillow-like cushioning.", image: "https://images.unsplash.com/photo-1533867617858-e7d97e0afd8b?auto=format&fit=crop&q=80&w=800" },
    { id: 16, name: "EQT Support 93", price: "$140", category: "HERITAGE", description: "Re-engineered classic equipment series offering supreme arch support and stability.", image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&q=80&w=800" },
    { id: 17, name: "Supernova Rise", price: "$140", category: "RUNNING", description: "Balanced daily mileage comfort tuned with Dreamstrike+ foam technology.", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=800" },
    { id: 18, name: "Grand Court 2.0", price: "$70", category: "CLASSIC", description: "Synthetic leather tennis style loaded with heritage court dna.", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800" },
    { id: 19, name: "Pheonix Track", price: "$110", category: "TRACK", description: "Lightweight speed session shoe built for fast laps and agility drills.", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=800" },
    { id: 20, name: "Ozweego Celox", price: "$125", category: "FUTURE", description: "Chunky 90s futuristic style featuring translucent overlays and distinct eyestays.", image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=800" },
    { id: 21, name: "Response CL Tech", price: "$130", category: "STREETWEAR", description: "Trail tech meets urban fashion with layered synthetic upper and rugged tooling.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800" },
    { id: 22, name: "Ultraboost 1.0 DNA", price: "$180", category: "ORIGINALS", description: "The legendary knit revolution that started the comfort craze worldwide.", image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=800" },
    { id: 23, name: "Adilette Slides", price: "$60", category: "RECOVERY", description: "Super plush comfort slides designed for post-workout foot relaxation.", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=800" },
    { id: 24, name: "Terrex Free Hiker", price: "$200", category: "HIKING", description: "Weather-resistant outdoor boot with Boost cushioning for long mountain treks.", image: "https://images.unsplash.com/photo-1514989940723-e8e5eb6ab561?auto=format&fit=crop&q=80&w=800" },
    { id: 25, name: "Duramo SL", price: "$70", category: "FITNESS", description: "Versatile gym and road shoe offering lightweight durability.", image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=800" },
    { id: 26, name: "Stan Smith OG", price: "$100", category: "CLASSIC", description: "The original clean tennis icon with signature tongue graphic.", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=800" },
    { id: 27, name: "NMD_V3 Modern", price: "$160", category: "MODERN", description: "Transparent eco-materials blended with futuristic street attitude.", image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=800" },
    { id: 28, name: "Forum Mid Strap", price: "$115", category: "BASKETBALL", description: "Ankle lockdown support design with padded collar and retro hook-and-loop strap.", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=800" },
    { id: 29, name: "Superstar Bold", price: "$120", category: "PLATFORM", description: "Elevated platform midsole giving a fresh twist to the legendary shell-toe.", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=800" },
    { id: 30, name: "Adizero Takumi Sen", price: "$180", category: "RACING", description: "Lightning-fast road racer built for breaking records in 5k to half marathons.", image: "https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?auto=format&fit=crop&q=80&w=800" },
    { id: 31, name: "Pureboost 23", price: "$140", category: "RUNNING", description: "Dynamic energy return with wider forefoot platform for city street stability.", image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=800" },
    { id: 32, name: "Retropy F2", price: "$100", category: "ORIGINALS", description: "80s track inspiration style mixed with modern progressive proportions.", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=800" },
    { id: 33, name: "Nizza Platform", price: "$85", category: "LIFESTYLE", description: "Canvas casual platform shoes offering breezy summer styling.", image: "https://images.unsplash.com/photo-1533867617858-e7d97e0afd8b?auto=format&fit=crop&q=80&w=800" },
    { id: 34, name: "Solarglide 6", price: "$140", category: "RUNNING", description: "Consistent long-distance stability with Control Rail guidance technology.", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800" },
    { id: 35, name: "X_PLR Phase", price: "$90", category: "CASUAL", description: "Streamlined urban explorer trainer designed for effortless daily commuting.", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&q=80&w=800" },
    { id: 36, name: "Supernova Cushion", price: "$120", category: "RUNNING", description: "Plush underfoot breezy feel with supportive cage overlay.", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=800" },
    { id: 37, name: "Adicross Golf", price: "$130", category: "SPORT", description: "Spikeless course traction providing all-day clubhouse and green wearability.", image: "https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&q=80&w=800" },
    { id: 38, name: "EQT Gazelle", price: "$110", category: "RETRO", description: "Flashy 90s aesthetic runner featuring striking overlays and split-rubber outsole.", image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&q=80&w=800" },
    { id: 39, name: "Terrex Soulstride", price: "$100", category: "OUTDOOR", description: "All-terrain soft trail comfort with lightweight EVA cushioning.", image: "https://images.unsplash.com/photo-1514989940723-e8e5eb6ab561?auto=format&fit=crop&q=80&w=800" },
    { id: 40, name: "Fabela Zone Hockey", price: "$115", category: "TEAM SPORT", description: "Durable pitch traction outsole built specifically for multi-directional field agility.", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=800" }
  ];

  const product = collectionProducts.find((p) => p.id.toString() === id);

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
    alert(`Successfully added ${product?.name} (${selectedColor} / ${selectedSize}) to Cart! 🛒`);
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-[#070b19] text-white flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
        <Link href="/collections" className="bg-emerald-400 text-black px-6 py-2 rounded-full font-bold">
          Back to Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070b19] text-white p-6 md:p-12 font-sans selection:bg-emerald-400 selection:text-black">
      {/* Top Navbar */}
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center border-b border-gray-800 mb-10">
        <Link href="/collections" className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-emerald-400 transition">
          ← Back to Collections
        </Link>
        <button className="bg-emerald-400 text-black px-4 py-2 rounded-full text-xs font-bold hover:bg-emerald-500 transition shadow-md">
          Cart ({cartCount}) 🛒
        </button>
      </nav>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start bg-[#0f172a] border border-gray-800 rounded-3xl p-8 md:p-12 shadow-2xl">
        {/* Left Image Section */}
        <div className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden bg-gray-900 border border-gray-800 shadow-inner">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          <span className="absolute top-4 right-4 bg-emerald-400 text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {product.category}
          </span>
        </div>

        {/* Right Details Section */}
        <div>
          <span className="text-emerald-400 text-xs font-bold tracking-widest uppercase">ADIDAS OFFICIAL PRODUCT</span>
          <h1 className="text-3xl md:text-4xl font-black mt-2 mb-3">{product.name}</h1>
          <p className="text-gray-400 text-sm md:text-base mb-6 leading-relaxed">{product.description}</p>
          
          <div className="text-3xl font-bold text-emerald-400 mb-6">{product.price}</div>

          {/* Color Selector */}
          <div className="mb-6">
            <label className="block text-xs font-bold tracking-widest text-gray-400 uppercase mb-2">Color: <span className="text-white">{selectedColor}</span></label>
            <div className="flex gap-3">
              {colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                    selectedColor === color 
                      ? 'bg-emerald-400 text-black border-emerald-400' 
                      : 'bg-gray-900 text-gray-300 border-gray-700 hover:border-gray-500'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div className="mb-6">
            <label className="block text-xs font-bold tracking-widest text-gray-400 uppercase mb-2">Select Size</label>
            <div className="flex gap-3">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                    selectedSize === size 
                      ? 'bg-emerald-400 text-black border-emerald-400 shadow-lg' 
                      : 'bg-gray-900 text-white border-gray-700 hover:border-gray-500'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Extra Product Specs / Details */}
          <div className="border-t border-b border-gray-800 py-4 mb-8 space-y-2 text-xs text-gray-300">
            <div className="flex justify-between"><span>Availability:</span> <span className="text-emerald-400 font-bold">In Stock (Ready to Ship)</span></div>
            <div className="flex justify-between"><span>Delivery:</span> <span className="font-bold">Free Express Delivery</span></div>
            <div className="flex justify-between"><span>Return Policy:</span> <span className="font-bold">30 Days Easy Returns</span></div>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={handleAddToCart}
              className="bg-emerald-400 text-black px-8 py-3.5 rounded-full font-bold hover:bg-emerald-500 transition shadow-lg text-sm"
            >
              Add to Cart 🛒
            </button>
            <Link href="/collections" className="border border-gray-700 bg-gray-900 px-6 py-3.5 rounded-full font-bold hover:border-gray-500 transition text-center flex items-center justify-center text-sm">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}