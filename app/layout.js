import './globals.css';
import { CartProvider } from '../components/CartProvider';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { MessageCircle } from 'lucide-react';

export const metadata = {
  title: 'Jinendra Enterprises — Fresh Kirana & Spices',
  description: 'Shop fresh groceries, premium spices, oils, and daily essentials with home delivery. Jinendra Enterprises, Manasa MP.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />

          {/* WhatsApp floating button */}
          <a href="https://wa.me/919977469984"
            target="_blank" rel="noreferrer"
            className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-110 flex items-center gap-2 group">
            <MessageCircle size={24} />
            <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap text-sm font-medium pr-0 group-hover:pr-1">
              Order on WhatsApp
            </span>
          </a>
        </CartProvider>
      </body>
    </html>
  );
}
