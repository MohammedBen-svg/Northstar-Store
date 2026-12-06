import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "./CartContext";
import { formatPrice } from "./products";

const attributes = [
  ["Brand", (item) => item.brand],
  ["Best for", (item) => item.type],
  ["Price", (item, currency) => formatPrice(item.price, currency)],
  ["Display", (item) => item.specs[0]],
  ["Processor", (item) => item.specs[1]],
  ["Memory", (item) => item.specs[2]],
  ["Storage", (item) => item.specs[3]],
  ["Weight (approx.)", (item) => ({ 1: "1.25 kg", 2: "1.55 kg", 3: "1.12 kg", 4: "1.45 kg", 5: "1.51 kg", 6: "1.86 kg", 7: "1.40 kg", 8: "1.38 kg", 9: "1.20 kg", 10: "1.34 kg", 11: "1.25 kg", 12: "1.84 kg" })[item.id]],
  ["Community rating", (item) => "★ " + item.rating + " / 5"],
];

export default function ComparePage() {
  const { compare, toggleCompare, clearCompare, currency } = useCart();
  const [differencesOnly, setDifferencesOnly] = useState(false);
  const different = (getValue) => new Set(compare.map((item) => String(getValue(item, currency)))).size > 1;
  const visibleAttributes = attributes.filter(([, getValue]) => !differencesOnly || different(getValue));
  return <main id="top" className="utility-page compare-page"><p className="eyebrow">SIDE BY SIDE, NICE AND EASY</p><h1>Make a little<br /><em>more sense of it.</em></h1><p className="utility-intro">Choose up to three machines from the collection and compare the details that make a difference.</p>
    {!compare.length ? <div className="cart-empty"><span>⇄</span><h2>Your comparison is ready when you are.</h2><p>Choose up to three laptops to see how they compare.</p><Link className="primary-link" to="/">Explore laptops <span>→</span></Link></div> : <><div className="compare-toolbar"><label><input type="checkbox" checked={differencesOnly} onChange={(event) => setDifferencesOnly(event.target.checked)}/> Show differences only</label><button onClick={clearCompare}>Clear comparison</button><span>{compare.length} of 3 products</span></div><div className="compare-table-wrap"><table className="compare-table"><thead><tr><th>THE DETAILS</th>{compare.map((item) => <th key={item.id}><Link to={"/laptop/" + item.id}><img src={"/images/" + item.image} alt="" /><strong>{item.name}</strong></Link><span>{formatPrice(item.price, currency)}</span><button onClick={() => toggleCompare(item)}>Remove</button></th>)}{compare.length < 3 && <th className="compare-add"><Link to="/">＋<span>Add another</span></Link></th>}</tr></thead><tbody>{visibleAttributes.map(([label, getValue]) => <tr key={label} className={different(getValue) ? "compare-different" : ""}><th>{label}</th>{compare.map((item) => <td key={item.id}>{getValue(item, currency)}</td>)}{compare.length < 3 && <td />}</tr>)}</tbody><tfoot><tr><th /><>{compare.map((item) => <td key={item.id}><Link className="primary-link" to={"/laptop/" + item.id}>Take a closer look →</Link></td>)}</>{compare.length < 3 && <td />}</tr></tfoot></table></div></>}
    <p className="demo-note">Specifications and ratings are illustrative demo content. Compare verified manufacturer details before making a purchase.</p>
  </main>;
}
