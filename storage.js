import { INITIAL_PRODUCTS } from './initialProducts';

// ── Products ──────────────────────────────────────────────
export function getProducts() {
  if (typeof window === 'undefined') return INITIAL_PRODUCTS;
  const stored = localStorage.getItem('je_products');
  if (!stored) {
    localStorage.setItem('je_products', JSON.stringify(INITIAL_PRODUCTS));
    return INITIAL_PRODUCTS;
  }
  return JSON.parse(stored);
}

export function saveProducts(products) {
  localStorage.setItem('je_products', JSON.stringify(products));
}

// ── Cart ──────────────────────────────────────────────────
export function getCart() {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem('je_cart');
  return stored ? JSON.parse(stored) : [];
}

export function saveCart(cart) {
  localStorage.setItem('je_cart', JSON.stringify(cart));
}

// ── Orders ────────────────────────────────────────────────
export function getOrders() {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem('je_orders');
  return stored ? JSON.parse(stored) : [];
}

export function saveOrders(orders) {
  localStorage.setItem('je_orders', JSON.stringify(orders));
}

export function addOrder(order) {
  const orders = getOrders();
  orders.unshift(order);
  saveOrders(orders);
}

export function updateOrderStatus(orderId, status) {
  const orders = getOrders();
  const idx = orders.findIndex(o => o.id === orderId);
  if (idx !== -1) {
    orders[idx].status = status;
    orders[idx].updatedAt = new Date().toISOString();
    saveOrders(orders);
  }
}

// ── Admin Auth ────────────────────────────────────────────
export function isAdminLoggedIn() {
  if (typeof window === 'undefined') return false;
  return sessionStorage.getItem('je_admin') === 'true';
}

export function adminLogin(password) {
  const ADMIN_PASS = process.env.NEXT_PUBLIC_ADMIN_PASS || 'jinendra123';
  if (password === ADMIN_PASS) {
    sessionStorage.setItem('je_admin', 'true');
    return true;
  }
  return false;
}

export function adminLogout() {
  sessionStorage.removeItem('je_admin');
}
