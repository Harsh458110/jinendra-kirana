# 🏪 Jinendra Enterprises — Kirana Store Website

A full-stack kirana store website with cart, checkout, order tracking, and admin panel.

## ✨ Features

- **Home Page** — Hero banner, categories, featured products, WhatsApp CTA
- **Shop Page** — Browse all products, filter by category, search, sort by price
- **Cart + Checkout** — Add to cart, quantity controls, delivery form (name, phone, address, slot), WhatsApp order
- **Order Tracking** — Track by Order ID, live status progress
- **Admin Panel** — Password-protected dashboard with:
  - Product Management (Add / Edit / Delete / Reset)
  - Order Management (View, update status, WhatsApp customer)

## 🚀 Deploy to Vercel (Step-by-Step)

### 1. Upload to GitHub
```bash
git init
git add .
git commit -m "Initial commit — Jinendra Enterprises"
```
Create a new repo at [github.com/new](https://github.com/new), then:
```bash
git remote add origin https://github.com/YOUR_USERNAME/jinendra-kirana.git
git push -u origin main
```

### 2. Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) → **New Project**
2. Import your GitHub repo
3. In **Environment Variables**, add:
   - Key: `NEXT_PUBLIC_ADMIN_PASS`
   - Value: `your-secure-password` ← **change this!**
4. Click **Deploy** ✅

That's it! Your site will be live in ~2 minutes.

## 🔐 Admin Access

- URL: `https://your-domain.vercel.app/admin`
- Default password: `jinendra123`
- **Change it** in Vercel → Project → Settings → Environment Variables

## 📱 Local Development

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## 📦 Tech Stack

| Layer      | Tech                     |
|------------|--------------------------|
| Framework  | Next.js 14 (App Router)  |
| Styling    | Tailwind CSS             |
| Icons      | Lucide React             |
| Fonts      | Sora + DM Sans (Google)  |
| Storage    | localStorage (client)    |
| Deployment | Vercel                   |

## 🛒 Order Flow

1. Customer adds items to cart
2. Fills delivery form (name, phone, address, slot)
3. Places order → Order ID generated
4. **WhatsApp message** auto-built → customer sends to your number
5. You receive order on WhatsApp + it appears in Admin → Orders
6. Update status: Confirmed → Out for Delivery → Delivered

## 📞 WhatsApp Number

Orders go to: **+91 99774 69984**

To change, edit `lib/whatsapp.js` → `WHATSAPP_NUMBER`

## 🗂️ Project Structure

```
jinendra-kirana/
├── app/
│   ├── page.js              # Home
│   ├── shop/page.js         # Shop & Browse
│   ├── cart/page.js         # Cart + Checkout
│   ├── track/page.js        # Order Tracking
│   └── admin/
│       ├── page.js          # Admin Login
│       ├── products/page.js # Product CRUD
│       └── orders/page.js   # Order Management
├── components/
│   ├── CartProvider.js      # Global cart context
│   ├── Navbar.js
│   ├── Footer.js
│   └── ProductCard.js
└── lib/
    ├── initialProducts.js   # Seed products (28 items)
    ├── storage.js           # localStorage helpers
    └── whatsapp.js          # WhatsApp message builder
```

## 💡 Customization Tips

- **Add products**: Admin panel → Products → Add Product
- **Change store name**: `app/layout.js` → metadata + Navbar
- **Change colors**: `tailwind.config.js` → `colors.brand`
- **Add delivery areas**: `app/cart/page.js` → `LOCALITIES` array
- **Change delivery slots**: `app/cart/page.js` → `SLOTS` array
