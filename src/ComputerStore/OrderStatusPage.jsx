import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "./CartContext";
import { formatPrice } from "./products";

export default function OrderStatusPage() {
  const { orders } = useCart();
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [searched, setSearched] = useState(false);
  const order = searched ? orders.find((item) => item.number.toLowerCase() === orderNumber.trim().toLowerCase() && item.email.toLowerCase() === email.trim().toLowerCase()) : null;
  const submit = (event) => { event.preventDefault(); setSearched(true); };
  return <main id="top" className="order-status-page"><p className="eyebrow">A LITTLE REASSURANCE</p><h1>Where is it<br /><em>on its way to?</em></h1><p className="utility-intro">Look up a demo order using the order number and email address from checkout. Your order history is saved only in this browser.</p><form className="status-lookup" onSubmit={submit}><label>Order number<input value={orderNumber} onChange={(event) => { setOrderNumber(event.target.value); setSearched(false); }} placeholder="e.g. NS-A1B2C3" required /></label><label>Email used at checkout<input type="email" value={email} onChange={(event) => { setEmail(event.target.value); setSearched(false); }} required /></label><button className="primary-link">Look up order <span>→</span></button></form>
    {searched && !order && <div className="status-message" role="status"><strong>We couldn't find that demo order.</strong><p>Check the order number and email, or place a sample order first.</p></div>}
    {order && <section className="order-result"><div className="order-result-heading"><div><p className="eyebrow">DEMO ORDER</p><h2>{order.number}</h2></div><span className="order-status-pill">{order.status}</span></div><p className="order-date">Placed {new Date(order.createdAt).toLocaleDateString()}</p><div className="order-timeline"><div className="complete"><span>✓</span><div><strong>Order received</strong><small>Your sample order has been saved in this browser.</small></div></div><div><span>2</span><div><strong>Preparing your order</strong><small>This is an example status only.</small></div></div><div><span>3</span><div><strong>On its way</strong><small>No product will actually be shipped.</small></div></div></div><div className="order-result-items">{order.items.map((item) => <div key={item.cartLineId || item.id}><span>{item.name} × {item.quantity}</span><strong>{formatPrice(item.price * item.quantity)}</strong></div>)}<div className="summary-total"><span>Demo total</span><strong>{formatPrice(order.total)}</strong></div></div><p className="demo-note">This is a simulated order record. No payment or delivery exists.</p></section>}
    <p className="status-help">Need something else? <Link to="/support">Visit the help center →</Link></p>
  </main>;
}
