'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getProducts } from '../lib/storage';
import { CATEGORIES } from '../lib/initialProducts';
import ProductCard from '../components/ProductCard';
import { ShoppingBag, Truck, Clock, Star, ChevronRight, Sparkles } from 'lucide-react';

const CATEGORY_ICONS = {
  'Grains & Pulses':    '🌾',
  'Spices':             '🌶️',
  'Oils & Ghee':        '🫙',
  'Snacks & Namkeen':   '🍟',
  'Daily Essentials':   '🧺',
  'Dairy & Beverages':  '☕',
};

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [featured, setFeatured]  = useState([]);

  useEffect(() => {
    const p = getProducts();
    setProducts(p);
    setFeatured(p.slice(0, 8));
  }, []);

  return (
    <div>
      {/* ── Hero ────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-600/30 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />

        <div className="relative max-w-6xl mx-auto px-4 py-20 md:py-28 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur rounded-full px-4 py-1.5 text-sm font-medium mb-6">
              <Sparkles size={14} className="text-accent" />
              Now delivering to Manasa & nearby areas
            </div>
            <h1 className="font-display font-bold text-4xl md:text-6xl leading-tight mb-4">
              Fresh Kirana &<br />
              <span className="text-accent">Premium Spices</span>
            </h1>
            <p className="font-body text-brand-100 text-lg max-w-lg mb-8">
              Your neighbourhood store, now at your fingertips. Order groceries, spices, oils, and daily essentials — delivered fresh to your door.
            </p>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <Link href="/shop"
                className="bg-accent hover:bg-orange-600 text-white font-display font-semibold px-8 py-3.5 rounded-2xl transition-all hover:scale-105 flex items-center gap-2 shadow-lg shadow-orange-500/30">
                <ShoppingBag size={18} /> Shop Now
              </Link>
              <a href="https://wa.me/919977469984"
                className="bg-white/10 hover:bg-white/20 backdrop-blur text-white font-display font-semibold px-8 py-3.5 rounded-2xl transition-all border border-white/20 flex items-center gap-2">
                📱 WhatsApp Order
              </a>
            </div>
          </div>

          {/* Hero card */}
          <div className="bg-white/10 backdrop-blur rounded-3xl p-6 border border-white/20 text-sm space-y-3 w-64 shrink-0">
            {['🌾 Fresh Atta & Rice', '🌶️ Premium Spices', '🧈 Pure Desi Ghee', '☕ Teas & Coffees', '🧺 Daily Essentials'].map(item => (
              <div key={item} className="flex items-center gap-2 text-brand-100">
                <div className="w-2 h-2 bg-accent rounded-full" />
                {item}
              </div>
            ))}
            <div className="pt-2 border-t border-white/20 text-xs text-brand-200">
              ⭐ 500+ happy families served
            </div>
          </div>
        </div>
      </section>

      {/* ── Trust badges ─────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: <Truck size={22} className="text-brand-600" />, title: 'Home Delivery', sub: 'Same-day delivery available' },
            { icon: <Clock size={22} className="text-brand-600" />, title: 'Open Daily', sub: '7 AM – 9 PM, all 7 days' },
            { icon: <Star size={22} className="text-brand-600" />, title: 'Quality Assured', sub: 'Fresh and handpicked products' },
          ].map(b => (
            <div key={b.title} className="bg-white rounded-2xl border border-brand-100 p-4 flex items-center gap-4 shadow-sm">
              <div className="bg-brand-50 p-3 rounded-xl">{b.icon}</div>
              <div>
                <div className="font-display font-semibold text-slate-800 text-sm">{b.title}</div>
                <div className="font-body text-xs text-slate-500">{b.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Categories ───────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-bold text-2xl text-slate-800">Shop by Category</h2>
          <Link href="/shop" className="text-brand-600 text-sm font-medium hover:underline flex items-center gap-1">
            View all <ChevronRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {CATEGORIES.map(cat => (
            <Link key={cat} href={`/shop?category=${encodeURIComponent(cat)}`}
              className="bg-white hover:bg-brand-50 border border-brand-100 rounded-2xl p-4 flex flex-col items-center gap-2 text-center transition-all hover:border-brand-300 hover:shadow-sm group">
              <span className="text-3xl group-hover:scale-110 transition-transform">{CATEGORY_ICONS[cat]}</span>
              <span className="font-body text-xs font-medium text-slate-700 leading-tight">{cat}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Featured Products ─────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-bold text-2xl text-slate-800">🔥 Popular Products</h2>
          <Link href="/shop" className="bg-brand-700 hover:bg-brand-800 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors flex items-center gap-1">
            Shop all <ChevronRight size={14} />
          </Link>
        </div>
        {featured.length === 0 ? (
          <div className="text-center py-10 text-slate-400">Loading products…</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>

      {/* ── WhatsApp CTA ─────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 py-6 pb-10">
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-3xl p-8 text-white text-center">
          <div className="text-4xl mb-3">📱</div>
          <h3 className="font-display font-bold text-2xl mb-2">Prefer WhatsApp?</h3>
          <p className="font-body text-green-100 mb-5">Send us your order directly on WhatsApp and we'll deliver it to you!</p>
          <a href="https://wa.me/919977469984"
            className="inline-block bg-white text-green-700 font-display font-bold px-8 py-3 rounded-2xl hover:bg-green-50 transition-colors shadow-lg">
            Chat with us: +91 99774 69984
          </a>
        </div>
      </section>
    </div>
  );
}
