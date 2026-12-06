import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useCart } from "./CartContext";
import { formatPrice } from "./products";

export default function CheckoutPage() {
  const { items, subtotal, clear, saveOrder, currency } = useCart();
  const [complete, setComplete] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState("standard");
  const deliveryCost = deliveryMethod === "express" ? 18 : 0;
  const total = subtotal + deliveryCost;
  if (!items.length && !complete) return <Navigate to="/cart" replace />;
  const placeOrder = (event) => {
    event.preventDefault();
    const number = "NS-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    setOrderNumber(number);
    saveOrder({ number, email: new FormData(event.currentTarget).get("email"), createdAt: new Date().toISOString(), items: [...items], subtotal, deliveryCost, total, status: "Order received" });
    setComplete(true);
    clear();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  if (complete) return <main id="top" className="checkout-page order-success"><div className="success-icon">✓</div><p className="eyebrow">ORDER RECEIVED — DEMO ONLY</p><h1>Thank you for<br /><em>being here.</em></h1><p>Your sample order <strong>{orderNumber}</strong> is all set in this demo. No payment was collected and nothing will be shipped.</p><p className="order-lookup-hint">You can look it up later with your order number and checkout email.</p><div className="success-actions"><Link className="primary-link" to="/">Back to Northstar <span>→</span></Link><Link className="text-link" to="/order-status">Track this demo order&nbsp; ↗</Link></div></main>;
  return <main id="top" className="checkout-page"><p className="eyebrow">A FEW LAST DETAILS</p><h1>Make it <em>yours.</em></h1><div className="checkout-layout"><form className="checkout-form" onSubmit={placeOrder}>
    <fieldset><legend><span>01</span> Where should we send it?</legend><div className="form-grid"><label>First name<input name="firstName" autoComplete="given-name" required /></label><label>Last name<input name="lastName" autoComplete="family-name" required /></label><label className="form-span">Email address<input type="email" name="email" autoComplete="email" required /></label><label className="form-span">Street address<input name="address" autoComplete="street-address" required /></label><label>City<input name="city" autoComplete="address-level2" required /></label><label>Postal code<input name="postal" autoComplete="postal-code" required /></label><label className="form-span">Country<select name="country" autoComplete="country-name" defaultValue="" required><option value="" disabled>Select your country</option><option>United States</option><option>Canada</option><option>United Kingdom</option><option>France</option><option>Portugal</option><option>Other</option></select></label></div></fieldset>
    <fieldset><legend><span>02</span> Choose a delivery speed</legend><label className="delivery-choice"><input type="radio" name="delivery" checked={deliveryMethod === "standard"} onChange={() => setDeliveryMethod("standard")} /><span><strong>Thoughtful standard</strong><small>4–6 business days</small></span><b>Free</b></label><label className="delivery-choice"><input type="radio" name="delivery" checked={deliveryMethod === "express"} onChange={() => setDeliveryMethod("express")} /><span><strong>Express</strong><small>1–2 business days</small></span><b>{formatPrice(18, currency)}</b></label><p className="demo-note">Delivery prices and timeframes are illustrative for this prototype.</p></fieldset>
    <fieldset><legend><span>03</span> How would you like to pay?</legend><label className="payment-option"><input type="radio" name="payment" value="demo" defaultChecked /><span><strong>Demo checkout</strong><small>For this portfolio preview only. No card details requested.</small></span><span className="payment-glyph">✳</span></label><div className="payment-disclaimer">A real store would connect a PCI-compliant payment provider here. This demonstration does not accept or store payment information.</div></fieldset>
    <label className="terms-check"><input type="checkbox" required /> <span>I understand this is a demonstration order and no payment will be made.</span></label><button className="primary-link place-order" type="submit">Place demo order <span>→</span></button>
  </form><aside className="order-summary checkout-summary"><p className="eyebrow">YOUR THOUGHTFUL PICKS</p><h2>Order summary</h2>{items.map((item) => <div className="checkout-line" key={item.cartLineId || item.id}><img src={"/images/" + item.image} alt="" /><span>{item.name}<small>Qty {item.quantity}</small></span><strong>{formatPrice(item.price * item.quantity, currency)}</strong></div>)}<div className="checkout-delivery"><span>Delivery</span><span>{deliveryCost ? formatPrice(deliveryCost, currency) : "Free"}</span></div><div className="summary-total"><span>Total</span><strong>{formatPrice(total, currency)}</strong></div><p className="secure-note">⌑ &nbsp;No real payment is collected at checkout.</p><Link className="continue-shopping" to="/cart">← Back to your bag</Link></aside></div></main>;
}
