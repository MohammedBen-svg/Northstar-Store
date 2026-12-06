import { useState } from "react";
import { Link } from "react-router-dom";
import laptops, { formatPrice } from "./products";
import { useCart } from "./CartContext";

const picks = [laptops[1], laptops[4], laptops[11]];
export default function FeaturedCarousel() {
  const [active, setActive] = useState(0);
  const { currency } = useCart();
  const move = (step) => setActive((current) => (current + step + picks.length) % picks.length);
  const laptop = picks[active];
  return <section className="featured-carousel" aria-roledescription="carousel" aria-label="Northstar featured laptops" data-reveal><div className="feature-slide" key={laptop.id}><div className="feature-slide-copy"><p className="eyebrow">THE NORTHSTAR SPOTLIGHT · 0{active + 1}</p><h2>{laptop.name}<br/><em>for your next big thing.</em></h2><p>{laptop.description}</p><div className="feature-slide-bottom"><strong>{formatPrice(laptop.price, currency)}</strong><Link to={"/laptop/" + laptop.id} className="text-link">Meet your match <span>→</span></Link></div></div><Link className="feature-slide-image" to={"/laptop/" + laptop.id} aria-label={"Explore " + laptop.name}><span className="slide-orbit"/><img src={"/images/" + laptop.image} alt={laptop.name}/><span className="slide-counter">0{active + 1} / 0{picks.length}</span></Link></div><div className="carousel-controls"><div className="carousel-dots" aria-label="Choose a featured product">{picks.map((item, index) => <button key={item.id} className={index === active ? "active" : ""} onClick={() => setActive(index)} aria-label={"Show " + item.name} aria-current={index === active ? "true" : undefined}/>)}</div><div><button onClick={() => move(-1)} aria-label="Previous featured laptop">←</button><button onClick={() => move(1)} aria-label="Next featured laptop">→</button></div></div></section>;
}
