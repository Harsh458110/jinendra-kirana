'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { adminLogin, isAdminLoggedIn } from '../../lib/storage';
import { Lock, Eye, EyeOff, Store } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [pass,  setPass]  = useState('');
  const [show,  setShow]  = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAdminLoggedIn()) router.replace('/admin/products');
  }, []);

  function handleLogin(e) {
    e.preventDefault();
    if (adminLogin(pass)) {
      router.push('/admin/products');
    } else {
      setError('Incorrect password. Try again.');
      setPass('');
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-900 to-brand-800 flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl shadow-2xl p-10 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex bg-brand-100 p-4 rounded-2xl mb-4">
            <Store size={32} className="text-brand-700" />
          </div>
          <h1 className="font-display font-bold text-2xl text-slate-800">Admin Panel</h1>
          <p className="font-body text-slate-500 text-sm mt-1">Jinendra Enterprises Dashboard</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 font-body mb-1.5">Admin Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type={show ? 'text' : 'password'} value={pass} onChange={e => { setPass(e.target.value); setError(''); }}
                placeholder="Enter password"
                className="w-full pl-9 pr-10 py-3 border border-slate-200 rounded-xl font-body text-sm focus:outline-none focus:ring-2 focus:ring-brand-300"
              />
              <button type="button" onClick={() => setShow(!show)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {error && <p className="text-red-500 text-xs mt-1 font-body">{error}</p>}
          </div>

          <button type="submit"
            className="w-full bg-brand-700 hover:bg-brand-800 text-white font-display font-bold py-3.5 rounded-xl transition-colors">
            Login to Dashboard
          </button>
        </form>

        <p className="text-center text-xs text-slate-400 font-body mt-6">
          Default password: <code className="bg-slate-100 px-1.5 py-0.5 rounded">jinendra123</code>
        </p>
      </div>
    </div>
  );
}
