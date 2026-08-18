'use client';
import { useState } from 'react';
import Link from 'next/link';
import SearchBar from '../components/SearchBar';

export default function SalePage() {
  const [searchQuery, setSearchQuery] = useState('');

  // Sale Products List (With Old Price and Discount)
  const saleProducts = [
    { id: 1, name: "Ultraboost 22", oldPrice: "$190", price: "$130", discount: "31% OFF", category: "RUNNING", description: "Incredible energy return and comfort.", image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=600" },
    { id: 2, name: "NMD_R1 Primeblue", oldPrice: "$150", price: "$99", discount: "34% OFF", category: "ORIGINALS", description: "Streetwear icon made with recycled ocean plastic.", image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=600" },
    { id: 3, name: "Stan Smith Vegan", oldPrice: "$100", price: "$75", discount: "25% OFF", category: "LIFESTYLE", description: "The classic tennis shoe, now completely vegan.", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=600" },
    { id: 4, name: "Superstar Cloud", oldPrice: "$110", price: "$80", discount: "27% OFF", category: "HERITAGE", description: "The iconic shell-toe with a modern cloud-white finish.", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=600" },
    { id: 5, name: "Adizero Boston 11", oldPrice: "$160", price: "$110", discount: "31% OFF", category: "RACING", description: "Built for mid-to-long distance racing speed.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600" },
    { id: 6, name: "Ozweego Pure", oldPrice: "$120", price: "$85", discount: "29% OFF", category: "FUTURE", description: "90s DNA meets futuristic comfort.", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=600" },
    { id: 7, name: "Forum Low Classic", oldPrice: "$105", price: "$70", discount: "33% OFF", category: "BASKETBALL", description: "Hardwood classic re-engineered for the streets.", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=600" },
    { id: 8, name: "Terrex Swift R3", oldPrice: "$140", price: "$95", discount: "32% OFF", category: "OUTDOOR", description: "Lightweight and versatile trail hiking shoe.", image: "https://images.unsplash.com/photo-1514989940723-e8e5eb6ab561?auto=format&fit=crop&q=80&w=600" },
    { id: 9, name: "Galaxy 6 Active", oldPrice: "$75", price: "$45", discount: "40% OFF", category: "FITNESS", description: "Everyday comfort for gym and light runs.", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=600" },
    { id: 10, name: "Duramo SL 2.0", oldPrice: "$70", price: "$49", discount: "30% OFF", category: "TRAINING", description: "Highly durable shoe for intense training sessions.", image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=600" },
    { id: 11, name: "EQT Support Mid", oldPrice: "$130", price: "$90", discount: "30% OFF", category: "HERITAGE", description: "Mid-cut retro runner with premium knit upper.", image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&q=80&w=600" },
    { id: 12, name: "AlphaBounce Instinct", oldPrice: "$110", price: "$75", discount: "31% OFF", category: "ATHLETICS", description: "Seamless mesh upper with adaptive bounce cushioning.", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=600" },
    { id: 13, name: "Supernova 2", oldPrice: "$100", price: "$65", discount: "35% OFF", category: "RUNNING", description: "Beginner-friendly running shoe with balanced support.", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=600" },
    { id: 14, name: "Swift Run X", oldPrice: "$90", price: "$60", discount: "33% OFF", category: "CASUAL", description: "Sleek and sporty for everyday casual wear.", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&q=80&w=600" },
    { id: 15, name: "Kaptir Super", oldPrice: "$95", price: "$55", discount: "42% OFF", category: "MODERN", description: "Boost-inspired midsole for ultimate street comfort.", image: "https://images.unsplash.com/photo-1533867617858-e7d97e0afd8b?auto=format&fit=crop&q=80&w=600" },
    { id: 16, name: "Adilette Aqua", oldPrice: "$40", price: "$20", discount: "50% OFF", category: "RECOVERY", description: "Quick-drying slides for post-swim or shower.", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=600" },
    { id: 17, name: "Retropy E5", oldPrice: "$130", price: "$85", discount: "34% OFF", category: "ORIGINALS", description: "Retro track style combined with Boost comfort.", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=600" },
    { id: 18, name: "Nizza RF", oldPrice: "$80", price: "$50", discount: "37% OFF", category: "LIFESTYLE", description: "Canvas high-top for a timeless skateboarding look.", image: "https://images.unsplash.com/photo-1533867617858-e7d97e0afd8b?auto=format&fit=crop&q=80&w=600" },
    { id: 19, name: "Solarglide 5", oldPrice: "$130", price: "$89", discount: "31% OFF", category: "RUNNING", description: "Daily mileage trainer with Continental rubber grip.", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=600" },
    { id: 20, name: "X_PLR Sneaker", oldPrice: "$85", price: "$55", discount: "35% OFF", category: "STREETWEAR", description: "Minimalist explorer shoe with speed lacing system.", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&q=80&w=600" },
    { id: 21, name: "CourtJam Control", oldPrice: "$90", price: "$65", discount: "27% OFF", category: "TENNIS", description: "Dominate the court with enhanced stability and control.", image: "https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&q=80&w=600" },
    { id: 22, name: "Defiant Speed", oldPrice: "$100", price: "$70", discount: "30% OFF", category: "TENNIS", description: "Lightweight tennis shoe for lightning-fast reactions.", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=600" },
    { id: 23, name: "Adicross Retro", oldPrice: "$120", price: "$85", discount: "29% OFF", category: "GOLF", description: "Spikeless golf shoe transition easily from course to street.", image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&q=80&w=600" },
    { id: 24, name: "Terrex AX4", oldPrice: "$110", price: "$75", discount: "31% OFF", category: "HIKING", description: "Durable and stable for rough hiking trails.", image: "https://images.unsplash.com/photo-1514989940723-e8e5eb6ab561?auto=format&fit=crop&q=80&w=600" },
    { id: 25, name: "Pureboost Jet", oldPrice: "$120", price: "$80", discount: "33% OFF", category: "RUNNING", description: "Quick daily runs with a responsive Boost drop.", image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=600" },
    { id: 26, name: "Astir Sneaker", oldPrice: "$100", price: "$65", discount: "35% OFF", category: "FUTURE", description: "Bold 2000s running-inspired casual statement.", image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=600" },
    { id: 27, name: "Rivalry Low", oldPrice: "$105", price: "$70", discount: "33% OFF", category: "RETRO", description: "Classic 80s basketball shoe brought back to life.", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=600" },
    { id: 28, name: "Sambarose", oldPrice: "$100", price: "$75", discount: "25% OFF", category: "PLATFORM", description: "The iconic Samba elevated with a chunky platform sole.", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=600" },
    { id: 29, name: "Copa Sense.3", oldPrice: "$85", price: "$60", discount: "29% OFF", category: "FOOTBALL", description: "Enhanced touch and comfort for firm ground pitches.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600" },
    { id: 30, name: "Predator Edge.3", oldPrice: "$90", price: "$65", discount: "27% OFF", category: "FOOTBALL", description: "Control zone upper for precision passing and shooting.", image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=600" },
    { id: 31, name: "Lite Racer 3.0", oldPrice: "$65", price: "$40", discount: "38% OFF", category: "DAILY RUN", description: "Extremely lightweight and budget-friendly daily shoe.", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=600" },
    { id: 32, name: "Fluidflow 2.0", oldPrice: "$80", price: "$55", discount: "31% OFF", category: "FITNESS", description: "Breathable knit upper for both indoor and outdoor runs.", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=600" },
    { id: 33, name: "Grand Court Base", oldPrice: "$60", price: "$45", discount: "25% OFF", category: "CLASSIC", description: "Clean synthetic leather everyday essential.", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=600" },
    { id: 34, name: "Response Super", oldPrice: "$90", price: "$60", discount: "33% OFF", category: "RUNNING", description: "Response foam combined with Boost for ultimate comfort.", image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=600" },
    { id: 35, name: "Questar Flow", oldPrice: "$85", price: "$50", discount: "41% OFF", category: "CASUAL", description: "Cloudfoam cushioning for floating-on-air walking.", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&q=80&w=600" },
    { id: 36, name: "Harden Vol. 6", oldPrice: "$150", price: "$105", discount: "30% OFF", category: "BASKETBALL", description: "James Harden's signature shoe for ultimate court grip.", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=600" },
    { id: 37, name: "Dame 8", oldPrice: "$130", price: "$90", discount: "30% OFF", category: "BASKETBALL", description: "Damian Lillard's clutch basketball performance sneaker.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600" },
    { id: 38, name: "ZX 1K Boost", oldPrice: "$100", price: "$65", discount: "35% OFF", category: "ORIGINALS", description: "Half Boost, half EVA midsole for all-day comfort.", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=600" },
    { id: 39, name: "Terrex Voyager 21", oldPrice: "$100", price: "$70", discount: "30% OFF", category: "OUTDOOR", description: "Travel-ready trail shoe that packs light.", image: "https://images.unsplash.com/photo-1514989940723-e8e5eb6ab561?auto=format&fit=crop&q=80&w=600" },
    { id: 40, name: "Showtheway 2.0", oldPrice: "$70", price: "$45", discount: "35% OFF", category: "TRAINING", description: "Sleek and supportive shoe for daily movement.", image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=600" }
  ];

  const filteredProducts = saleProducts.filter((item) => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#070b19] text-white p-8 md:p-12 font-sans selection:bg-red-500 selection:text-white">
      {/* Header */}
      <div className="max-w-7xl mx-auto flex justify-between items-center border-b border-gray-800 pb-6 mb-12">
        <div className="text-xl font-bold tracking-widest text-red-500 flex items-center gap-2">
          🔥 CLEARANCE SALE (UNLIMITED STYLES)
        </div>
        <Link href="/" className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-red-500 hover:text-white transition">
          Back to Home
        </Link>
      </div>

      {/* Hero Intro with Search */}
      <div className="max-w-7xl mx-auto mb-12 bg-gradient-to-r from-red-900/40 to-transparent p-8 md:p-12 rounded-3xl border border-red-500/20">
        <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full tracking-widest uppercase mb-4 inline-block">Flash Sale Live</span>
        <h1 className="text-4xl md:text-6xl font-black mt-2 mb-4">Epic Discounts on Iconic Styles.</h1>
        <p className="text-gray-300 max-w-2xl text-lg mb-8">
          Up to 50% off on your favorite sneakers. Shop the unlimited clearance catalog before sizes run out!
        </p>

        {/* Search Bar - styled slightly different for sale */}
        <div className="max-w-md">
          <SearchBar onSearch={(query) => setSearchQuery(query)} />
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredProducts.length === 0 ? (
          <div className="col-span-full text-center py-20 text-gray-400 text-xl">
            No sale items match your search. Try another keyword!
          </div>
        ) : (
          filteredProducts.map((item) => (
            <div key={item.id} className="bg-[#0f172a] border border-gray-800 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-red-500 transition duration-300 shadow-xl group">
              <div className="relative h-64 w-full bg-gray-900 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700 opacity-90 group-hover:opacity-100" 
                />
                <span className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-black px-3 py-1.5 rounded-sm uppercase tracking-widest shadow-lg">
                  {item.discount}
                </span>
                <span className="absolute top-3 right-3 bg-black/70 backdrop-blur-md text-gray-300 text-[9px] font-bold px-2 py-1 rounded-full uppercase tracking-wider border border-gray-700">
                  {item.category}
                </span>
              </div>
              
              <div className="p-5 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="text-lg font-bold mb-1 line-clamp-1">{item.name}</h3>
                  <p className="text-gray-400 text-xs mb-4 line-clamp-2 leading-relaxed">{item.description}</p>
                </div>
                
                <div className="flex flex-col gap-3 border-t border-gray-800 pt-4 mt-2">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-black text-red-400">{item.price}</span>
                    <span className="text-sm font-medium text-gray-500 line-through">{item.oldPrice}</span>
                  </div>
                  <Link href={`/sale/${item.id}`} className="bg-white text-black w-full py-2.5 rounded-xl text-sm font-bold hover:bg-red-500 hover:text-white transition text-center shadow-md">
                    View Sale Details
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