'use client';
import React from 'react';
import Link from 'next/link';

export default function NavbarCart() {
  return (
    <Link href="/checkout" className="bg-emerald-400 text-black px-4 py-2 rounded-full text-xs font-black hover:bg-emerald-500 transition shadow-lg flex items-center gap-1.5">
      Cart 🛒
    </Link>
  );
}