'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getOrders, updateOrderStatus, isAdminLoggedIn, adminLogout } from '../../../lib/storage';
import { buildWhatsAppMessage } from '../../../lib/whatsapp';
import { LogOut, MessageCircle, ChevronDown, Eye, RefreshCw } from 'lucide-react';
import Link from 'next/link';

const STATUS_OPTIONS = ['Placed', 'Confirmed', 'Out for Delivery', 'Delivered', 'Cancelled'];

const STATUS_COLORS = {
  'Placed':             'bg-blue-100 text-blue-700',
  'Confirmed':          'bg-purple-100 text-purple-700',
  'Out for Delivery':   'bg-amber-100 text-amber-700',
  'Delivered':          'bg-green-100 text-green-700',
  'Cancelled':          'bg-red-100 text-red-700',
};

export default function AdminOrdersPage() {
  const router = useRouter();
  const [orders,  setOrders]  = useState([]);
  const [filter,  setFilter]  = useState('All');
  const [detail,  setDetail]  = useState(null);

  useEffect(() => {
    if (!isAdminLoggedIn()) { router.replace('/admin'); return; }
    load();
  }, []);

  function load() { setOrders(getOrders()); }

  function changeStatus(id, status) {
    updateOrderStatus(id, status);
    load();
    if (detail?.id === id) setDetail(prev => ({ ...prev, status }));
  }

  function logout() { adminLogout(); router.push('/admin'); }

  const statuses = ['All', ...STATUS_OPTIONS];
  const shown    = filter === 'All' ? orders : orders.filter(o => o.status === filter);

  const counts = STATUS_OPTIONS.reduce((acc, s) => {
    acc[s] = orders.filter(o => o.status === s).length;
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Admin Nav */}
      <div className="bg-brand-900 text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="font-display font-bold text-lg">🏪 Jinendra Admin</span>
          <Link href="/admin/products" className="text-white/80 hover:text-white text-sm font-body px-3 py-1 hover:bg-white/10 rounded-lg">Products</Link>
          <Link href="/admin/orders"   className="text-white text-sm font-body px-3 py-1 bg-white/10 rounded-lg">Orders</Link>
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
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display font-bold text-2xl text-slate-800">Order Management</h1>
            <p className="font-body text-slate-500 text-sm">{orders.length} total orders</p>
          </div>
          <button onClick={load} className="flex items-center gap-1.5 border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 px-4 py-2 rounded-xl text-sm font-body">
            <RefreshCw size={14} /> Refresh
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
          {STATUS_OPTIONS.map(s => (
            <button key={s} onClick={() => setFilter(s === filter ? 'All' : s)}
              className={`bg-white rounded-xl border p-3 text-center transition-all ${filter === s ? 'border-brand-400 shadow-sm' : 'border-slate-100 hover:border-slate-200'}`}>
              <div className="font-display font-bold text-2xl text-slate-800">{counts[s] || 0}</div>
              <div className={`text-xs font-medium px-2 py-0.5 rounded-full mt-1 ${STATUS_COLORS[s]}`}>{s}</div>
            </button>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
          {statuses.map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium font-body transition-all ${
                filter === s ? 'bg-brand-700 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-300'
              }`}>
              {s}
            </button>
          ))}
        </div>

        {/* Orders list */}
        {shown.length === 0 ? (
          <div className="text-center py-20 text-slate-400 bg-white rounded-2xl border border-slate-100">
            <div className="text-4xl mb-2">📭</div>
            <p className="font-body">No orders in this category</p>
          </div>
        ) : (
          <div className="space-y-3">
            {shown.map(order => (
              <div key={order.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-display font-bold text-slate-800">{order.id}</span>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${STATUS_COLORS[order.status]}`}>
                        {order.status}
                      </span>
                    </div>
                    <div className="font-body text-sm text-slate-600">
                      👤 {order.customer.name} · 📞 {order.customer.phone}
                    </div>
                    <div className="font-body text-xs text-slate-400 mt-0.5">
                      📍 {order.customer.address}, {order.customer.locality} · 🕐 {order.slot}
                    </div>
                    <div className="font-body text-xs text-slate-400 mt-0.5">
                      {new Date(order.createdAt).toLocaleString('en-IN')} · {order.items.length} items · <span className="font-bold text-brand-700">₹{order.total}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button onClick={() => setDetail(detail?.id === order.id ? null : order)}
                      className="p-2 hover:bg-brand-50 text-brand-600 rounded-xl transition-colors">
                      <Eye size={16} />
                    </button>
                    <a href={buildWhatsAppMessage(order)} target="_blank" rel="noreferrer"
                      className="p-2 hover:bg-green-50 text-green-600 rounded-xl transition-colors">
                      <MessageCircle size={16} />
                    </a>
                    <select value={order.status} onChange={e => changeStatus(order.id, e.target.value)}
                      className="border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-body focus:outline-none focus:ring-2 focus:ring-brand-300 bg-white">
                      {STATUS_OPTIONS.map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                {/* Detail expand */}
                {detail?.id === order.id && (
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <h4 className="font-body text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Items</h4>
                    <div className="space-y-1.5">
                      {order.items.map(i => (
                        <div key={i.id} className="flex justify-between items-center bg-slate-50 rounded-lg px-3 py-2 text-sm font-body">
                          <span>{i.emoji} {i.name} <span className="text-slate-400">×{i.qty}</span> <span className="text-slate-400 text-xs">{i.unit}</span></span>
                          <span className="font-semibold text-brand-700">₹{i.price * i.qty}</span>
                        </div>
                      ))}
                    </div>
                    {order.customer.notes && (
                      <div className="mt-3 bg-amber-50 rounded-lg px-3 py-2 text-xs font-body text-amber-800">
                        📝 Note: {order.customer.notes}
                      </div>
                    )}
                    <div className="flex justify-end mt-3 font-display font-bold text-brand-800">
                      Total: ₹{order.total}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
