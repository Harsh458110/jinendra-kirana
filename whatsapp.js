const WHATSAPP_NUMBER = '919977469984';

export function buildWhatsAppMessage(order) {
  const { id, customer, items, total, slot } = order;

  const itemLines = items
    .map(i => `  • ${i.name} x${i.qty} (${i.unit}) — ₹${i.price * i.qty}`)
    .join('\n');

  const message = `
🛒 *New Order — Jinendra Enterprises*
━━━━━━━━━━━━━━━━━━━
🆔 Order ID: *${id}*
📅 ${new Date().toLocaleString('en-IN')}

👤 *Customer Details*
Name: ${customer.name}
Phone: ${customer.phone}
Address: ${customer.address}
Locality: ${customer.locality}

📦 *Items Ordered*
${itemLines}

💰 *Total: ₹${total}*
🚚 Delivery Slot: ${slot}
💵 Payment: Cash on Delivery

━━━━━━━━━━━━━━━━━━━
Thank you for ordering from *Jinendra Enterprises*! 🙏
`.trim();

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
