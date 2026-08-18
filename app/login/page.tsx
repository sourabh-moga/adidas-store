'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      alert('Please fill in all fields!');
      return;
    }
    
    if (isLogin) {
      localStorage.setItem('user_logged_in', JSON.stringify({ email, name: email.split('@')[0] }));
      alert('Login successful! Welcome back.');
      window.location.href = '/';
    } else {
      if (!name) {
        alert('Please enter your name!');
        return;
      }
      localStorage.setItem('user_logged_in', JSON.stringify({ email, name }));
      alert('Account created successfully! Welcome to Adidas.');
      window.location.href = '/';
    }
  };

  return (
    <div className="min-h-screen bg-[#070b19] text-white flex items-center justify-center p-6 font-sans selection:bg-emerald-400 selection:text-black">
      <div className="bg-[#0f172a] border border-gray-800 p-8 md:p-10 rounded-3xl max-w-md w-full shadow-2xl">
        <div className="flex justify-between items-center mb-8 border-b border-gray-800 pb-4">
          <h1 className="text-2xl font-black text-emerald-400">
            {isLogin ? '🔐 Login to Account' : '📝 Create Account'}
          </h1>
          <Link href="/" className="text-xs text-gray-400 hover:text-emerald-400 transition">
            Home →
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div>
              <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Full Name</label>
              <input 
                type="text" 
                placeholder="John Doe" 
                value={name} 
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-gray-900 border border-gray-700 px-4 py-3 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-400" 
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Email Address</label>
            <input 
              type="email" 
              placeholder="john@example.com" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 px-4 py-3 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-400" 
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 px-4 py-3 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-400" 
              required
            />
          </div>

          <button type="submit" className="w-full bg-emerald-400 text-black py-3.5 rounded-full font-black text-sm hover:bg-emerald-500 transition shadow-lg mt-2">
            {isLogin ? 'Login Now' : 'Sign Up'}
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-gray-400">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button 
            onClick={() => setIsLogin(!isLogin)} 
            className="text-emerald-400 font-bold hover:underline ml-1"
          >
            {isLogin ? 'Sign Up' : 'Login'}
          </button>
        </div>
      </div>
    </div>
  );
}