import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import laptops from "./products";
import { useCart } from "./CartContext";
import FeaturedCarousel from "./FeaturedCarousel";
import FilterPanel from "./FilterPanel";

const categories = ["All laptops", "Ultrabook", "Creator", "Business", "Everyday"];
const brands = ["Any brand", ...new Set(laptops.map((item) => item.brand))];

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All laptops");
  const [sortBy, setSortBy] = useState("featured");
  const [brand, setBrand] = useState("Any brand");
  const [maxPrice, setMaxPrice] = useState("any");
  const [memory, setMemory] = useState("any");
  const [screenSize, setScreenSize] = useState("any");
  const [maxWeight, setMaxWeight] = useState("any");
  const { viewed } = useCart();
  const filtered = useMemo(() => {
    const matching = laptops.filter((laptop) => {
      const categoryMatch = category === "All laptops" || laptop.type === category;
      const brandMatch = brand === "Any brand" || laptop.brand === brand;
      const priceMatch = maxPrice === "any" || laptop.price <= Number(maxPrice);
      const memoryMatch = memory === "any" || parseInt(laptop.specs[2], 10) >= Number(memory);
      const inches = parseFloat(laptop.specs[0]);
      const screenMatch = screenSize === "any" || (screenSize === "13" && inches < 14) || (screenSize === "14" && inches >= 14 && inches < 15) || (screenSize === "15" && inches >= 15);
      const weightKg = ({ 1: 1.25, 2: 1.55, 3: 1.12, 4: 1.45, 5: 1.51, 6: 1.86, 7: 1.4, 8: 1.38, 9: 1.2, 10: 1.34, 11: 1.25, 12: 1.84 })[laptop.id];
      const weightMatch = maxWeight === "any" || weightKg <= Number(maxWeight);
      const searchMatch = (laptop.name + " " + laptop.brand + " " + laptop.type + " " + laptop.description).toLowerCase().includes(query.trim().toLowerCase());
      return categoryMatch && brandMatch && priceMatch && memoryMatch && screenMatch && weightMatch && searchMatch;
    });
    if (sortBy === "price-low") return [...matching].sort((a, b) => a.price - b.price);
    if (sortBy === "price-high") return [...matching].sort((a, b) => b.price - a.price);
    if (sortBy === "rating") return [...matching].sort((a, b) => b.rating - a.rating);
    return matching;
  }, [category, query, sortBy, brand, maxPrice, memory, screenSize, maxWeight]);

  return <main id="top">
    <div className="shipping-strip"><span>✳</span> Thoughtful picks, delivered free <span className="strip-separator">·</span> 30-day easy returns</div>
    <section className="hero" data-reveal>
      <div className="hero-copy"><p className="eyebrow"><span className="status-dot" /> THE NORTHSTAR EDIT — VOL. 01</p><h1>Find your next<br /><em>great machine.</em></h1><p className="hero-description">A considered collection of computers for the way you work, create and move through the world.</p><div className="hero-actions"><a className="primary-link" href="#collection">Explore the collection <span aria-hidden="true">↓</span></a><Link className="text-link" to="/deals">See our value picks ↗</Link></div><div className="hero-footnote"><span>12 CONSIDERED PICKS</span><span>Independent laptop guide</span></div></div>
      <div className="hero-art" role="img" aria-label="A laptop in a warm, considered studio setting"><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="hero-note"><span>THE EDIT</span><strong>Technology,<br />without the noise.</strong></div><div className="art-index">VOL. 01&nbsp; / &nbsp;2025</div><span className="hero-sticker">GOOD TOOLS<br />BETTER DAYS</span></div>
    </section>
    <section className="value-bar" aria-label="Our service promise" data-reveal><div><span>✳</span><p><strong>Considered, not endless</strong><small>Only the machines worth knowing.</small></p></div><div><span>↗</span><p><strong>Free, careful delivery</strong><small>On every order, wherever you are.</small></p></div><div><span>↺</span><p><strong>30 days to decide</strong><small>Take your time getting acquainted.</small></p></div></section>
    <FeaturedCarousel />
    <section className="catalog-section" id="collection" data-reveal>
      <div className="section-heading"><div><p className="eyebrow">THE COLLECTION</p><h2>Good tools. Better days.</h2></div><p className="results-count">{filtered.length.toString().padStart(2, "0")} MACHINES</p><Link className="text-link" to="/account">Your account & order history →</Link></div>
      <div className="catalog-toolbar"><label className="search-box"><span aria-hidden="true">⌕</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try a brand, a type, a feeling…" aria-label="Search laptops" /></label><label className="filter-label" htmlFor="category-filter">SHOW ME</label><select id="category-filter" value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select><label className="filter-label sort-label" htmlFor="sort-filter">SORT</label><select id="sort-filter" value={sortBy} onChange={(event) => setSortBy(event.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option></select></div>
      <FilterPanel filters={{ brand, maxPrice, memory, screenSize, maxWeight }} setters={{ setBrand, setMaxPrice, setMemory, setScreenSize, setMaxWeight }} brands={brands} resultCount={filtered.length} clear={() => { setBrand("Any brand"); setMaxPrice("any"); setMemory("any"); setScreenSize("any"); setMaxWeight("any"); setCategory("All laptops"); setQuery(""); setSortBy("featured"); }} />
      <div className="category-pills" aria-label="Laptop categories">{categories.map((item) => <button className={category === item ? "active" : ""} key={item} onClick={() => setCategory(item)}>{item}</button>)}</div>
      {filtered.length ? <div className="laptop-grid">{filtered.map((laptop, index) => <ProductCard key={laptop.id} laptop={laptop} index={index} />)}</div> : <div className="empty-state"><span>⌕</span><h3>No machines found</h3><p>Try another search or choose a different category.</p><button onClick={() => { setQuery(""); setCategory("All laptops"); }}>Clear filters</button></div>}
    </section>
    {viewed.length > 0 && <section className="recently-viewed"><div className="section-heading"><div><p className="eyebrow">PICKING UP WHERE YOU LEFT OFF</p><h2>Recently viewed.</h2></div></div><div className="laptop-grid">{viewed.slice(0, 4).map((item, index) => <ProductCard key={item.id} laptop={item} index={index} />)}</div></section>}
    <section className="editorial-band" data-reveal><div className="editorial-art"><span>THE NORTHSTAR<br />PROMISE</span><strong>Less scrolling.<br /><em>More finding.</em></strong></div><div className="editorial-copy"><p className="eyebrow">A SMALLER, BETTER WAY TO SHOP</p><h2>Buying a computer<br />should feel <em>clear.</em></h2><p>There are a thousand spec sheets out there. We think you deserve a little context, a little care, and a shortlist that makes sense.</p><Link className="text-link" to="/about">Meet Northstar <span>→</span></Link></div></section>
    <section className="home-faq" data-reveal><p className="eyebrow">A FEW GOOD QUESTIONS</p><h2>Good to know.</h2><details><summary>How do I choose the right laptop?</summary><p>Start with how you’ll use it, then narrow by portability, memory and budget. Our <Link to="/finder">laptop finder</Link> can suggest a direction.</p></details><details><summary>Are these product listings real?</summary><p>This portfolio storefront uses illustrative product details and pricing. It is a demonstration, not a live shop.</p></details><details><summary>Can I compare computers?</summary><p>Yes—use the compare control on product cards, then open <Link to="/compare">your comparison</Link> to review up to three models.</p></details></section>
    <section className="quote-section" data-reveal><span className="quote-mark">“</span><blockquote>At last, a computer shop that feels like a friend who actually listened.</blockquote><p>— A note from the Northstar community</p></section>
  </main>;
}
