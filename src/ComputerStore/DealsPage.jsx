import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import laptops from "./products";

const dealIds = [4, 11, 1, 9, 7, 10];
export default function DealsPage() {
  const deals = dealIds.map((id) => laptops.find((item) => item.id === id)).filter(Boolean);
  return <main id="top" className="deals-page"><section className="deals-hero" data-reveal><p className="eyebrow">THE NORTHSTAR EDIT · DEMO PRICES</p><h1>A good find<br/><em>feels even better.</em></h1><p>Curated value picks for thoughtful upgrades. Sample savings only—no live promotions or reference prices.</p><Link className="primary-link" to="/#collection">Explore all laptops <span>→</span></Link><div className="deals-orbit" aria-hidden="true"/></section><section className="deals-grid-section"><div className="section-heading"><div><p className="eyebrow">GOOD VALUE, CLEARLY</p><h2>Worth a closer look.</h2></div><span className="demo-label">ILLUSTRATIVE OFFERS</span></div><div className="laptop-grid">{deals.map((laptop, index) => <article className="deal-card" key={laptop.id}><span className="deal-ribbon">DEMO VALUE PICK</span><ProductCard laptop={laptop} index={index}/><p className="deal-extra">A sample value selection—not a real markdown or time-limited deal.</p></article>)}</div></section><section className="deals-value-note"><span>✳</span><div><strong>Honest value, no countdown pressure.</strong><p>This page demonstrates a deals experience. It doesn’t claim real discounts or live product availability.</p></div></section></main>;
}
