'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function CheckoutPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    paymentMethod: 'card'
  });
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.address || !formData.email) {
      alert('Please fill in all required shipping details!');
      return;
    }
    // Simulate successful order placement
    setOrderPlaced(true);
    localStorage.removeItem('user_cart'); // Clear cart simulation
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-[#070b19] text-white flex flex-col items-center justify-center p-6 text-center font-sans">
        <div className="bg-[#0f172a] border border-gray-800 p-10 rounded-3xl max-w-lg w-full shadow-2xl">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-3xl font-black mb-2 text-emerald-400">Order Placed Successfully!</h1>
          <p className="text-gray-300 text-sm mb-6">Thank you, <span className="font-bold text-white">{formData.name}</span>. Your sneakers are on their way to <span className="text-gray-400">{formData.address}, {formData.city}</span>.</p>
          <div className="bg-gray-900 border border-gray-800 p-4 rounded-2xl mb-6 text-xs text-gray-400 text-left space-y-1">
            <div><strong className="text-white">Payment Method:</strong> {formData.paymentMethod.toUpperCase()}</div>
            <div><strong className="text-white">Status:</strong> Confirmed & Processing</div>
          </div>
          <Link href="/" className="bg-emerald-400 text-black px-8 py-3 rounded-full font-bold text-sm hover:bg-emerald-500 transition block text-center shadow-lg">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070b19] text-white p-8 md:p-12 font-sans selection:bg-emerald-400 selection:text-black">
      <div className="max-w-4xl mx-auto flex justify-between items-center border-b border-gray-800 pb-6 mb-10">
        <div className="text-xl font-bold tracking-widest text-emerald-400">⚡ SECURE CHECKOUT</div>
        <Link href="/" className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-emerald-400 transition">
          Back to Home
        </Link>
      </div>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <form onSubmit={handleCheckoutSubmit} className="md:col-span-2 bg-[#0f172a] border border-gray-800 p-8 rounded-3xl shadow-xl space-y-6">
          <h2 className="text-2xl font-black mb-4">Shipping Information</h2>
          
          <div>
            <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Full Name</label>
            <input 
              type="text" 
              name="name" 
              placeholder="John Doe" 
              value={formData.name} 
              onChange={handleChange}
              className="w-full bg-gray-900 border border-gray-700 px-4 py-3 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-400" 
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Email Address</label>
            <input 
              type="email" 
              name="email" 
              placeholder="john@example.com" 
              value={formData.email} 
              onChange={handleChange}
              className="w-full bg-gray-900 border border-gray-700 px-4 py-3 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-400" 
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Street Address</label>
            <input 
              type="text" 
              name="address" 
              placeholder="123 Street Name" 
              value={formData.address} 
              onChange={handleChange}
              className="w-full bg-gray-900 border border-gray-700 px-4 py-3 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-400" 
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-gray-400 mb-2">City</label>
              <input 
                type="text" 
                name="city" 
                placeholder="New York" 
                value={formData.city} 
                onChange={handleChange}
                className="w-full bg-gray-900 border border-gray-700 px-4 py-3 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-400" 
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Payment Option</label>
              <select 
                name="paymentMethod" 
                value={formData.paymentMethod} 
                onChange={handleChange}
                className="w-full bg-gray-900 border border-gray-700 px-4 py-3 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-400"
              >
                <option value="card">Credit / Debit Card</option>
                <option value="upi">UPI / Net Banking</option>
                <option value="cod">Cash on Delivery</option>
              </select>
            </div>
          </div>

          <button type="submit" className="w-full bg-emerald-400 text-black py-4 rounded-full font-black text-sm hover:bg-emerald-500 transition shadow-lg mt-6">
            Confirm & Pay Securely 🚀
          </button>
        </form>

        {/* Order Summary Box */}
        <div className="bg-[#0f172a] border border-gray-800 p-6 rounded-3xl shadow-xl h-fit">
          <h3 className="text-lg font-bold mb-4 border-b border-gray-800 pb-3">Order Summary</h3>
          <div className="space-y-3 text-sm text-gray-300 mb-6">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-bold text-white">$190.00</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="text-emerald-400 font-bold">FREE</span>
            </div>
            <div className="flex justify-between border-t border-gray-800 pt-3 text-base">
              <span className="font-bold">Total Amount</span>
              <span className="font-black text-emerald-400">$190.00</span>
            </div>
          </div>
          <div className="text-[11px] text-gray-400 bg-gray-900/60 p-3 rounded-xl border border-gray-800">
            🔒 Secured with 256-bit SSL encryption simulation.
          </div>
        </div>
      </div>
    </div>
  );
}