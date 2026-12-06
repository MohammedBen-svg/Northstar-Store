import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import laptops from "./products";

const questions = [
  { key: "use", title: "What will you mostly use it for?", options: [["Study & everyday", "Everyday"], ["Work & business", "Business"], ["Design, photo & video", "Creator"], ["A little bit of everything", "Ultrabook"]] },
  { key: "budget", title: "What's a comfortable budget?", options: [["Under $1,000", 1000], ["$1,000–$1,500", 1500], ["$1,500–$2,000", 2000], ["Show me the best fit", 3000]] },
  { key: "priority", title: "What matters most to you?", options: [["Light to carry", "light"], ["A bigger screen", "screen"], ["More creative power", "power"], ["Keep it balanced", "balance"]] },
];

export default function FinderPage() {
  const [answers, setAnswers] = useState({});
  const [step, setStep] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const recommendations = useMemo(() => {
    const candidates = laptops.filter((item) => item.price <= (answers.budget || 3000));
    const scored = candidates.map((item) => {
      let score = 0;
      if (item.type === answers.use) score += 4;
      if (answers.priority === "light" && item.type === "Ultrabook") score += 3;
      if (answers.priority === "power" && item.type === "Creator") score += 3;
      if (answers.priority === "screen" && item.specs[0].match(/15|16|OLED/i)) score += 2;
      return { item, score };
    });
    return scored.sort((a, b) => b.score - a.score || a.item.price - b.item.price).slice(0, 3).map(({ item }) => item);
  }, [answers]);
  const answer = (value) => {
    const next = { ...answers, [questions[step].key]: value };
    setAnswers(next);
    if (step < questions.length - 1) setStep(step + 1);
    else setShowResults(true);
  };
  const restart = () => { setAnswers({}); setStep(0); setShowResults(false); };
  return <main id="top" className="finder-page"><section className="finder-intro"><p className="eyebrow">A THREE-QUESTION SHORTCUT</p><h1>Let's find your<br /><em>kind of computer.</em></h1><p>Not sure where to start? Tell us a little about your days. We'll make a thoughtful shortlist.</p></section>
    {!showResults ? <section className="quiz-card"><div className="quiz-progress"><span>QUESTION 0{step + 1} OF 0{questions.length}</span><div><i style={{ width: ((step + 1) / questions.length * 100) + "%" }} /></div></div><h2>{questions[step].title}</h2><div className="quiz-options">{questions[step].options.map(([label, value]) => <button key={label} onClick={() => answer(value)}>{label}<span>→</span></button>)}</div>{step > 0 && <button className="back-link quiz-back" onClick={() => setStep(step - 1)}>← Previous question</button>}<p className="demo-note">A friendly guide, not a substitute for verified product advice.</p></section> : <section className="finder-results"><div className="finder-result-heading"><div><p className="eyebrow">YOUR SHORTLIST</p><h2>A few good places to start.</h2></div><button className="back-link" onClick={restart}>Start over ↺</button></div><p className="utility-intro">We matched your priorities to these options from the demo collection.</p><div className="laptop-grid">{recommendations.map((laptop, index) => <ProductCard key={laptop.id} laptop={laptop} index={index} />)}</div><Link className="text-link" to="/compare">Want to see the details side by side? Compare laptops →</Link></section>}
  </main>;
}
