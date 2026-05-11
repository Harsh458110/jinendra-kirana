'use client';
import { useState } from 'react';
import { getOrders } from '../../lib/storage';
import { Search, Package, CheckCircle, Truck, Clock, XCircle } from 'lucide-react';

const STATUS_CONFIG = {
  'Placed':     { icon: <Package size={18} />,      color: 'bg-blue-100 text-blue-700',   label: 'Order Placed' },
  'Confirmed':  { icon: <CheckCircle size={18} />,  color: 'bg-purple-100 text-purple-700', label: 'Confirmed' },
  'Out for Delivery': { icon: <Truck size={18} />,  color: 'bg-amber-100 text-amber-700',  label: 'Out for Delivery' },
  'Delivered':  { icon: <CheckCircle size={18} />,  color: 'bg-green-100 text-green-700',  label: 'Delivered ✓' },
  'Cancelled':  { icon: <XCircle size={18} />,      color: 'bg-red-100 text-red-700',      label: 'Cancelled' },
};

const STATUS_STEPS = ['Placed', 'Confirmed', 'Out for Delivery', 'Delivered'];

export default function TrackPage() {
  const [query,  setQuery]  = useState('');
  const [order,  setOrder]  = useState(null);
  const [notFound, setNotFound] = useState(false);

  function search() {
    const orders = getOrders();
    const found = orders.find(o => o.id.toLowerCase() === query.trim().toLowerCase());
    if (found) { setOrder(found); setNotFound(false); }
    else        { setOrder(null); setNotFound(true); }
  }

  const stepIdx = order ? STATUS_STEPS.indexOf(order.status) : -1;

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <div className="text-5xl mb-3">📦</div>
        <h1 className="font-display font-bold text-3xl text-slate-800 mb-2">Track Your Order</h1>
        <p className="font-body text-slate-500">Enter your order ID to check delivery status</p>
      </div>

      {/* Search box */}
      <div className="flex gap-2 mb-6">
        <input type="text" placeholder="Enter Order ID (e.g. JE1ABC...)"
          value={query} onChange={e => setQuery(e.target.value.toUpperCase())}
          onKeyDown={e => e.key === 'Enter' && search()}
          className="flex-1 px-4 py-3 border border-slate-200 rounded-xl font-body text-sm focus:outline-none focus:ring-2 focus:ring-brand-300"
        />
        <button onClick={search}
          className="bg-brand-700 hover:bg-brand-800 text-white px-5 py-3 rounded-xl flex items-center gap-2 font-body font-medium transition-colors">
          <Search size={16} /> Track
        </button>
      </div>

      {/* Not found */}
      {notFound && (
        <div className="text-center py-10 bg-red-50 rounded-2xl border border-red-100">
          <div className="text-3xl mb-2">😕</div>
          <p className="font-body text-red-600 font-medium">Order not found.</p>
          <p className="font-body text-sm text-red-400 mt-1">Check your order ID or contact us on WhatsApp.</p>
        </div>
      )}

      {/* Order found */}
      {order && (
        <div className="bg-white rounded-3xl border border-brand-100 shadow-md overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-brand-800 to-brand-700 text-white p-6">
            <div className="flex items-center justify-between mb-1">
              <span className="font-body text-brand-200 text-sm">Order ID</span>
              <span className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full ${STATUS_CONFIG[order.status]?.color}`}>
                {STATUS_CONFIG[order.status]?.icon}
                {STATUS_CONFIG[order.status]?.label}
              </span>
            </div>
            <div className="font-display font-bold text-2xl tracking-wider">{order.id}</div>
            <div className="font-body text-xs text-brand-300 mt-1">
              Placed: {new Date(order.createdAt).toLocaleString('en-IN')}
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Progress */}
            {order.status !== 'Cancelled' && (
              <div>
                <h3 className="font-display font-semibold text-slate-700 mb-4 text-sm">Delivery Progress</h3>
                <div className="flex items-center">
                  {STATUS_STEPS.map((s, i) => (
                    <div key={s} className="flex items-center flex-1 last:flex-none">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                        i <= stepIdx ? 'bg-brand-700 text-white' : 'bg-slate-100 text-slate-400'
                      }`}>
                        {i < stepIdx ? '✓' : i + 1}
                      </div>
                      <div className="hidden sm:block text-center -mt-6 ml-1">
                        <div className={`text-xs font-body ${i <= stepIdx ? 'text-brand-700 font-medium' : 'text-slate-400'}`}>
                          {s}
                        </div>
                      </div>
                      {i < STATUS_STEPS.length - 1 && (
                        <div className={`flex-1 h-1 mx-1 rounded-full ${i < stepIdx ? 'bg-brand-700' : 'bg-slate-100'}`} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Customer info */}
            <div>
              <h3 className="font-display font-semibold text-slate-700 mb-3 text-sm">Delivery Info</h3>
              <div className="bg-slate-50 rounded-xl p-4 font-body text-sm space-y-1.5">
                <div className="flex gap-2"><span className="text-slate-500 w-20 shrink-0">Name</span><span className="font-medium text-slate-800">{order.customer.name}</span></div>
                <div className="flex gap-2"><span className="text-slate-500 w-20 shrink-0">Phone</span><span className="font-medium text-slate-800">{order.customer.phone}</span></div>
                <div className="flex gap-2"><span className="text-slate-500 w-20 shrink-0">Address</span><span className="font-medium text-slate-800">{order.customer.address}, {order.customer.locality}</span></div>
                <div className="flex gap-2"><span className="text-slate-500 w-20 shrink-0">Slot</span><span className="font-medium text-slate-800">{order.slot}</span></div>
              </div>
            </div>

            {/* Items */}
            <div>
              <h3 className="font-display font-semibold text-slate-700 mb-3 text-sm">Items Ordered</h3>
              <div className="space-y-2">
                {order.items.map(i => (
                  <div key={i.id} className="flex items-center justify-between bg-slate-50 rounded-xl px-4 py-2.5">
                    <span className="font-body text-sm text-slate-700">{i.emoji} {i.name} <span className="text-slate-400">×{i.qty}</span></span>
                    <span className="font-display font-semibold text-brand-700">₹{i.price * i.qty}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between font-display font-bold text-lg text-slate-800 mt-3 px-1">
                <span>Total</span>
                <span>₹{order.total}</span>
              </div>
            </div>

            <a href="https://wa.me/919977469984"
              className="block text-center bg-green-500 hover:bg-green-600 text-white font-body font-medium py-3 rounded-xl transition-colors">
              💬 Chat with us for updates
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
