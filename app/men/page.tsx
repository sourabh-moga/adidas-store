'use client';
import { useState } from 'react';
import Link from 'next/link';
import SearchBar from '../components/SearchBar';

export default function MenPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const menProducts = [
    { id: 1, name: "Ultraboost Light Men", price: "$190", category: "RUNNING", description: "Our lightest Ultraboost ever with incredible energy return.", image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=600" },
    { id: 2, name: "Adizero Boston 12", price: "$160", category: "PERFORMANCE", description: "Built for mid-to-long distance running races and training.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600" },
    { id: 3, name: "NMD_R1 Street Sneaker", price: "$150", category: "ORIGINALS", description: "A blend of the best running tech and modern street style.", image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=600" },
    { id: 4, name: "Superstar Classic Core", price: "$110", category: "HERITAGE", description: "The iconic shell-toe design that defined generations of culture.", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=600" },
    { id: 5, name: "Galaxy 6 Road Running", price: "$75", category: "DAILY RUN", description: "Breathable mesh upper keeps your feet cool all day long.", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=600" },
    { id: 6, name: "Stan Smith Lux", price: "$130", category: "LIFESTYLE", description: "Refined leather sneakers with a clean, timeless aesthetic.", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=600" },
    { id: 7, name: "Duramo Speed Shoes", price: "$90", category: "TRAINING", description: "Lightweight support for everyday workouts and track runs.", image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=600" },
    { id: 8, name: "Forum Low Classic", price: "$100", category: "BASKETBALL", description: "80s hoops DNA brought to the modern streets.", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=600" },
    { id: 9, name: "ZXZ 90 Runner", price: "$120", category: "VINTAGE", description: "Retro-inspired runners built with cushioning support.", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=600" },
    { id: 10, name: "Adizero Adios Pro 3", price: "$250", category: "MARATHON", description: "Elite racing shoes designed to break personal records.", image: "https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?auto=format&fit=crop&q=80&w=600" },
    { id: 11, name: "Terrex Agravic Flow", price: "$140", category: "OUTDOOR", description: "Trail running shoes built for rough terrain and grip.", image: "https://images.unsplash.com/photo-1514989940723-e8e5eb6ab561?auto=format&fit=crop&q=80&w=600" },
    { id: 12, name: "AlphaBounce+", price: "$105", category: "ATHLETICS", description: "Flexible bounce cushioning for multi-directional movement.", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=600" },
    { id: 13, name: "Court Silk Retro", price: "$85", category: "CASUAL", description: "Clean court-inspired style for daily wear.", image: "https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&q=80&w=600" },
    { id: 14, name: "Swift Run 22", price: "$95", category: "STREET", description: "Sporty mesh upper designed for all-day comfort.", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&q=80&w=600" },
    { id: 15, name: "Kaptir 2.0 Sneaker", price: "$90", category: "MODERN", description: "Sleek running-inspired shoes with plush cushioning.", image: "https://images.unsplash.com/photo-1533867617858-e7d97e0afd8b?auto=format&fit=crop&q=80&w=600" },
    { id: 16, name: "EQT Support 93", price: "$140", category: "HERITAGE", description: "Classic equipment line sneakers re-engineered.", image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&q=80&w=600" },
    { id: 17, name: "Supernova Rise", price: "$140", category: "RUNNING", description: "Balanced comfort and support for daily miles.", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=600" },
    { id: 18, name: "Grand Court 2.0", price: "$70", category: "CLASSIC", description: "Tennis-inspired shoes built with soft synthetic leather.", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=600" },
    { id: 19, name: "Pheonix Track Runner", price: "$110", category: "TRACK", description: "Lightweight feel for speed sessions.", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=600" },
    { id: 20, name: "Ozweego Celox", price: "$125", category: "FUTURE", description: "Bold 90s-inspired futuristic chunky design.", image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=600" },
    { id: 21, name: "Response CL Shoes", price: "$130", category: "STREETWEAR", description: "Technical trail aesthetic meets urban comfort.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600" },
    { id: 22, name: "Ultraboost 1.0 DNA", price: "$180", category: "ORIGINALS", description: "The legendary shoe that started the knit revolution.", image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=600" },
    { id: 23, name: "Adilette Boost Slides", price: "$60", category: "RECOVERY", description: "Plush comfort slides for post-workout rest.", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=600" },
    { id: 24, name: "Terrex Free Hiker", price: "$200", category: "HIKING", description: "Weather-resistant hiking boots with boost cushioning.", image: "https://images.unsplash.com/photo-1514989940723-e8e5eb6ab561?auto=format&fit=crop&q=80&w=600" },
    { id: 25, name: "Duramo SL Running", price: "$70", category: "FITNESS", description: "Versatile running shoes for gym and road.", image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=600" },
    { id: 26, name: "Stan Smith OG", price: "$100", category: "CLASSIC", description: "The original clean tennis icon since the 70s.", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=600" },
    { id: 27, name: "NMD_V3 Futuristic", price: "$160", category: "MODERN", description: "Transparent details and sustainable materials.", image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=600" },
    { id: 28, name: "Forum Mid Vintage", price: "$115", category: "BASKETBALL", description: "Mid-cut ankle strap design for lockdown support.", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=600" },
    { id: 29, name: "Superstar Bold", price: "$120", category: "PLATFORM", description: "Elevated platform midsole for a bold look.", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=600" },
    { id: 30, name: "Adizero Takumi Sen 9", price: "$180", category: "RACING", description: "Lightning-fast road racing shoes for 5K to half marathons.", image: "https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?auto=format&fit=crop&q=80&w=600" },
    { id: 31, name: "Pureboost 23 Men", price: "$140", category: "RUNNING", description: "Dynamic energy return built for city pavement.", image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=600" },
    { id: 32, name: "Retropy F2 Men", price: "$100", category: "ORIGINALS", description: "80s track inspiration paired with modern comfort.", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=600" },
    { id: 33, name: "Nizza Platform Men", price: "$85", category: "LIFESTYLE", description: "Canvas casual shoes with bold style.", image: "https://images.unsplash.com/photo-1533867617858-e7d97e0afd8b?auto=format&fit=crop&q=80&w=600" },
    { id: 34, name: "Solarglide 6 Men", price: "$140", category: "RUNNING", description: "Consistent stability for long distance training.", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=600" },
    { id: 35, name: "X_PLR Phase Men", price: "$90", category: "CASUAL", description: "Streamlined design for everyday urban exploring.", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&q=80&w=600" },
    { id: 36, name: "Supernova Cushion Men", price: "$120", category: "RUNNING", description: "Plush underfoot cushioning with great breathability.", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=600" },
    { id: 37, name: "Adicross Golf Men", price: "$130", category: "SPORT", description: "Spikeless traction designed for the golf course.", image: "https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&q=80&w=600" },
    { id: 38, name: "EQT Gazelle Men", price: "$110", category: "RETRO", description: "Flashy late-90s inspired running silhouette.", image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&q=80&w=600" },
    { id: 39, name: "Terrex Soulstride Men", price: "$100", category: "OUTDOOR", description: "All-terrain cushioning for soft trail paths.", image: "https://images.unsplash.com/photo-1514989940723-e8e5eb6ab561?auto=format&fit=crop&q=80&w=600" },
    { id: 40, name: "Fabela Zone Hockey Men", price: "$115", category: "TEAM SPORT", description: "Durable traction outsole built for pitch grip.", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=600" }
  ];

  const filteredProducts = menProducts.filter((item) => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#070b19] text-white p-8 md:p-12 font-sans selection:bg-emerald-400 selection:text-black">
      {/* Header */}
      <div className="max-w-7xl mx-auto flex justify-between items-center border-b border-gray-800 pb-6 mb-12">
        <div className="text-xl font-bold tracking-widest text-emerald-400">ADIDAS MEN ({filteredProducts.length} PRODUCTS)</div>
        <Link href="/" className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-emerald-400 transition">
          Back to Home
        </Link>
      </div>

      {/* Hero Intro */}
      <div className="max-w-7xl mx-auto mb-10">
        <span className="text-emerald-400 text-xs font-bold tracking-widest uppercase">Complete Men's Catalog</span>
        <h1 className="text-4xl md:text-6xl font-bold mt-2 mb-4">Engineered for Men's Performance & Style</h1>
        <p className="text-gray-400 max-w-2xl text-lg mb-8">
          Explore our massive lineup of distinct men's running shoes, training gear, and legendary streetwear silhouettes.
        </p>

        {/* Search Bar Integration */}
        <SearchBar onSearch={(query) => setSearchQuery(query)} />
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.length === 0 ? (
          <div className="col-span-full text-center py-20 text-gray-400 text-xl">
            No matching products found. Try searching for something else!
          </div>
        ) : (
          filteredProducts.map((item) => (
            <div key={item.id} className="bg-[#0f172a] border border-gray-800 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-emerald-500 transition duration-300 shadow-xl">
              <div className="relative h-72 w-full bg-gray-900 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                />
                <span className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {item.category}
                </span>
              </div>
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                  <p className="text-gray-400 text-sm mb-6 leading-relaxed">{item.description}</p>
                </div>
                <div className="flex justify-between items-center border-t border-gray-800 pt-4">
                  <span className="text-2xl font-bold text-emerald-400">{item.price}</span>
                  <Link href={`/men/${item.id}`} className="bg-emerald-400 text-black px-4 py-2 rounded-full text-sm font-bold hover:bg-emerald-500 transition text-center">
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