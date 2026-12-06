import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "./CartContext";
import { formatPrice } from "./products";

export default function ProductCard({ laptop, index }) {
  const { add, wishlist, compare, toggleWishlist, toggleCompare, currency } = useCart();
  const [added, setAdded] = useState(false);
  const isSaved = wishlist.some((item) => item.id === laptop.id);
  const isCompared = compare.some((item) => item.id === laptop.id);
  const [compareNotice, setCompareNotice] = useState("");
  const addToBag = () => { add(laptop); setAdded(true); window.setTimeout(() => setAdded(false), 1500); };
  return <article className="laptop-card" style={{ "--card-index": index % 8 }}>
    <div className="product-actions"><button className={isSaved ? "icon-action active" : "icon-action"} onClick={() => toggleWishlist(laptop)} aria-label={isSaved ? "Remove " + laptop.name + " from saved items" : "Save " + laptop.name}>{isSaved ? "♥" : "♡"}</button><button className={isCompared ? "icon-action active" : "icon-action"} onClick={() => { if (!isCompared && compare.length >= 3) { setCompareNotice("Compare up to 3 laptops"); window.setTimeout(() => setCompareNotice(""), 1800); return; } toggleCompare(laptop); }} aria-label={isCompared ? "Remove " + laptop.name + " from comparison" : "Add " + laptop.name + " to comparison"}>{isCompared ? "✓" : "⇄"}</button>{compareNotice && <span className="compare-notice" role="status">{compareNotice}</span>}</div>
    <Link className={"product-image image-tone-" + (index % 4)} to={"/laptop/" + laptop.id} aria-label={"View " + laptop.name}><span className="product-category">{laptop.type}</span><img src={"/images/" + laptop.image} alt={laptop.name} loading="lazy" /><span className="image-arrow" aria-hidden="true">↗</span><span className="product-badge">{laptop.badge}</span></Link>
    <div className="product-meta"><div><p className="product-brand">{laptop.brand}</p><h3>{laptop.name}</h3><p>{laptop.description}</p></div><span className="rating">★ {laptop.rating}</span></div>
    <div className="product-bottom"><span className="price">{formatPrice(laptop.price, currency)}</span><button className={"quick-add " + (added ? "is-added" : "")} onClick={addToBag}>{added ? "Added ✓" : "Add to bag +"}</button><Link className="discover-link" to={"/laptop/" + laptop.id} aria-label={"Details for " + laptop.name}>Details ↗</Link></div>
  </article>;
}
