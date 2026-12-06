import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useCart } from "./CartContext";
import DealBeacon from "./DealBeacon";

export function SiteHeader() {
  const { count, wishlist, compare, currency, setCurrency, account, theme, setTheme } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return <>
    <div className="announcement"><span>Complimentary delivery on every order</span><span>Thoughtful tech. A little less noise.</span><Link to="/about">Our point of view&nbsp; ↗</Link></div>
    <header className="main-header">
      <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "×" : "☰"}</button>
      <Link className="brand" to="/" onClick={closeMenu}><span className="brand-mark">N</span> northstar<span className="brand-dot">.</span></Link>
      <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
        <NavLink to="/" end onClick={closeMenu}>Shop</NavLink><NavLink to="/deals" onClick={closeMenu}>Value picks</NavLink><NavLink to="/finder" onClick={closeMenu}>Find your fit</NavLink><NavLink to="/accessories" onClick={closeMenu}>Accessories</NavLink><NavLink to="/guides" onClick={closeMenu}>Guides</NavLink><NavLink to="/about" onClick={closeMenu}>Our story</NavLink><NavLink to="/support" onClick={closeMenu}>Help</NavLink>
      </nav>
      <div className="header-actions"><button className="theme-toggle" type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} aria-pressed={theme === "dark"} title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}><span aria-hidden="true">{theme === "dark" ? "☼" : "◐"}</span><span className="theme-toggle-label">{theme === "dark" ? "Light" : "Dark"}</span></button><select className="currency-select" aria-label="Display currency" value={currency} onChange={(event) => setCurrency(event.target.value)}><option value="USD">USD</option><option value="EUR">EUR</option><option value="GBP">GBP</option></select><Link className="header-utility" to="/compare" aria-label={"Compare laptops, " + compare.length + " selected"}>⇄<span>{compare.length}</span></Link><Link className="header-utility wishlist-utility" to="/wishlist" aria-label={"Wishlist, " + wishlist.length + " saved"}>♡<span>{wishlist.length}</span></Link><Link className="account-link" to="/account" aria-label={account ? "Your account and order history" : "Sign in or create account"}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.4"/><path d="M5.5 20c.2-3.4 2.7-5.5 6.5-5.5s6.3 2.1 6.5 5.5"/></svg><span>{account ? "Account" : "Sign in"}</span></Link><Link className="cart-link" to="/cart" aria-label={"Shopping bag, " + count + " items"}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1.2 12H3.8L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg><span>Bag</span><span className="cart-count">{count}</span></Link></div>
    </header>
  </>;
}

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);
  return <footer className="full-footer">
    <div className="footer-newsletter"><div><p className="eyebrow">THE OCCASIONAL GOOD EMAIL</p><h2>A little more thoughtful.<br /><em>A little less inbox.</em></h2></div><form onSubmit={(event) => { event.preventDefault(); if (email.trim()) setJoined(true); }}><label htmlFor="newsletter-email">{joined ? "You're on the list. Thank you!" : "Notes on finding and caring for good technology."}</label><div className="newsletter-input"><input id="newsletter-email" type="email" placeholder="Your email address" value={email} onChange={(event) => setEmail(event.target.value)} required /><button type="submit" aria-label="Subscribe">→</button></div><small>No noise. Unsubscribe whenever.</small></form></div>
    <div className="footer-main"><Link className="brand" to="/"><span className="brand-mark">N</span> northstar<span className="brand-dot">.</span></Link><p>Good technology should make<br />room for a better life.</p><div><b>EXPLORE</b><Link to="/">Shop laptops</Link><Link to="/deals">Value picks</Link><Link to="/finder">Laptop finder</Link><Link to="/compare">Compare</Link><Link to="/reviews">Customer reviews · demo</Link><Link to="/wishlist">Saved picks</Link><Link to="/accessories">Accessories</Link><Link to="/guides">Buying guides</Link><Link to="/savings">Ways to save</Link><Link to="/about">Our story</Link></div><div><b>HELP & POLICIES</b><Link to="/account">Sign in / Account</Link><Link to="/account/orders">Order history</Link><Link to="/support">Help center</Link><Link to="/shipping">Shipping</Link><Link to="/returns">Returns</Link><Link to="/order-status">Order status</Link><a href="mailto:hello@northstar.example">Contact us</a><span>Demo checkout only</span></div></div>
    <div className="footer-bottom"><span>© 2025 NORTHSTAR STUDIO</span><span>Independent by design&nbsp; · &nbsp;Made for the curious</span><a href="#top">Back to top ↑</a></div>
  </footer>;
}

export default function SiteShell() {
  const location = useLocation();
  useEffect(() => {
    const updateProgress = () => { const max = document.documentElement.scrollHeight - window.innerHeight; const value = max > 0 ? window.scrollY / max : 0; document.documentElement.style.setProperty("--scroll-progress", value); document.documentElement.style.setProperty("--hero-parallax", -Math.min(window.scrollY * 0.12, 55) + "px"); };
    updateProgress(); window.addEventListener("scroll", updateProgress, { passive: true });
    const nodes = document.querySelectorAll("[data-reveal]");
    let observer;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) nodes.forEach((node) => node.classList.add("is-visible"));
    else { observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } }), { threshold: 0.12, rootMargin: "0px 0px -35px 0px" }); nodes.forEach((node) => observer.observe(node)); }
    return () => { window.removeEventListener("scroll", updateProgress); if (observer) observer.disconnect(); };
  }, [location.pathname]);
  return <><div className="scroll-progress" aria-hidden="true"/><SiteHeader /><Outlet /><DealBeacon/><SiteFooter /></>;
}
