const filterOptions = [
  { key: "brand", label: "Brand", value: "brand", setter: "setBrand", options: (brands) => brands.map((brand) => [brand, brand]) },
  { key: "maxPrice", label: "Price", value: "maxPrice", setter: "setMaxPrice", options: () => [["any", "Any price"], ["1000", "Under $1,000"], ["1500", "Under $1,500"], ["2000", "Under $2,000"]] },
  { key: "memory", label: "Memory", value: "memory", setter: "setMemory", options: () => [["any", "Any memory"], ["16", "16 GB or more"], ["32", "32 GB or more"]] },
  { key: "screenSize", label: "Screen size", value: "screenSize", setter: "setScreenSize", options: () => [["any", "Any size"], ["13", "Under 14″"], ["14", "14″ class"], ["15", "15″ or larger"]] },
  { key: "maxWeight", label: "Weight", value: "maxWeight", setter: "setMaxWeight", options: () => [["any", "Any weight"], ["1.3", "Up to 1.3 kg"], ["1.5", "Up to 1.5 kg"], ["1.8", "Up to 1.8 kg"]] },
];

export default function FilterPanel({ filters, setters, brands, clear, resultCount }) {
  const active = filterOptions.filter(({ key }) => filters[key] !== (key === "brand" ? "Any brand" : "any"));
  return <details className="advanced-filters">
    <summary><span className="filter-summary-icon" aria-hidden="true">☷</span><span>More ways to filter</span>{active.length > 0 && <span className="filter-active-count">{active.length} active</span>}<span className="filter-summary-chevron" aria-hidden="true">⌄</span></summary>
    <div className="filter-panel-body"><div className="filter-panel-heading"><div><span className="eyebrow">MAKE IT YOURS</span><p>Find the right fit, faster.</p></div><span>{resultCount} {resultCount === 1 ? "laptop" : "laptops"}</span></div>
      <div className="filter-control-grid">{filterOptions.map(({ key, label, value, setter, options }) => <label className="filter-control" key={key}><span>{label}</span><select value={filters[value]} onChange={(event) => setters[setter](event.target.value)}>{options(brands).map(([optionValue, text]) => <option key={optionValue} value={optionValue}>{text}</option>)}</select></label>)}</div>
      <div className="filter-panel-footer"><p className="demo-note">Specs and weights are illustrative. Prices are sample USD catalogue values.</p><button type="button" onClick={clear} disabled={!active.length}>Clear filters <span aria-hidden="true">×</span></button></div>
      {active.length > 0 && <div className="active-filter-chips" aria-label="Active filters">{active.map((filter) => { const [, text] = filter.options(brands).find(([value]) => value === filters[filter.key]) || ["", filters[filter.key]]; return <button key={filter.key} onClick={() => setters[filter.setter](filter.key === "brand" ? "Any brand" : "any")}>{filter.label}: {text} <span>×</span></button>; })}</div>}
    </div>
  </details>;
}
