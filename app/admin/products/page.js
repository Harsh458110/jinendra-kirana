'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getProducts, saveProducts, isAdminLoggedIn, adminLogout } from '../../../lib/storage';
import { CATEGORIES, INITIAL_PRODUCTS } from '../../../lib/initialProducts';
import { Plus, Pencil, Trash2, X, Check, LogOut, Package, ShoppingCart, RefreshCw } from 'lucide-react';
import Link from 'next/link';

const EMPTY = { name: '', category: CATEGORIES[0], price: '', unit: '', stock: '', emoji: '🛒', description: '' };

export default function AdminProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing,  setEditing]  = useState(null);
  const [form,     setForm]     = useState(EMPTY);
  const [filter,   setFilter]   = useState('All');
  const [confirm,  setConfirm]  = useState(null);

  useEffect(() => {
    if (!isAdminLoggedIn()) { router.replace('/admin'); return; }
    setProducts(getProducts());
  }, []);

  function persist(p) { setProducts(p); saveProducts(p); }

  function openNew()        { setEditing(null); setForm(EMPTY); setShowForm(true); }
  function openEdit(prod)   { setEditing(prod.id); setForm({ ...prod }); setShowForm(true); }
  function closeForm()      { setShowForm(false); setEditing(null); setForm(EMPTY); }

  function save() {
    if (!form.name || !form.price || !form.unit) return alert('Name, price and unit are required.');
    const now = { ...form, price: Number(form.price), stock: Number(form.stock) || 0 };
    if (editing) {
      persist(products.map(p => p.id === editing ? { ...now, id: editing } : p));
    } else {
      persist([...products, { ...now, id: 'p' + Date.now() }]);
    }
    closeForm();
  }

  function remove(id) {
    persist(products.filter(p => p.id !== id));
    setConfirm(null);
  }

  function resetToDefault() {
    if (window.confirm('Reset ALL products to default? This cannot be undone.')) {
      persist(INITIAL_PRODUCTS);
    }
  }

  function logout() { adminLogout(); router.push('/admin'); }

  const cats   = ['All', ...CATEGORIES];
  const shown  = filter === 'All' ? products : products.filter(p => p.category === filter);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Admin Nav */}
      <div className="bg-brand-900 text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="font-display font-bold text-lg">🏪 Jinendra Admin</span>
          <Link href="/admin/products" className="text-white/80 hover:text-white text-sm font-body px-3 py-1 bg-white/10 rounded-lg">Products</Link>
          <Link href="/admin/orders"   className="text-white/80 hover:text-white text-sm font-body px-3 py-1 hover:bg-white/10 rounded-lg">Orders</Link>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/" className="text-white/70 hover:text-white text-xs font-body">← View Site</Link>
          <button onClick={logout} className="flex items-center gap-1 text-sm font-body text-white/80 hover:text-white">
            <LogOut size={14} /> Logout
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="font-display font-bold text-2xl text-slate-800">Product Management</h1>
            <p className="font-body text-slate-500 text-sm">{products.length} products in store</p>
          </div>
          <div className="flex gap-2">
            <button onClick={resetToDefault}
              className="flex items-center gap-1.5 border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 px-4 py-2 rounded-xl text-sm font-body transition-colors">
              <RefreshCw size={14} /> Reset
            </button>
            <button onClick={openNew}
              className="flex items-center gap-1.5 bg-brand-700 hover:bg-brand-800 text-white px-4 py-2 rounded-xl text-sm font-body font-medium transition-colors">
              <Plus size={16} /> Add Product
            </button>
          </div>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
          {cats.map(c => (
            <button key={c} onClick={() => setFilter(c)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium font-body transition-all ${
                filter === c ? 'bg-brand-700 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-300'
              }`}>
              {c} {c !== 'All' && `(${products.filter(p=>p.category===c).length})`}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm font-body">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  {['Product', 'Category', 'Price', 'Unit', 'Stock', 'Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {shown.length === 0 && (
                  <tr><td colSpan={6} className="text-center py-10 text-slate-400">No products</td></tr>
                )}
                {shown.map(p => (
                  <tr key={p.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{p.emoji}</span>
                        <div>
                          <div className="font-medium text-slate-800">{p.name}</div>
                          <div className="text-xs text-slate-400 truncate max-w-[160px]">{p.description}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="bg-brand-50 text-brand-700 text-xs font-medium px-2 py-1 rounded-full">{p.category}</span>
                    </td>
                    <td className="px-4 py-3 font-display font-semibold text-brand-700">₹{p.price}</td>
                    <td className="px-4 py-3 text-slate-500">{p.unit}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                        p.stock === 0 ? 'bg-red-100 text-red-600' :
                        p.stock <= 5  ? 'bg-amber-100 text-amber-600' :
                                        'bg-green-100 text-green-700'
                      }`}>
                        {p.stock === 0 ? 'Out' : p.stock}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => openEdit(p)}
                          className="p-1.5 hover:bg-brand-50 text-brand-600 rounded-lg transition-colors">
                          <Pencil size={14} />
                        </button>
                        <button onClick={() => setConfirm(p.id)}
                          className="p-1.5 hover:bg-red-50 text-red-400 rounded-lg transition-colors">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Delete confirm modal */}
      {confirm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl">
            <h3 className="font-display font-bold text-lg text-slate-800 mb-2">Delete Product?</h3>
            <p className="font-body text-slate-500 text-sm mb-5">This action cannot be undone.</p>
            <div className="flex gap-2">
              <button onClick={() => setConfirm(null)} className="flex-1 border border-slate-200 py-2.5 rounded-xl font-body text-sm hover:bg-slate-50">Cancel</button>
              <button onClick={() => remove(confirm)} className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-xl font-body text-sm font-medium">Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Product form modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4 py-6 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h3 className="font-display font-bold text-lg text-slate-800">{editing ? 'Edit Product' : 'New Product'}</h3>
              <button onClick={closeForm} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
            </div>
            <div className="px-6 py-4 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Emoji</label>
                  <input value={form.emoji} onChange={e => setForm(p=>({...p, emoji: e.target.value}))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-2xl text-center focus:outline-none focus:ring-2 focus:ring-brand-300" maxLength={2} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Category *</label>
                  <select value={form.category} onChange={e => setForm(p=>({...p, category: e.target.value}))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-300">
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Product Name *</label>
                <input value={form.name} placeholder="e.g. Basmati Rice"
                  onChange={e => setForm(p=>({...p, name: e.target.value}))}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-300" />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Description</label>
                <textarea value={form.description} placeholder="Short product description…"
                  onChange={e => setForm(p=>({...p, description: e.target.value}))}
                  rows={2} className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-300 resize-none" />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Price (₹) *</label>
                  <input type="number" min="0" value={form.price} placeholder="85"
                    onChange={e => setForm(p=>({...p, price: e.target.value}))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-300" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Unit *</label>
                  <input value={form.unit} placeholder="1 kg"
                    onChange={e => setForm(p=>({...p, unit: e.target.value}))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-300" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Stock</label>
                  <input type="number" min="0" value={form.stock} placeholder="50"
                    onChange={e => setForm(p=>({...p, stock: e.target.value}))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-300" />
                </div>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-slate-100 flex gap-2">
              <button onClick={closeForm} className="flex-1 border border-slate-200 py-2.5 rounded-xl font-body text-sm hover:bg-slate-50">Cancel</button>
              <button onClick={save}
                className="flex-1 bg-brand-700 hover:bg-brand-800 text-white py-2.5 rounded-xl font-body text-sm font-medium flex items-center justify-center gap-1">
                <Check size={14} /> {editing ? 'Save Changes' : 'Add Product'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
