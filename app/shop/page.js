'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { getProducts } from '../../lib/storage';
import { CATEGORIES } from '../../lib/initialProducts';
import ProductCard from '../../components/ProductCard';
import { Search, Filter, X } from 'lucide-react';
import { Suspense } from 'react';

function ShopInner() {
  const params   = useSearchParams();
  const initCat  = params.get('category') || 'All';

  const [products,  setProducts]  = useState([]);
  const [search,    setSearch]    = useState('');
  const [category,  setCategory]  = useState(initCat);
  const [sortBy,    setSortBy]    = useState('default');

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  useEffect(() => {
    setCategory(params.get('category') || 'All');
  }, [params]);

  const categories = ['All', ...CATEGORIES];

  const filtered = products
    .filter(p => category === 'All' || p.category === category)
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()) ||
                 p.category.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'price-asc')  return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'name')       return a.name.localeCompare(b.name);
      return 0;
    });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="font-display font-bold text-3xl text-slate-800 mb-1">Shop All Products</h1>
        <p className="font-body text-slate-500 text-sm">{filtered.length} items available</p>
      </div>

      {/* Search + Sort */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text" placeholder="Search products…" value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-10 py-2.5 rounded-xl border border-slate-200 bg-white font-body text-sm focus:outline-none focus:ring-2 focus:ring-brand-300 focus:border-transparent"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
              <X size={14} />
            </button>
          )}
        </div>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)}
          className="border border-slate-200 rounded-xl px-4 py-2.5 bg-white font-body text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-300">
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="name">Name A–Z</option>
        </select>
      </div>

      {/* Category pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 no-scrollbar">
        {categories.map(cat => (
          <button key={cat} onClick={() => setCategory(cat)}
            className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium font-body transition-all ${
              category === cat
                ? 'bg-brand-700 text-white shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-300'
            }`}>
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-slate-400">
          <div className="text-5xl mb-3">🔍</div>
          <p className="font-body">No products found. Try a different search or category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {filtered.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-slate-400">Loading…</div>}>
      <ShopInner />
    </Suspense>
  );
}
