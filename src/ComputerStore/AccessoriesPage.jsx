import { useState } from "react";
import { useCart } from "./CartContext";
import { formatPrice } from "./products";

const accessories = [
  { id: 101, name: "Everyday Sleeve", category: "Carry", price: 49, icon: "▱", description: "A soft, protective home for your 13–14 inch companion." },
  { id: 102, name: "Quiet Keys Keyboard", category: "Desk", price: 89, icon: "⌨", description: "A satisfying, low-profile keyboard for focused work." },
  { id: 103, name: "Arc Wireless Mouse", category: "Desk", price: 59, icon: "◖", description: "A comfortable little pointer with a precise scroll wheel." },
  { id: 104, name: "Calm Desk Stand", category: "Desk", price: 79, icon: "⌑", description: "A sturdy aluminum lift for a more comfortable setup." },
  { id: 105, name: "Pocket USB-C Hub", category: "Travel", price: 45, icon: "⊞", description: "The ports you need, in a small travel-ready shape." },
  { id: 106, name: "Fold-Flat Headphones", category: "Travel", price: 129, icon: "◉", description: "Comfortable over-ear listening for work and the journey home." },
];

export default function AccessoriesPage() {
  const { add, currency } = useCart();
  const [added, setAdded] = useState(null);
  return <main id="top" className="accessories-page"><section className="accessory-hero"><p className="eyebrow">THE THOUGHTFUL EXTRAS</p><h1>Good company<br />for your <em>computer.</em></h1><p>A few useful things for a calmer desk, a lighter bag and a nicer everyday setup.</p></section><section className="accessory-grid">{accessories.map((item, index) => <article className="accessory-card" key={item.id} style={{ "--card-index": index }}><div className={"accessory-visual accessory-tone-" + (index % 4)}><span>{item.category.toUpperCase()}</span><strong aria-hidden="true">{item.icon}</strong><i>{String(index + 1).padStart(2, "0")}</i></div><p className="product-brand">{item.category}</p><h2>{item.name}</h2><p className="accessory-description">{item.description}</p><div className="accessory-buy"><strong>{formatPrice(item.price, currency)}</strong><button className="quick-add" onClick={() => { add({ ...item, brand: "Northstar", type: "Accessory", image: "laptop1.jpg" }); setAdded(item.id); window.setTimeout(() => setAdded(null), 1500); }}>{added === item.id ? "Added ✓" : "Add to bag +"}</button></div></article>)}</section><p className="demo-note accessory-note">Accessory concepts and prices are illustrative demo content.</p></main>;
}
