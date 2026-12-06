import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import laptops, { formatPrice } from "./products";
import { useCart } from "./CartContext";

const ageFactors = { "1": 0.45, "2": 0.32, "3": 0.2, "4": 0.1 };
const conditionFactors = { excellent: 1, good: 0.75, fair: 0.4 };
const waysToSave = [
  { icon: "✳", label: "01 / LEARN", title: "Student life, lighter", body: "Start with a laptop that fits your classes, commute and budget. Check eligibility and pricing with a real retailer.", action: "Read the student guide", to: "/guides/student-laptop" },
  { icon: "↗", label: "02 / EXPLORE", title: "Consider last season", body: "A previous-generation computer may cover everything you need. Compare our curated sample value picks.", action: "Browse value picks", to: "/deals" },
  { icon: "＋", label: "03 / PLAN", title: "Buy only what helps", body: "Choose useful accessories intentionally. A well-matched setup beats a drawer full of extras.", action: "See the essentials", to: "/accessories" },
];

export default function SavingsPage() {
  const { currency } = useCart();
  const [modelId, setModelId] = useState("");
  const [age, setAge] = useState("2");
  const [condition, setCondition] = useState("good");
  const [estimate, setEstimate] = useState(null);
  const [budget, setBudget] = useState(1200);
  const [term, setTerm] = useState(12);
  const model = laptops.find((item) => item.id === Number(modelId));
  const selectedBudget = model ? Math.min(Math.max(model.price, 300), 3000) : Number(budget);
  const monthly = useMemo(() => selectedBudget / term, [selectedBudget, term]);

  const estimateTradeIn = (event) => {
    event.preventDefault();
    if (!model) return;
    const value = Math.round(model.price * ageFactors[age] * conditionFactors[condition] / 10) * 10;
    setEstimate({ value, low: Math.round(value * 0.85 / 10) * 10, high: Math.round(value * 1.15 / 10) * 10, model });
  };
  const setModel = (value) => { setModelId(value); setEstimate(null); };

  return <main id="top" className="savings-page savings-experience">
    <section className="savings-hero" data-reveal><div className="savings-hero-copy"><p className="eyebrow">THE NORTHSTAR SAVINGS STUDIO</p><h1>Make room<br/>for <em>what’s next.</em></h1><p>Small, thoughtful ways to make a good computer fit your real-life budget.</p><div className="savings-hero-actions"><a className="primary-link" href="#trade-in">Try the trade-in estimator <span>↓</span></a><Link className="text-link" to="/deals">Explore value picks <span>→</span></Link></div><span className="savings-demo-stamp">ALL FIGURES<br/>ARE EXAMPLES</span></div><div className="savings-hero-art" aria-label="Illustration of a laptop and a savings coin" role="img"><span className="savings-art-orbit savings-orbit-one"/><span className="savings-art-orbit savings-orbit-two"/><div className="savings-laptop-art"><span>GOOD TECH<br/><em>GOOD TIMING</em></span><i/></div><div className="savings-coin">N<span>✳</span></div><small>PLAN WITH A LITTLE CLARITY</small></div></section>

    <nav className="savings-stepper" aria-label="Savings page sections"><a href="#trade-in"><span>01</span> Estimate a trade-in</a><i/><a href="#ways-to-save"><span>02</span> Find your route</a><i/><a href="#monthly-planner"><span>03</span> Plan monthly</a></nav>

    <section className="savings-section trade-in-section" id="trade-in"><div className="savings-section-intro"><p className="eyebrow">01 / A FRESH START</p><h2>What could your old laptop be worth?</h2><p>Choose a sample model, age and condition. We’ll show a rough, illustrative range—not a real quote.</p><div className="estimate-trust-note"><span>✳</span><p><strong>Transparent by design</strong><br/>A real trade-in value depends on inspection, region and a participating partner.</p></div></div>
      <div className="savings-estimator-card"><div className="savings-card-header"><span className="estimator-icon">↗</span><div><p className="eyebrow">SAMPLE TRADE-IN TOOL</p><h3>Build your estimate</h3></div><span className="demo-pill">DEMO</span></div><form className="savings-estimator-form" onSubmit={estimateTradeIn}><label className="savings-field savings-field-wide"><span>Your current laptop</span><select value={modelId} onChange={(event) => setModel(event.target.value)} required><option value="">Choose a sample model</option>{laptops.map((item) => <option value={item.id} key={item.id}>{item.name} · sample price {formatPrice(item.price, currency)}</option>)}</select></label><div className="savings-form-row"><label className="savings-field"><span>How long have you had it?</span><select value={age} onChange={(event) => { setAge(event.target.value); setEstimate(null); }}><option value="1">About 1 year</option><option value="2">About 2 years</option><option value="3">About 3 years</option><option value="4">4+ years</option></select></label><label className="savings-field"><span>How would you describe it?</span><select value={condition} onChange={(event) => { setCondition(event.target.value); setEstimate(null); }}><option value="excellent">Excellent</option><option value="good">Good</option><option value="fair">Fair / well-loved</option></select></label></div><button className="primary-link savings-estimate-button" type="submit">See my sample range <span>→</span></button></form>
        {estimate ? <div className="trade-in-result" role="status"><div className="trade-result-heading"><div><span>YOUR ILLUSTRATIVE RANGE</span><strong>{formatPrice(estimate.low, currency)} – {formatPrice(estimate.high, currency)}</strong></div><span className="result-spark">✳</span></div><div className="trade-result-meter"><i/></div><p>Using the sample estimate of <strong>{formatPrice(estimate.value, currency)}</strong>, a {estimate.model.name} would bring an example total of <strong>{formatPrice(Math.max(0, estimate.model.price - estimate.value), currency)}</strong> before any other costs.</p><Link to={'/laptop/' + estimate.model.id} className="text-link">See {estimate.model.name} <span>↗</span></Link><small>Fictional estimate only. No trade-in is accepted by this demo.</small></div> : <div className="trade-in-empty"><span>✳</span><p>Your estimate will appear here, with a clear range and an example next-step price.</p></div>}
      </div>
    </section>

    <section className="savings-section ways-section" id="ways-to-save"><div className="savings-section-heading"><div><p className="eyebrow">02 / THREE GOOD ROUTES</p><h2>Saving isn’t one-size-fits-all.</h2></div><p>Choose the approach that feels right for you.</p></div><div className="savings-ways-grid">{waysToSave.map((way) => <article className="savings-way-card" key={way.label}><span className="savings-way-icon">{way.icon}</span><p className="eyebrow">{way.label}</p><h3>{way.title}</h3><p>{way.body}</p><Link to={way.to} className="savings-way-link">{way.action}<span aria-hidden="true">→</span></Link></article>)}</div></section>

    <section className="savings-planner" id="monthly-planner"><div className="planner-copy"><p className="eyebrow">03 / A CLEARER MONTHLY VIEW</p><h2>Plan the pace<br/>that feels <em>comfortable.</em></h2><p>Adjust a sample total and timeframe to see the simple arithmetic. No interest, fees, financing or credit offer is included.</p><div className="planner-term-options" role="group" aria-label="Choose an example payment term">{[6, 12, 24].map((months) => <button type="button" key={months} className={term === months ? "active" : ""} onClick={() => setTerm(months)} aria-pressed={term === months}>{months} months</button>)}</div></div><div className="planner-calculator"><div className="planner-amount"><label htmlFor="budget-range">Example purchase total</label><strong>{formatPrice(selectedBudget, currency)}</strong></div><input id="budget-range" type="range" min="300" max="3000" step="50" value={selectedBudget} onChange={(event) => { setBudget(Number(event.target.value)); setModelId(""); }} aria-label="Example purchase total"/><div className="planner-range-labels"><span>{formatPrice(300, currency)}</span><span>{formatPrice(3000, currency)}</span></div><div className="planner-monthly"><div><span>Simple split across {term} months</span><strong>{formatPrice(monthly, currency)}<small> / month</small></strong></div><span className="planner-mini-ring" aria-hidden="true">{term}<small>MO</small></span></div><p className="planner-disclaimer">Arithmetic example only; excludes fees and interest. Not a financing or credit offer.</p></div></section>

    <section className="savings-bottom-cta"><div><p className="eyebrow">READY WHEN YOU ARE</p><h2>A good next step starts<br/><em>with the right shortlist.</em></h2></div><div><p>Compare a few considered picks, or let the laptop finder help you narrow it down.</p><div><Link className="primary-link" to="/finder">Find your fit <span>→</span></Link><Link className="text-link" to="/compare">Compare laptops <span>↗</span></Link></div></div></section>
    <p className="savings-page-disclaimer">Portfolio demonstration: prices, trade-in values and monthly examples are illustrative only. No financing, student discount, trade-in or payment product is offered.</p>
  </main>;
}
