import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#050813] text-gray-400 py-12 px-8 border-t border-gray-800 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <div>
          <h3 className="text-white text-xl font-bold tracking-widest mb-4 text-emerald-400">ADIDAS STORE</h3>
          <p className="text-sm leading-relaxed">
            Engineered for performance, designed for the streets. Discover the latest collections of innovation and style.
          </p>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4">Products</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/men" className="hover:text-emerald-400 transition">Men's Shoes</Link></li>
            <li><Link href="/women" className="hover:text-emerald-400 transition">Women's Shoes</Link></li>
            <li><Link href="/collections" className="hover:text-emerald-400 transition">Collections</Link></li>
            <li><Link href="/sale" className="hover:text-emerald-400 transition">Flash Sale</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4">Support</h4>
          <ul className="space-y-2 text-sm">
            <li><span className="hover:text-emerald-400 transition cursor-pointer">Order Tracking</span></li>
            <li><span className="hover:text-emerald-400 transition cursor-pointer">Returns & Exchanges</span></li>
            <li><span className="hover:text-emerald-400 transition cursor-pointer">Size Guide</span></li>
            <li><span className="hover:text-emerald-400 transition cursor-pointer">Customer Service</span></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4">Newsletter</h4>
          <p className="text-sm mb-4">Get updates on new releases and exclusive offers.</p>
          <div className="flex">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-gray-900 border border-gray-800 px-4 py-2 rounded-l-xl text-sm text-white focus:outline-none focus:border-emerald-400 w-full"
            />
            <button className="bg-emerald-400 text-black px-4 py-2 rounded-r-xl font-bold text-sm hover:bg-emerald-500 transition">
              Join
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-gray-900 pt-6 text-center text-xs text-gray-500">
        © 2026 Adidas Store Clone. All rights reserved. Built with Next.js & Tailwind CSS.
      </div>
    </footer>
  );
}