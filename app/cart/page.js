'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '../../components/CartProvider';
import { addOrder } from '../../lib/storage';
import { buildWhatsAppMessage } from '../../lib/whatsapp';
import { ShoppingBag, Trash2, Plus, Minus, ChevronRight, CheckCircle, MessageCircle } from 'lucide-react';

const SLOTS = [
  'Morning (7 AM – 10 AM)',
  'Afternoon (11 AM – 2 PM)',
  'Evening (4 PM – 7 PM)',
  'Night (7 PM – 9 PM)',
];

const LOCALITIES = [
  'Manasa',
  'Neemuch',
  'Ratlam',
  'Nearby village (specify in address)',
];

function genId() {
  return 'JE' + Date.now().toString(36).toUpperCase();
}

export default function CartPage() {
  const { cart, removeFromCart, updateQty, clearCart, total } = useCart();
  const [step,      setStep]      = useState('cart');   // 'cart' | 'checkout' | 'success'
  const [orderData, setOrderData] = useState(null);
  const [form,      setForm]      = useState({
    name: '', phone: '', address: '', locality: 'Manasa', slot: SLOTS[2], notes: '',
  });
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!form.name.trim())    e.name    = 'Name is required';
    if (!form.phone.match(/^[6-9]\d{9}$/)) e.phone = 'Enter valid 10-digit mobile';
    if (!form.address.trim()) e.address = 'Address is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleCheckout() {
    if (!validate()) return;
    const id = genId();
    const order = {
      id,
      customer: { ...form },
      items: cart.map(i => ({ id: i.id, name: i.name, unit: i.unit, price: i.price, qty: i.qty, emoji: i.emoji })),
      total,
      slot: form.slot,
      status: 'Placed',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    addOrder(order);
    setOrderData(order);
    clearCart();
    setStep('success');
  }

  // ── Empty cart ────────────────────────────────────────
  if (step === 'cart' && cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-7xl mb-4">🛒</div>
        <h2 className="font-display font-bold text-2xl text-slate-700 mb-2">Your cart is empty</h2>
        <p className="font-body text-slate-400 mb-8">Add some items from our shop to get started!</p>
        <Link href="/shop"
          className="inline-flex items-center gap-2 bg-brand-700 hover:bg-brand-800 text-white px-8 py-3.5 rounded-2xl font-display font-semibold transition-colors">
          <ShoppingBag size={18} /> Go to Shop
        </Link>
      </div>
    );
  }

  // ── Success ────────────────────────────────────────
  if (step === 'success' && orderData) {
    const waUrl = buildWhatsAppMessage(orderData);
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-3xl border border-brand-100 shadow-lg p-10">
          <CheckCircle size={56} className="text-green-500 mx-auto mb-4" />
          <h2 className="font-display font-bold text-2xl text-slate-800 mb-1">Order Placed! 🎉</h2>
          <p className="font-body text-slate-500 mb-2">Your order ID is</p>
          <div className="bg-brand-50 rounded-xl px-6 py-3 font-display font-bold text-2xl text-brand-800 mb-6 tracking-widest">
            {orderData.id}
          </div>
          <p className="font-body text-sm text-slate-500 mb-6">
            Save this ID to track your order. Now send it to us on WhatsApp for faster confirmation!
          </p>
          <a href={waUrl} target="_blank" rel="noreferrer"
            className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-display font-semibold px-8 py-4 rounded-2xl transition-colors mb-3 shadow-lg shadow-green-200 w-full">
            <MessageCircle size={20} /> Send Order on WhatsApp
          </a>
          <Link href="/track"
            className="block text-brand-600 text-sm font-medium hover:underline mb-2">
            Track your order → {orderData.id}
          </Link>
          <Link href="/shop" className="block text-slate-400 text-sm hover:underline">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  // ── Checkout form ──────────────────────────────────
  if (step === 'checkout') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <button onClick={() => setStep('cart')} className="flex items-center gap-1 text-brand-600 text-sm font-medium mb-6 hover:underline">
          ← Back to Cart
        </button>
        <h1 className="font-display font-bold text-2xl text-slate-800 mb-6">Delivery Details</h1>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
          {[
            { key: 'name',    label: 'Full Name',    type: 'text',  placeholder: 'e.g. Ramesh Sharma' },
            { key: 'phone',   label: 'Mobile Number',type: 'tel',   placeholder: '10-digit mobile' },
            { key: 'address', label: 'Full Address', type: 'text',  placeholder: 'House no., Street, Mohalla…' },
          ].map(f => (
            <div key={f.key}>
              <label className="block text-sm font-medium text-slate-700 font-body mb-1">{f.label} *</label>
              <input type={f.type} value={form[f.key]} placeholder={f.placeholder}
                onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                className={`w-full px-4 py-2.5 border rounded-xl font-body text-sm focus:outline-none focus:ring-2 focus:ring-brand-300 transition-all ${errors[f.key] ? 'border-red-400 bg-red-50' : 'border-slate-200'}`}
              />
              {errors[f.key] && <p className="text-red-500 text-xs mt-1 font-body">{errors[f.key]}</p>}
            </div>
          ))}

          <div>
            <label className="block text-sm font-medium text-slate-700 font-body mb-1">Locality / Area *</label>
            <select value={form.locality} onChange={e => setForm(p => ({ ...p, locality: e.target.value }))}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl font-body text-sm focus:outline-none focus:ring-2 focus:ring-brand-300">
              {LOCALITIES.map(l => <option key={l}>{l}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 font-body mb-1">Preferred Delivery Slot</label>
            <div className="grid grid-cols-2 gap-2">
              {SLOTS.map(s => (
                <button key={s} onClick={() => setForm(p => ({ ...p, slot: s }))}
                  className={`text-left px-3 py-2.5 rounded-xl border text-xs font-body transition-all ${
                    form.slot === s ? 'border-brand-600 bg-brand-50 text-brand-700 font-medium' : 'border-slate-200 text-slate-600 hover:border-brand-300'
                  }`}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 font-body mb-1">Special Instructions (optional)</label>
            <textarea value={form.notes} placeholder="Any specific instructions for delivery…"
              onChange={e => setForm(p => ({ ...p, notes: e.target.value }))}
              rows={2}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl font-body text-sm focus:outline-none focus:ring-2 focus:ring-brand-300 resize-none" />
          </div>
        </div>

        {/* Order summary */}
        <div className="bg-brand-50 rounded-2xl p-4 mt-4 border border-brand-100">
          <div className="flex justify-between font-body text-sm text-slate-600 mb-1">
            <span>Subtotal ({cart.reduce((s,i)=>s+i.qty,0)} items)</span>
            <span>₹{total}</span>
          </div>
          <div className="flex justify-between font-body text-sm text-slate-600 mb-3">
            <span>Delivery</span>
            <span className="text-green-600 font-medium">FREE</span>
          </div>
          <div className="flex justify-between font-display font-bold text-lg text-slate-800 border-t border-brand-200 pt-3">
            <span>Total</span>
            <span>₹{total}</span>
          </div>
          <p className="text-xs text-slate-500 font-body mt-1">💵 Cash on Delivery</p>
        </div>

        <button onClick={handleCheckout}
          className="w-full mt-4 bg-brand-700 hover:bg-brand-800 text-white font-display font-bold py-4 rounded-2xl transition-colors text-lg shadow-lg shadow-brand-200">
          Place Order ✓
        </button>
      </div>
    );
  }

  // ── Cart ───────────────────────────────────────────
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="font-display font-bold text-3xl text-slate-800 mb-6">Your Cart</h1>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Items */}
        <div className="flex-1 space-y-3">
          {cart.map(item => (
            <div key={item.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex items-center gap-4">
              <div className="text-3xl bg-brand-50 w-14 h-14 flex items-center justify-center rounded-xl shrink-0">{item.emoji}</div>
              <div className="flex-1 min-w-0">
                <div className="font-display font-semibold text-slate-800 text-sm truncate">{item.name}</div>
                <div className="font-body text-xs text-slate-400">{item.unit}</div>
                <div className="font-display font-bold text-brand-700 mt-0.5">₹{item.price * item.qty}</div>
              </div>
              <div className="flex items-center gap-1 bg-slate-50 rounded-xl p-1">
                <button onClick={() => updateQty(item.id, item.qty - 1)}
                  className="w-7 h-7 flex items-center justify-center bg-white rounded-lg shadow-sm hover:bg-red-50 hover:text-red-500 transition-colors">
                  <Minus size={12} />
                </button>
                <span className="w-7 text-center font-display font-bold text-sm">{item.qty}</span>
                <button onClick={() => updateQty(item.id, item.qty + 1)}
                  className="w-7 h-7 flex items-center justify-center bg-brand-700 text-white rounded-lg hover:bg-brand-800 transition-colors">
                  <Plus size={12} />
                </button>
              </div>
              <button onClick={() => removeFromCart(item.id)} className="text-slate-300 hover:text-red-500 transition-colors p-1">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="w-full lg:w-80 shrink-0">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sticky top-20">
            <h2 className="font-display font-bold text-lg text-slate-800 mb-4">Order Summary</h2>
            {cart.map(i => (
              <div key={i.id} className="flex justify-between text-xs font-body text-slate-500 mb-1">
                <span className="truncate max-w-[160px]">{i.name} × {i.qty}</span>
                <span>₹{i.price * i.qty}</span>
              </div>
            ))}
            <div className="border-t border-slate-100 mt-3 pt-3 flex justify-between font-body text-sm text-slate-600 mb-1">
              <span>Delivery</span>
              <span className="text-green-600 font-medium">FREE</span>
            </div>
            <div className="flex justify-between font-display font-bold text-xl text-slate-800 border-t border-slate-100 pt-3 mb-5">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
            <button onClick={() => setStep('checkout')}
              className="w-full bg-brand-700 hover:bg-brand-800 text-white font-display font-bold py-3.5 rounded-2xl transition-colors flex items-center justify-center gap-2">
              Proceed to Checkout <ChevronRight size={16} />
            </button>
            <a href={`https://wa.me/919977469984?text=${encodeURIComponent('Hi, I want to place an order from Jinendra Enterprises!\n\n' + cart.map(i=>`${i.emoji} ${i.name} x${i.qty} — ₹${i.price*i.qty}`).join('\n') + `\n\nTotal: ₹${total}`)}`}
              target="_blank" rel="noreferrer"
              className="mt-2 w-full flex items-center justify-center gap-2 border border-green-400 text-green-700 hover:bg-green-50 font-body font-medium py-3 rounded-2xl transition-colors text-sm">
              <MessageCircle size={16} /> Order via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
