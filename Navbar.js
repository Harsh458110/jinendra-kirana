'use client';
import Link from 'next/link';
import { useCart } from './CartProvider';
import { ShoppingCart, Menu, X, Store } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  const links = [
    { href: '/',      label: 'Home' },
    { href: '/shop',  label: 'Shop' },
    { href: '/track', label: 'Track Order' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-brand-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-display font-bold text-xl text-brand-800">
          <span className="bg-brand-700 text-white p-1.5 rounded-lg">
            <Store size={18} />
          </span>
          <span>Jinendra <span className="text-accent">Enterprises</span></span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <Link key={l.href} href={l.href}
              className="font-body text-sm font-medium text-slate-600 hover:text-brand-700 transition-colors">
              {l.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <Link href="/cart" className="relative p-2 hover:bg-brand-50 rounded-xl transition-colors">
            <ShoppingCart size={22} className="text-brand-700" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {count > 99 ? '99+' : count}
              </span>
            )}
          </Link>

          <button onClick={() => setOpen(!open)} className="md:hidden p-2 hover:bg-brand-50 rounded-xl">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-brand-100 px-4 py-4 flex flex-col gap-3">
          {links.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="font-body text-base font-medium text-slate-700 hover:text-brand-700 py-1 transition-colors">
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
