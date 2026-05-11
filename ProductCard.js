'use client';
import { useCart } from './CartProvider';
import { ShoppingCart, Plus, Minus, Check } from 'lucide-react';
import { useState } from 'react';

export default function ProductCard({ product }) {
  const { cart, addToCart, updateQty, removeFromCart } = useCart();
  const cartItem = cart.find(i => i.id === product.id);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-200 group overflow-hidden flex flex-col">
      {/* Emoji / image area */}
      <div className="bg-gradient-to-br from-brand-50 to-brand-100 flex items-center justify-center h-32 text-5xl relative">
        <span>{product.emoji}</span>
        {product.stock <= 5 && product.stock > 0 && (
          <span className="absolute top-2 right-2 bg-amber-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
            Low Stock
          </span>
        )}
        {product.stock === 0 && (
          <span className="absolute inset-0 bg-white/70 flex items-center justify-center text-sm font-bold text-red-500 rounded-t-2xl">
            Out of Stock
          </span>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs text-brand-600 font-medium font-body mb-1">{product.category}</span>
        <h3 className="font-display font-semibold text-slate-800 text-base leading-tight mb-1">{product.name}</h3>
        <p className="text-xs text-slate-500 font-body leading-relaxed mb-3 flex-1 line-clamp-2">{product.description}</p>

        <div className="flex items-center justify-between mt-auto">
          <div>
            <span className="font-display font-bold text-xl text-brand-800">₹{product.price}</span>
            <span className="text-xs text-slate-400 font-body ml-1">/ {product.unit}</span>
          </div>

          {cartItem ? (
            <div className="flex items-center gap-1 bg-brand-50 rounded-xl p-1">
              <button
                onClick={() => cartItem.qty === 1 ? removeFromCart(product.id) : updateQty(product.id, cartItem.qty - 1)}
                className="w-7 h-7 flex items-center justify-center bg-white rounded-lg shadow-sm hover:bg-red-50 hover:text-red-500 transition-colors">
                <Minus size={14} />
              </button>
              <span className="w-6 text-center font-display font-bold text-sm text-brand-800">{cartItem.qty}</span>
              <button
                onClick={() => updateQty(product.id, cartItem.qty + 1)}
                className="w-7 h-7 flex items-center justify-center bg-brand-700 text-white rounded-lg hover:bg-brand-800 transition-colors">
                <Plus size={14} />
              </button>
            </div>
          ) : (
            <button
              onClick={handleAdd}
              disabled={product.stock === 0}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium font-body transition-all ${
                added
                  ? 'bg-green-500 text-white'
                  : product.stock === 0
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  : 'bg-brand-700 hover:bg-brand-800 text-white active:scale-95'
              }`}>
              {added ? <Check size={14} /> : <ShoppingCart size={14} />}
              {added ? 'Added!' : 'Add'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
