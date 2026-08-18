'use client';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function SaleDetailPage() {
  const params = useParams();
  const id = params.id;
  
  const [selectedSize, setSelectedSize] = useState('UK 8');
  const [selectedColor, setSelectedColor] = useState('Core White');
  const [cartCount, setCartCount] = useState(0);

  const sizes = ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'];
  const colors = ['Core White', 'Midnight Black', 'Solar Red'];

  const saleProducts = [
    { id: 1, name: "Ultraboost 22", oldPrice: "$190", price: "$130", discount: "31% OFF", category: "RUNNING", description: "Incredible energy return and comfort with responsive Boost cushioning.", image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=800" },
    { id: 2, name: "NMD_R1 Primeblue", oldPrice: "$150", price: "$99", discount: "34% OFF", category: "ORIGINALS", description: "Streetwear icon made with recycled ocean plastic for eco-friendly comfort.", image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=800" },
    { id: 3, name: "Stan Smith Vegan", oldPrice: "$100", price: "$75", discount: "25% OFF", category: "LIFESTYLE", description: "The classic tennis shoe, now completely vegan and sustainably crafted.", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=800" },
    { id: 4, name: "Superstar Cloud", oldPrice: "$110", price: "$80", discount: "27% OFF", category: "HERITAGE", description: "The iconic shell-toe with a modern cloud-white finish and premium leather.", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=800" },
    { id: 5, name: "Adizero Boston 11", oldPrice: "$160", price: "$110", discount: "31% OFF", category: "RACING", description: "Built for mid-to-long distance racing speed with energyrods technology.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800" },
    { id: 6, name: "Ozweego Pure", oldPrice: "$120", price: "$85", discount: "29% OFF", category: "FUTURE", description: "90s DNA meets futuristic comfort with distinct tubing overlays.", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=800" },
    { id: 7, name: "Forum Low Classic", oldPrice: "$105", price: "$70", discount: "33% OFF", category: "BASKETBALL", description: "Hardwood classic re-engineered for the streets with ankle support strap.", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=800" },
    { id: 8, name: "Terrex Swift R3", oldPrice: "$140", price: "$95", discount: "32% OFF", category: "OUTDOOR", description: "Lightweight and versatile trail hiking shoe with continental rubber grip.", image: "https://images.unsplash.com/photo-1514989940723-e8e5eb6ab561?auto=format&fit=crop&q=80&w=800" },
    { id: 9, name: "Galaxy 6 Active", oldPrice: "$75", price: "$45", discount: "40% OFF", category: "FITNESS", description: "Everyday comfort for gym and light running sessions.", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800" },
    { id: 10, name: "Duramo SL 2.0", oldPrice: "$70", price: "$49", discount: "30% OFF", category: "TRAINING", description: "Highly durable shoe for intense training sessions and cardio.", image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=800" },
    { id: 11, name: "EQT Support Mid", oldPrice: "$130", price: "$90", discount: "30% OFF", category: "HERITAGE", description: "Mid-cut retro runner with premium knit upper and sock-like fit.", image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&q=80&w=800" },
    { id: 12, name: "AlphaBounce Instinct", oldPrice: "$110", price: "$75", discount: "31% OFF", category: "ATHLETICS", description: "Seamless mesh upper with adaptive bounce cushioning for multi-directional stability.", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=800" },
    { id: 13, name: "Supernova 2", oldPrice: "$100", price: "$65", discount: "35% OFF", category: "RUNNING", description: "Beginner-friendly running shoe with balanced support and lightweight foam.", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=800" },
    { id: 14, name: "Swift Run X", oldPrice: "$90", price: "$60", discount: "33% OFF", category: "CASUAL", description: "Sleek and sporty for everyday casual wear with stretchy knit upper.", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&q=80&w=800" },
    { id: 15, name: "Kaptir Super", oldPrice: "$95", price: "$55", discount: "42% OFF", category: "MODERN", description: "Boost-inspired midsole for ultimate street comfort and sleek aesthetic.", image: "https://images.unsplash.com/photo-1533867617858-e7d97e0afd8b?auto=format&fit=crop&q=80&w=800" },
    { id: 16, name: "Adilette Aqua", oldPrice: "$40", price: "$20", discount: "50% OFF", category: "RECOVERY", description: "Quick-drying slides for post-swim or locker room relaxation.", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=800" },
    { id: 17, name: "Retropy E5", oldPrice: "$130", price: "$85", discount: "34% OFF", category: "ORIGINALS", description: "Retro track style combined with responsive Boost comfort.", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=800" },
    { id: 18, name: "Nizza RF", oldPrice: "$80", price: "$50", discount: "37% OFF", category: "LIFESTYLE", description: "Canvas high-top for a timeless skateboarding and relaxed look.", image: "https://images.unsplash.com/photo-1533867617858-e7d97e0afd8b?auto=format&fit=crop&q=80&w=800" },
    { id: 19, name: "Solarglide 5", oldPrice: "$130", price: "$89", discount: "31% OFF", category: "RUNNING", description: "Daily mileage trainer with Continental rubber grip for secure footing.", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800" },
    { id: 20, name: "X_PLR Sneaker", oldPrice: "$85", price: "$55", discount: "35% OFF", category: "STREETWEAR", description: "Minimalist explorer shoe with speed lacing system.", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&q=80&w=800" },
    { id: 21, name: "CourtJam Control", oldPrice: "$90", price: "$65", discount: "27% OFF", category: "TENNIS", description: "Dominate the court with enhanced stability and flexible bounce.", image: "https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&q=80&w=800" },
    { id: 22, name: "Defiant Speed", oldPrice: "$100", price: "$70", discount: "30% OFF", category: "TENNIS", description: "Lightweight tennis shoe for lightning-fast baseline reactions.", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=800" },
    { id: 23, name: "Adicross Retro", oldPrice: "$120", price: "$85", discount: "29% OFF", category: "GOLF", description: "Spikeless golf shoe transitioning easily from course to street.", image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&q=80&w=800" },
    { id: 24, name: "Terrex AX4", oldPrice: "$110", price: "$75", discount: "31% OFF", category: "HIKING", description: "Durable and stable for rough hiking trails and outdoor adventures.", image: "https://images.unsplash.com/photo-1514989940723-e8e5eb6ab561?auto=format&fit=crop&q=80&w=800" },
    { id: 25, name: "Pureboost Jet", oldPrice: "$120", price: "$80", discount: "33% OFF", category: "RUNNING", description: "Quick daily runs with a responsive Boost drop and snug fit.", image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=800" },
    { id: 26, name: "Astir Sneaker", oldPrice: "$100", price: "$65", discount: "35% OFF", category: "FUTURE", description: "Bold 2000s running-inspired casual statement with oversized eyelets.", image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=800" },
    { id: 27, name: "Rivalry Low", oldPrice: "$105", price: "$70", discount: "33% OFF", category: "RETRO", description: "Classic 80s basketball shoe brought back with clean leather overlays.", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=800" },
    { id: 28, name: "Sambarose", oldPrice: "$100", price: "$75", discount: "25% OFF", category: "PLATFORM", description: "The iconic Samba elevated with a chunky platform rubber sole.", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=800" },
    { id: 29, name: "Copa Sense.3", oldPrice: "$85", price: "$60", discount: "29% OFF", category: "FOOTBALL", description: "Enhanced touch and comfort for firm ground football pitches.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800" },
    { id: 30, name: "Predator Edge.3", oldPrice: "$90", price: "$65", discount: "27% OFF", category: "FOOTBALL", description: "Control zone upper for precision passing and shooting accuracy.", image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=800" },
    { id: 31, name: "Lite Racer 3.0", oldPrice: "$65", price: "$40", discount: "38% OFF", category: "DAILY RUN", description: "Extremely lightweight and budget-friendly daily walking shoe.", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800" },
    { id: 32, name: "Fluidflow 2.0", oldPrice: "$80", price: "$55", discount: "31% OFF", category: "FITNESS", description: "Breathable knit upper for both indoor gym and outdoor runs.", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=800" },
    { id: 33, name: "Grand Court Base", oldPrice: "$60", price: "$45", discount: "25% OFF", category: "CLASSIC", description: "Clean synthetic leather everyday essential sneaker.", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=800" },
    { id: 34, name: "Response Super", oldPrice: "$90", price: "$60", discount: "33% OFF", category: "RUNNING", description: "Response foam combined with Boost for ultimate shock absorption.", image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=800" },
    { id: 35, name: "Questar Flow", oldPrice: "$85", price: "$50", discount: "41% OFF", category: "CASUAL", description: "Cloudfoam cushioning for floating-on-air daily walking.", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&q=80&w=800" },
    { id: 36, name: "Harden Vol. 6", oldPrice: "$150", price: "$105", discount: "30% OFF", category: "BASKETBALL", description: "James Harden's signature shoe for ultimate hardwood court grip.", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=800" },
    { id: 37, name: "Dame 8", oldPrice: "$130", price: "$90", discount: "30% OFF", category: "BASKETBALL", description: "Damian Lillard's clutch basketball performance sneaker.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800" },
    { id: 38, name: "ZX 1K Boost", oldPrice: "$100", price: "$65", discount: "35% OFF", category: "ORIGINALS", description: "Half Boost, half EVA midsole for hybrid all-day comfort.", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=800" },
    { id: 39, name: "Terrex Voyager 21", oldPrice: "$100", price: "$70", discount: "30% OFF", category: "OUTDOOR", description: "Travel-ready trail shoe that packs light and breathes easy.", image: "https://images.unsplash.com/photo-1514989940723-e8e5eb6ab561?auto=format&fit=crop&q=80&w=800" },
    { id: 40, name: "Showtheway 2.0", oldPrice: "$70", price: "$45", discount: "35% OFF", category: "TRAINING", description: "Sleek and supportive shoe for daily movement and gym wear.", image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=800" }
  ];

  const product = saleProducts.find((p) => p.id.toString() === id);

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
    alert(`Successfully added ${product?.name} (${selectedColor} / ${selectedSize}) to Cart! 🛒`);
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-[#070b19] text-white flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold mb-4">Sale Item Not Found</h1>
        <Link href="/sale" className="bg-red-500 text-white px-6 py-2 rounded-full font-bold">
          Back to Sale
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070b19] text-white p-6 md:p-12 font-sans selection:bg-red-500 selection:text-white">
      {/* Top Navbar */}
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center border-b border-gray-800 mb-10">
        <Link href="/sale" className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-red-500 hover:text-white transition">
          ← Back to Sale
        </Link>
        <button className="bg-red-500 text-white px-4 py-2 rounded-full text-xs font-bold hover:bg-red-600 transition shadow-md">
          Cart ({cartCount}) 🛒
        </button>
      </nav>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start bg-[#0f172a] border border-gray-800 rounded-3xl p-8 md:p-12 shadow-2xl">
        {/* Left Image Section */}
        <div className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden bg-gray-900 border border-gray-800 shadow-inner">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-black px-3 py-1.5 rounded-sm uppercase tracking-widest shadow-lg">
            {product.discount}
          </span>
          <span className="absolute top-4 right-4 bg-black/70 backdrop-blur-md text-gray-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-gray-700">
            {product.category}
          </span>
        </div>

        {/* Right Details Section */}
        <div>
          <span className="text-red-400 text-xs font-bold tracking-widest uppercase">LIMITED TIME SALE ITEM</span>
          <h1 className="text-3xl md:text-4xl font-black mt-2 mb-3">{product.name}</h1>
          <p className="text-gray-400 text-sm md:text-base mb-6 leading-relaxed">{product.description}</p>
          
          <div className="flex items-center gap-4 mb-6">
            <span className="text-4xl font-black text-red-400">{product.price}</span>
            <span className="text-xl font-medium text-gray-500 line-through">{product.oldPrice}</span>
            <span className="bg-red-500/10 text-red-400 text-xs font-bold px-3 py-1 rounded-full border border-red-500/20">You save big!</span>
          </div>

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
                      ? 'bg-red-500 text-white border-red-500' 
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
                      ? 'bg-red-500 text-white border-red-500 shadow-lg' 
                      : 'bg-gray-900 text-white border-gray-700 hover:border-gray-500'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Extra Sale Specs */}
          <div className="border-t border-b border-gray-800 py-4 mb-8 space-y-2 text-xs text-gray-300">
            <div className="flex justify-between"><span>Stock Status:</span> <span className="text-red-400 font-bold">Clearance Stock (Selling Fast)</span></div>
            <div className="flex justify-between"><span>Delivery:</span> <span className="font-bold">Free Express Delivery on Sale Orders</span></div>
            <div className="flex justify-between"><span>Return Policy:</span> <span className="font-bold">14 Days Sale Return Guarantee</span></div>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={handleAddToCart}
              className="bg-red-500 text-white px-8 py-3.5 rounded-full font-bold hover:bg-red-600 transition shadow-lg text-sm"
            >
              Add to Cart 🛒
            </button>
            <Link href="/sale" className="border border-gray-700 bg-gray-900 px-6 py-3.5 rounded-full font-bold hover:border-gray-500 transition text-center flex items-center justify-center text-sm">
              Back to Sale
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}