import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "./CartContext";
import laptops, { formatPrice } from "./products";

const picks = [laptops[10], laptops[3], laptops[0]];

export default function DealBeacon() {
  const { currency } = useCart();
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState(false);
  useEffect(() => {
    let dismissed = false;
    try { dismissed = sessionStorage.getItem("northstar-value-notice-dismissed") === "yes"; } catch { dismissed = true; }
    if (dismissed) return undefined;
    const showTimer = window.setTimeout(() => setNotice(true), 4200);
    const hideTimer = window.setTimeout(() => setNotice(false), 14000);
    return () => { window.clearTimeout(showTimer); window.clearTimeout(hideTimer); };
  }, []);
  useEffect(() => {
    const onKeyDown = (event) => { if (event.key === "Escape") { setOpen(false); setNotice(false); } };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
  const dismissNotice = () => { setNotice(false); try { sessionStorage.setItem("northstar-value-notice-dismissed", "yes"); } catch { /* Session storage is optional. */ } };
  return <aside className="deal-beacon" aria-label="Northstar value picks">
    {notice && !open && <div className="deal-toast" role="status"><span className="deal-toast-icon" aria-hidden="true">✳</span><div><strong>A little something worth a look</strong><p>Explore this week’s demo value picks.</p><Link to="/deals" onClick={dismissNotice}>See the picks <span aria-hidden="true">→</span></Link></div><button className="deal-toast-close" onClick={dismissNotice} aria-label="Dismiss value picks notification">×</button></div>}
    {open && <section className="deal-popover" id="value-picks-popover" aria-labelledby="deal-popover-title"><div className="deal-popover-heading"><div><p className="eyebrow">NORTHSTAR FINDS · DEMO</p><h2 id="deal-popover-title">Good picks, good value.</h2></div><button onClick={() => setOpen(false)} aria-label="Close value picks">×</button></div><p className="deal-popover-note">Curated examples, not live discounts or coupon offers.</p><div className="deal-popover-products">{picks.map((item) => <Link key={item.id} to={'/laptop/' + item.id} onClick={() => setOpen(false)}><img src={'/images/' + item.image} alt=""/><span><strong>{item.name}</strong><small>{item.type} · {formatPrice(item.price, currency)}</small></span><span aria-hidden="true">↗</span></Link>)}</div><Link className="deal-popover-all" to="/deals" onClick={() => setOpen(false)}>Explore all value picks <span aria-hidden="true">→</span></Link></section>}
    <button className={"deal-beacon-button" + (notice && !open ? " has-notice" : "")} aria-controls="value-picks-popover" aria-expanded={open} onClick={() => { dismissNotice(); setOpen((current) => !current); }}><span className="deal-beacon-spark" aria-hidden="true">✳</span><span>Value picks</span><span className="deal-beacon-demo">DEMO</span></button>
  </aside>;
}
