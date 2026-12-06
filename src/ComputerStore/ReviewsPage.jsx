import { Link } from "react-router-dom";
import laptops, { formatPrice } from "./products";
import { useCart } from "./CartContext";

export default function ReviewsPage() {
  const { currency } = useCart();
  return <main id="top" className="utility-page reviews-hub"><p className="eyebrow">THOUGHTFUL NOTES · ALL SAMPLE DATA</p><h1>A little perspective<br/><em>before you choose.</em></h1><p className="utility-intro">Explore the illustrative product ratings and sample review sections. Nothing here is a verified customer review.</p><section className="review-hub-list">{laptops.slice().sort((a,b)=>b.rating-a.rating).map((laptop,index)=><article className="review-hub-row" key={laptop.id}><span className="review-hub-rank">0{index+1}</span><img src={'/images/'+laptop.image} alt=""/><div className="review-hub-product"><span>{laptop.brand} · {laptop.type}</span><h2>{laptop.name}</h2><p>{laptop.description}</p></div><div className="review-hub-score"><strong>★ {laptop.rating.toFixed(1)}</strong><small>Illustrative score</small></div><strong className="review-hub-price">{formatPrice(laptop.price,currency)}</strong><Link className="text-link" to={'/laptop/'+laptop.id+'#reviews'}>Read sample notes →</Link></article>)}</section><p className="demo-note">All ratings and written examples are fictional demo content. A real reviews page should identify verified purchases and moderate user submissions.</p></main>;
}
