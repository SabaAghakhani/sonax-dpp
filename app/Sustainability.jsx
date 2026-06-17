// app/Sustainability.jsx — ESG dashboard computed from the catalog
const SCOPE_LABELS = ['Raw materials', 'Production', 'Packaging', 'Transport'];
const SCOPE_COLORS = { 'Raw materials': '#4b8ef5', 'Production': '#e0a32e', 'Packaging': '#27c06a', 'Transport': '#e63329' };

function footHue(ratio) {
  const h = Math.round(140 - ratio * 140); // green (low) → red (high)
  return `hsl(${h} 62% 52%)`;
}

function Sustainability({ products }) {
  const n = products.length || 1;
  const avgC = products.reduce((a, p) => a + p.co2Total, 0) / n;
  const minP = products.slice().sort((a, b) => a.co2Total - b.co2Total)[0];
  const avgRec = Math.round(products.reduce((a, p) => a + p.recycledContent, 0) / n);
  const recPct = Math.round((products.filter((p) => p.recyclable).length / n) * 100);

  const byFoot = products.slice().sort((a, b) => b.co2Total - a.co2Total);
  const maxC = Math.max(...products.map((p) => p.co2Total), 0.01);

  // aggregate lifecycle emissions, scaling each product's scopes to its total
  const agg = SCOPE_LABELS.map((l) => ({ label: l, color: SCOPE_COLORS[l], value: 0 }));
  products.forEach((p) => {
    const sum = p.co2Scopes.reduce((a, s) => a + s.value, 0) || 1;
    const f = p.co2Total / sum;
    p.co2Scopes.forEach((s) => {
      const slot = agg.find((a) => a.label === s.label);
      if (slot) slot.value += s.value * f;
    });
  });
  const aggSum = agg.reduce((a, s) => a + s.value, 0) || 1;

  const byRec = products.slice().sort((a, b) => b.recycledContent - a.recycledContent);

  return (
    <div className="dash">
      <div className="dash-head">
        <div>
          <h1 className="page-title">Sustainability</h1>
          <p className="page-sub">Lifecycle and circularity metrics aggregated across the product catalog, sourced from each passport.</p>
        </div>
      </div>

      <div className="dash-stats">
        <div className="kpi"><div className="kpi-num">{avgC.toFixed(2)}<span className="kpi-unit"> kg</span></div><div className="kpi-lbl">Avg CO₂e / product</div></div>
        <div className="kpi"><div className="kpi-num kpi-num-sm">{minP ? minP.name : '—'}</div><div className="kpi-lbl">Lowest footprint</div></div>
        <div className="kpi"><div className="kpi-num">{avgRec}<span className="kpi-unit"> %</span></div><div className="kpi-lbl">Avg recycled content</div></div>
        <div className="kpi kpi-accent"><div className="kpi-num">{recPct}<span className="kpi-unit"> %</span></div><div className="kpi-lbl">Recyclable packaging</div></div>
      </div>

      <div className="sus-cols">
        <div className="chart-card">
          <h2 className="chart-title">Footprint by product</h2>
          <p className="chart-sub">Cradle-to-gate CO₂e, kilograms per unit.</p>
          {byFoot.map((p) => {
            const ratio = p.co2Total / maxC;
            return (
              <div className="bar-row" key={p.id}>
                <span className="bar-label">{p.name}</span>
                <span className="bar-track"><span className="bar-fill" style={{ width: Math.max(6, ratio * 100) + '%', background: footHue(ratio) }} /></span>
                <span className="bar-val">{p.co2Total.toFixed(2)}</span>
              </div>
            );
          })}
        </div>

        <div className="chart-card">
          <h2 className="chart-title">By lifecycle stage</h2>
          <p className="chart-sub">Total emissions across all products.</p>
          <div className="donut-wrap"><Donut scopes={agg} total={aggSum} /></div>
          <ul className="scope-legend2">
            {agg.map((s) => (
              <li key={s.label}>
                <span className="scope-dot" style={{ background: s.color }} />
                <span>{s.label}</span>
                <span className="pct">{Math.round((s.value / aggSum) * 100)}%</span>
                <span className="val">{s.value.toFixed(1)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="chart-card sus-rec">
        <h2 className="chart-title">Recycled packaging content</h2>
        <p className="chart-sub">Share of post-consumer recycled material in each product's primary packaging.</p>
        {byRec.map((p) => (
          <div className="bar-row" key={p.id}>
            <span className="bar-label">{p.name}</span>
            <span className="bar-track"><span className="bar-fill" style={{ width: Math.max(6, p.recycledContent) + '%', background: 'var(--green)' }} /></span>
            <span className="bar-val">{p.recycledContent}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { Sustainability });
