import { Link, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "./CartContext";
import { formatPrice } from "./products";
import ProductCard from "./ProductCard";
import laptops from "./products";
import ProductReviews from "./ProductReviews";

export default function LaptopDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add, markViewed, wishlist, toggleWishlist, compare, toggleCompare, currency } = useCart();
  const [added, setAdded] = useState(false);
  const [memory, setMemory] = useState("16 GB");
  const [storage, setStorage] = useState("512 GB");
  const [color, setColor] = useState("Graphite");
  const [compareNotice, setCompareNotice] = useState("");
  const [galleryView, setGalleryView] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const laptop = laptops.find((item) => item.id === Number(id));
  // Record once per product route, not every time the local-storage context changes.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { if (laptop) { markViewed(laptop); setMemory(laptop.specs[2].split(" ").slice(0, 2).join(" ")); setStorage(laptop.specs[3].replace(" SSD", "")); setColor("Graphite"); } }, [id]);
  if (!laptop) return <main className="not-found"><p className="eyebrow">404 — NOT IN THE COLLECTION</p><h1>That machine<br /><em>is elsewhere.</em></h1><Link className="primary-link" to="/">Back to the collection <span aria-hidden="true">→</span></Link></main>;
  const related = laptops.filter((item) => item.id !== laptop.id).sort((a, b) => (a.type === laptop.type ? -1 : 0) - (b.type === laptop.type ? -1 : 0) || Math.abs(a.price - laptop.price) - Math.abs(b.price - laptop.price)).slice(0, 4);
  const baseMemory = laptop.specs[2].split(" ").slice(0, 2).join(" ");
  const baseStorage = laptop.specs[3].replace(" SSD", "");
  const memoryOptions = [...new Set([baseMemory, "32 GB", "64 GB"])];
  const storageOptions = [...new Set([baseStorage, "512 GB", "1 TB", "2 TB"])];
  const storageValue = (option) => option === "2 TB" ? 2 : option === "1 TB" ? 1 : 0.5;
  const configuredPrice = laptop.price + Math.max(0, (parseInt(memory, 10) - parseInt(baseMemory, 10)) * 12.5) + Math.max(0, (storageValue(storage) - storageValue(baseStorage)) * 150);
  const addToBag = () => { add({ ...laptop, price: configuredPrice, productId: laptop.id, cartLineId: laptop.id + "-" + memory + "-" + storage + "-" + color, configuration: { memory, storage, color } }); setAdded(true); window.setTimeout(() => setAdded(false), 1600); };
  const saveForCompare = () => {
    const selected = compare.some((item) => item.id === laptop.id);
    if (!selected && compare.length >= 3) { setCompareNotice("Your comparison is full. Remove a model first."); window.setTimeout(() => setCompareNotice(""), 2200); return; }
    toggleCompare(laptop);
  };
  return <main id="top">
    <section className="detail-page">
      <button className="back-link" onClick={() => navigate(-1)}>← Back to collection</button>
      <div className="detail-layout">
        <div className="detail-gallery"><div className={"detail-image gallery-view gallery-view-" + galleryView}><span className="product-category">{laptop.type}</span><button className="gallery-zoom" onClick={() => setZoomOpen(true)} aria-label="Open larger product image">⌕</button><img src={"/images/" + laptop.image} alt={laptop.name + " product view"} /><span className="detail-image-caption">{["THE STUDIO VIEW", "A CLOSER LOOK", "DESIGN DETAIL · DEMO"][galleryView]}</span></div><div className="gallery-thumbnails" role="group" aria-label="Product image views">{["Studio view", "Detail crop", "Finish study · demo"].map((label, index) => <button key={label} className={galleryView === index ? "active" : ""} onClick={() => setGalleryView(index)} aria-pressed={galleryView === index} aria-label={label}><img src={"/images/" + laptop.image} alt="" className={"thumb-crop thumb-crop-" + index}/><span>{label}</span></button>)}</div>{zoomOpen && <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={laptop.name + " enlarged product image"} onClick={() => setZoomOpen(false)}><button aria-label="Close image" onClick={() => setZoomOpen(false)}>×</button><img src={"/images/" + laptop.image} alt={laptop.name + " enlarged"}/><p>Sample image · click anywhere to close</p></div>}</div>
        <div className="detail-copy"><p className="eyebrow">NORTHSTAR PICK&nbsp; / &nbsp;{laptop.type.toUpperCase()}</p><h1>{laptop.name}<br /><em>made for more.</em></h1><p className="detail-description">{laptop.description}</p><a className="detail-rating" href="#reviews">★ {laptop.rating} <span>Demo rating · Read notes ↓</span></a><p className="detail-price">{formatPrice(configuredPrice, currency)} <small>{currency}</small></p>
          <div className="config-options"><label>Memory<select value={memory} onChange={(event) => setMemory(event.target.value)}>{memoryOptions.map((option) => <option key={option}>{option}</option>)}</select></label><label>Storage<select value={storage} onChange={(event) => setStorage(event.target.value)}>{storageOptions.map((option) => <option key={option}>{option}</option>)}</select></label><fieldset><legend>Finish</legend><div className="finish-options">{["Graphite", "Silver", "Blue"].map((finish) => <button type="button" key={finish} className={color === finish ? "selected" : ""} onClick={() => setColor(finish)}>{finish}</button>)}</div></fieldset><p className="config-note">Configuration prices and finishes are illustrative for this demo.</p></div>
          <p className="detail-delivery">✳ &nbsp;Free standard delivery &nbsp;·&nbsp; 30-day easy returns</p><button className="primary-link detail-add" onClick={addToBag}>{added ? "Added to your bag ✓" : "Add to your bag"} <span>{added ? "✓" : "＋"}</span></button><button className="detail-save" onClick={() => toggleWishlist(laptop)}>{wishlist.some((item) => item.id === laptop.id) ? "♥ Saved to your list" : "♡ Save for later"}</button><button className="detail-save" onClick={saveForCompare}>{compare.some((item) => item.id === laptop.id) ? "✓ In your comparison" : "⇄ Add to comparison"}</button>{compareNotice && <p className="compare-notice-inline" role="status">{compareNotice}</p>}<p className="sample-note">Demo catalogue — prices and specifications are illustrative.</p>
          <div className="specs"><h2>A few good details</h2>{laptop.specs.map((spec, index) => <div className="spec-row" key={spec}><span>{["Display", "Processor", "Memory", "Storage"][index]}</span><strong>{index === 2 ? memory : index === 3 ? storage + " SSD" : spec}</strong></div>)}{[["Operating system", laptop.brand === "Apple" ? "macOS · sample spec" : "Windows 11 · sample spec"], ["Ports", "USB-C · USB-A · HDMI · audio · illustrative"], ["Battery", "All-day class · sample estimate"], ["Warranty", "Manufacturer coverage varies · verify details"]].map(([label, value]) => <div className="spec-row" key={label}><span>{label}</span><strong>{value}</strong></div>)}<p className="demo-note">Additional specifications are illustrative examples. Check the manufacturer for verified configuration-specific details.</p></div>
          <div className="detail-assurance"><span>↺</span><div><strong>Try it for 30 days.</strong><p>If it doesn't feel right, send it back. No awkward questions.</p></div></div>
        </div>
      </div>
    </section>
    {related.length > 0 && <section className="related-section"><div className="section-heading"><div><p className="eyebrow">GOOD COMPANY · RULE-BASED DEMO PICKS</p><h2>You might also like.</h2><p className="demo-note">Suggested by category and price similarity, not customer tracking.</p></div><Link className="text-link" to="/">See all laptops →</Link></div><div className="laptop-grid">{related.map((item, index) => <ProductCard key={item.id} laptop={item} index={index} />)}</div></section>}
    <ProductReviews productId={laptop.id} rating={laptop.rating}/>
  </main>;
}
