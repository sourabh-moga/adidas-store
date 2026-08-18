'use client';
import { useState } from 'react';
import Link from 'next/link';
import SearchBar from '../components/SearchBar';

export default function WomenPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const womenProducts = [
    { id: 1, name: "Ultraboost Light Women", price: "$190", category: "RUNNING", description: "Responsive cushioning tailored for women's biomechanics.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600" },
    { id: 2, name: "NMD_R1 W Streetwear", price: "$150", category: "ORIGINALS", description: "Modern street style with soft pastel accents.", image: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&q=80&w=600" },
    { id: 3, name: "Superstar W Classic", price: "$110", category: "HERITAGE", description: "The timeless icon with a feminine rose-gold touch.", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=600" },
    { id: 4, name: "Adizero Boston 12 W", price: "$160", category: "PERFORMANCE", description: "Fast training shoes in vibrant coral and soft white.", image: "https://images.unsplash.com/photo-1605348532766-67a3f5b72179?auto=format&fit=crop&q=80&w=600" },
    { id: 5, name: "Galaxy 6 Women Running", price: "$75", category: "DAILY RUN", description: "Lightweight mesh design in elegant lavender hues.", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=600" },
    { id: 6, name: "Stan Smith Lux W", price: "$130", category: "LIFESTYLE", description: "Clean court-inspired style in minimalist white/mint.", image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d0a2?auto=format&fit=crop&q=80&w=600" },
    { id: 7, name: "Duramo Speed W", price: "$90", category: "TRAINING", description: "Gym-ready aesthetic with soft peach overlays.", image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=600" },
    { id: 8, name: "Forum Low W", price: "$100", category: "BASKETBALL", description: "Retro hoops design with chic dusty rose details.", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=600" },
    { id: 9, name: "ZXZ 90 W Runner", price: "$120", category: "VINTAGE", description: "Classic silhouette with playful multi-color pastels.", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=600" },
    { id: 10, name: "Adizero Adios Pro 3 W", price: "$250", category: "MARATHON", description: "Elite racing tech in bold, stylish magenta tones.", image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=600" },
    { id: 11, name: "Terrex Agravic Flow W", price: "$140", category: "OUTDOOR", description: "Trail-ready grip with stylish berry accents.", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=600" },
    { id: 12, name: "AlphaBounce+ W", price: "$105", category: "ATHLETICS", description: "Flowing silhouette in soft sky blue.", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=600" },
    { id: 13, name: "Court Silk Retro W", price: "$85", category: "CASUAL", description: "Elegant tennis look with soft gold trim.", image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=600" },
    { id: 14, name: "Swift Run 22 W", price: "$95", category: "STREET", description: "Comfortable chic knit in subtle pink.", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=600" },
    { id: 15, name: "Kaptir 2.0 W", price: "$90", category: "MODERN", description: "Plush and stylish in cream/beige.", image: "https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?auto=format&fit=crop&q=80&w=600" },
    { id: 16, name: "EQT Support W", price: "$140", category: "HERITAGE", description: "Re-engineered design with neon-pink pops.", image: "https://images.unsplash.com/photo-1514989940723-e8e5eb6ab561?auto=format&fit=crop&q=80&w=600" },
    { id: 17, name: "Supernova Rise W", price: "$140", category: "RUNNING", description: "Balanced performance in light periwinkle.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600" },
    { id: 18, name: "Grand Court 2.0 W", price: "$70", category: "CLASSIC", description: "White leather tennis sneaker with floral accents.", image: "https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&q=80&w=600" },
    { id: 19, name: "Pheonix Track W", price: "$110", category: "TRACK", description: "Lightweight build for speed sessions.", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&q=80&w=600" },
    { id: 20, name: "Ozweego Celox W", price: "$125", category: "FUTURE", description: "Futuristic chunky statement in iridescent pink.", image: "https://images.unsplash.com/photo-1533867617858-e7d97e0afd8b?auto=format&fit=crop&q=80&w=600" },
    { id: 21, name: "Response CL W", price: "$130", category: "STREETWEAR", description: "Urban fashion aesthetic in mixed pastels.", image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&q=80&w=600" },
    { id: 22, name: "Ultraboost 1.0 DNA W", price: "$180", category: "ORIGINALS", description: "Classic knit icon in soft mint green.", image: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&q=80&w=600" },
    { id: 23, name: "Adilette Boost Slides W", price: "$60", category: "RECOVERY", description: "Super plush slides in warm sunset coral.", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=600" },
    { id: 24, name: "Terrex Free Hiker W", price: "$200", category: "HIKING", description: "Weather-resistant boots in elegant earth tones.", image: "https://images.unsplash.com/photo-1605348532766-67a3f5b72179?auto=format&fit=crop&q=80&w=600" },
    { id: 25, name: "Duramo SL W", price: "$70", category: "FITNESS", description: "Versatile gym sneaker in dreamy lilac.", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=600" },
    { id: 26, name: "Stan Smith OG W", price: "$100", category: "CLASSIC", description: "Original icon with soft suede accents.", image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d0a2?auto=format&fit=crop&q=80&w=600" },
    { id: 27, name: "NMD_V3 W", price: "$160", category: "MODERN", description: "Eco-materials with a feminine transparent design.", image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=600" },
    { id: 28, name: "Forum Mid W", price: "$115", category: "BASKETBALL", description: "Ankle strap sneaker in stylish champagne gold.", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=600" },
    { id: 29, name: "Superstar Bold W", price: "$120", category: "PLATFORM", description: "Platform midsole for a distinct elevated look.", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=600" },
    { id: 30, name: "Adizero Takumi Sen W", price: "$180", category: "RACING", description: "Elite performance in sheer coral.", image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=600" },
    { id: 31, name: "Pureboost 23 W", price: "$140", category: "RUNNING", description: "City run comfort in soft powder pink.", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=600" },
    { id: 32, name: "Retropy F2 W", price: "$100", category: "ORIGINALS", description: "80s retro vibe in cozy beige suede.", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=600" },
    { id: 33, name: "Nizza Platform W", price: "$85", category: "LIFESTYLE", description: "Canvas platform shoes with floral summer vibes.", image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=600" },
    { id: 34, name: "Solarglide 6 W", price: "$140", category: "RUNNING", description: "Stability and style in soft violet.", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=600" },
    { id: 35, name: "X_PLR Phase W", price: "$90", category: "CASUAL", description: "Everyday explorer in crisp white/blush.", image: "https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?auto=format&fit=crop&q=80&w=600" },
    { id: 36, name: "Supernova Cushion W", price: "$120", category: "RUNNING", description: "Breezy comfort in dreamy baby blue.", image: "https://images.unsplash.com/photo-1514989940723-e8e5eb6ab561?auto=format&fit=crop&q=80&w=600" },
    { id: 37, name: "Adicross Golf W", price: "$130", category: "SPORT", description: "Course style in classic white/rose.", image: "https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&q=80&w=600" },
    { id: 38, name: "EQT Gazelle W", price: "$110", category: "RETRO", description: "Flashy aesthetics in soft silver/pearl.", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&q=80&w=600" },
    { id: 39, name: "Terrex Soulstride W", price: "$100", category: "OUTDOOR", description: "Soft trail paths in light sage green.", image: "https://images.unsplash.com/photo-1533867617858-e7d97e0afd8b?auto=format&fit=crop&q=80&w=600" },
    { id: 40, name: "Fabela Zone Hockey W", price: "$115", category: "TEAM SPORT", description: "Pitch stability in stylish metallic bronze.", image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&q=80&w=600" }
  ];

  const filteredProducts = womenProducts.filter((item) => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#070b19] text-white p-8 md:p-12 font-sans selection:bg-pink-400 selection:text-black">
      {/* Header */}
      <div className="max-w-7xl mx-auto flex justify-between items-center border-b border-gray-800 pb-6 mb-12">
        <div className="text-xl font-bold tracking-widest text-pink-400">WOMEN'S COLLECTION ({filteredProducts.length} PRODUCTS)</div>
        <Link href="/" className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-pink-400 transition">
          Back to Home
        </Link>
      </div>

      {/* Hero Intro with Search */}
      <div className="max-w-7xl mx-auto mb-10">
        <span className="text-pink-400 text-xs font-bold tracking-widest uppercase">Performance & Elegance</span>
        <h1 className="text-4xl md:text-6xl font-bold mt-2 mb-4">Empowering Every Move & Style</h1>
        <p className="text-gray-400 max-w-2xl text-lg mb-8">
          Explore our exclusive catalog of high-performance footwear and aesthetic streetwear tailored for women.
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
            <div key={item.id} className="bg-[#0f172a] border border-gray-800 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-pink-500 transition duration-300 shadow-xl">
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
                  <span className="text-2xl font-bold text-pink-400">{item.price}</span>
                  <Link href={`/women/${item.id}`} className="bg-pink-400 text-black px-4 py-2 rounded-full text-sm font-bold hover:bg-pink-500 transition text-center">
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