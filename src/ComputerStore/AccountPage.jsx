import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "./CartContext";
import { formatPrice } from "./products";

export default function AccountPage() {
  const { account, orders, login, register, logout } = useCart();
  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");
  const history = account ? orders.filter((order) => order.email.toLowerCase() === account.email.toLowerCase()) : [];
  const submit = (event) => {
    event.preventDefault(); setError("");
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email")).trim().toLowerCase();
    const password = String(data.get("password"));
    if (mode === "register") {
      const name = String(data.get("name")).trim();
      if (password.length < 6) { setError("Please use at least six characters for your password."); return; }
      register({ name, email, password });
    } else if (!login(email, password)) { setError("We couldn't find that email and password on this device."); return; }
  };
  if (account) return <main id="top" className="account-page"><p className="eyebrow">YOUR NORTHSTAR</p><div className="account-heading"><div><h1>Hello, <em>{account.name.split(" ")[0]}.</em></h1><p>{account.email}</p></div><button className="detail-save" onClick={() => { logout(); setMode("login"); }}>Sign out</button></div><section className="account-history"><div className="section-heading"><div><p className="eyebrow">ORDER HISTORY</p><h2>Your past orders.</h2></div><Link className="text-link" to="/order-status">Track a demo order →</Link></div>{history.length ? history.map((order) => <article className="history-order" key={order.number}><div><strong>{order.number}</strong><span>{new Date(order.createdAt).toLocaleDateString()}</span></div><div>{order.items.map((item) => <span key={item.cartLineId || item.id}>{item.name} × {item.quantity}</span>)}</div><strong>{formatPrice(order.total)}</strong><small className="order-status-pill">{order.status} · demo</small></article>) : <div className="cart-empty"><h2>No orders yet.</h2><p>Demo orders made on this browser using this email will show here.</p><Link className="primary-link" to="/">Explore the collection <span>→</span></Link></div>}</section></main>;
  return <main id="top" className="account-page account-auth"><p className="eyebrow">A PLACE TO PICK UP WHERE YOU LEFT OFF</p><h1>Your Northstar,<br /><em>all in one place.</em></h1><p className="utility-intro">Create a local demo account to view your order history on this browser.</p><div className="account-tabs"><button className={mode === "login" ? "active" : ""} onClick={() => { setMode("login"); setError(""); }}>Sign in</button><button className={mode === "register" ? "active" : ""} onClick={() => { setMode("register"); setError(""); }}>Create account</button></div><form className="account-form" onSubmit={submit}>{mode === "register" && <label>Your name<input name="name" autoComplete="name" required /></label>}<label>Email address<input name="email" type="email" autoComplete="email" required /></label><label>Password<input name="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} minLength="6" required /></label>{error && <p role="alert" className="account-error">{error}</p>}<button className="primary-link">{mode === "login" ? "Sign in" : "Create demo account"}<span>→</span></button><p className="demo-note">Demo only: account data and passwords are stored in this browser, not securely on a server. Do not use a real password.</p></form></main>;
}
