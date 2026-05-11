import Link from 'next/link';
import { Phone, MapPin, Clock, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-white mt-20">
      <div className="max-w-6xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">

        <div>
          <h3 className="font-display font-bold text-xl mb-3">Jinendra Enterprises</h3>
          <p className="text-brand-200 text-sm leading-relaxed font-body">
            Your trusted kirana store for fresh groceries, premium spices, and daily essentials.
            Quality you can taste, service you can trust.
          </p>
          <a href="https://wa.me/919977469984"
            className="inline-flex items-center gap-2 mt-4 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors">
            <MessageCircle size={16} /> WhatsApp Us
          </a>
        </div>

        <div>
          <h4 className="font-display font-semibold text-lg mb-4">Quick Links</h4>
          <ul className="space-y-2 text-brand-200 text-sm font-body">
            {[['/', 'Home'], ['/shop', 'Shop'], ['/cart', 'Cart'], ['/track', 'Track Order'], ['/admin', 'Admin']].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="hover:text-white transition-colors">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-lg mb-4">Contact Us</h4>
          <ul className="space-y-3 text-brand-200 text-sm font-body">
            <li className="flex items-start gap-2">
              <Phone size={16} className="mt-0.5 shrink-0 text-accent" />
              <span>+91 99774 69984</span>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-accent" />
              <span>Manasa, Madhya Pradesh</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock size={16} className="mt-0.5 shrink-0 text-accent" />
              <span>Mon–Sun: 7:00 AM – 9:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-brand-800 py-4 text-center text-brand-400 text-xs font-body">
        © {new Date().getFullYear()} Jinendra Enterprises. All rights reserved.
      </div>
    </footer>
  );
}
