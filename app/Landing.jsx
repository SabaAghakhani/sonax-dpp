// app/Landing.jsx — generated Digital Product Passport (mobile customer view)
const DPP_TABS = [
  { id: 'overview', key: 'tab_overview' },
  { id: 'formula', key: 'tab_formula' },
  { id: 'usage', key: 'tab_usage' },
  { id: 'safety', key: 'tab_safety' },
  { id: 'company', key: 'tab_company' },
];

function Donut({ scopes, total }) {
  const sum = scopes.reduce((a, s) => a + (Number(s.value) || 0), 0) || 1;
  let acc = 0;
  const stops = scopes
    .map((s) => {
      const start = (acc / sum) * 100;
      acc += Number(s.value) || 0;
      const end = (acc / sum) * 100;
      return `${s.color} ${start}% ${end}%`;
    })
    .join(', ');
  return (
    <div className="donut" style={{ background: `conic-gradient(${stops})` }}>
      <div className="donut-hole">
        <span className="donut-num">{Number(total).toFixed(2)}</span>
        <span className="donut-unit">kg CO₂e</span>
      </div>
    </div>
  );
}

function DppHero({ p, layout, lang }) {
  const C = (s) => window.SonaxI18n.tr(s, lang);
  const pills = (
    <div className="dpp-pills">
      {p.sku ? <span className="dpp-pill">SKU {p.sku}</span> : null}
      <span className="dpp-pill">{p.volume}</span>
      <span className="dpp-pill dpp-pill-green">
        <span className="dot-g" /> {p.recycledContent}% rPCR
      </span>
    </div>
  );
  const cat = window.SonaxI18n.trCategory(p.category, lang);

  if (layout === 'editorial') {
    return (
      <div className="dpp-hero hero-editorial">
        <ProductImage product={p} label="product shot" className="hero-bg-img" />
        <div className="hero-editorial-veil" />
        <div className="hero-editorial-body">
          <div className="dpp-eyebrow">{cat}</div>
          <h1 className="dpp-name">{C(p.name)}</h1>
          {p.tagline ? <p className="dpp-tag">{C(p.tagline)}</p> : null}
          {pills}
        </div>
      </div>
    );
  }

  if (layout === 'centered') {
    return (
      <div className="dpp-hero hero-centered">
        <div className="dpp-eyebrow">{cat}</div>
        <h1 className="dpp-name">{C(p.name)}</h1>
        <div className="hero-centered-img">
          <ProductImage product={p} label="product shot" />
        </div>
        {p.tagline ? <p className="dpp-tag">{C(p.tagline)}</p> : null}
        {pills}
      </div>
    );
  }

  return (
    <div className="dpp-hero hero-split">
      <div className="hero-split-img">
        <ProductImage product={p} label="product shot" />
      </div>
      <div className="hero-split-info">
        <div className="dpp-eyebrow">{cat}</div>
        <h1 className="dpp-name">{C(p.name)}</h1>
        {p.tagline ? <p className="dpp-tag">{C(p.tagline)}</p> : null}
        {pills}
      </div>
    </div>
  );
}

function OverviewPanel({ p, lang }) {
  const L = (k) => window.SonaxI18n.t(k, lang);
  const C = (s) => window.SonaxI18n.tr(s, lang);
  return (
    <div className="dpp-panel">
      <section className="dpp-card co2-card">
        <div className="card-eyebrow"><Icon name="leaf" size={13} /> {L('co2_title')}</div>
        <div className="co2-grid">
          <Donut scopes={p.co2Scopes} total={p.co2Total} />
          <ul className="scope-list">
            {p.co2Scopes.map((s, i) => {
              const sum = p.co2Scopes.reduce((a, x) => a + Number(x.value), 0) || 1;
              return (
                <li key={i}>
                  <span className="scope-dot" style={{ background: s.color }} />
                  <span className="scope-label">{C(s.label)}</span>
                  <span className="scope-val">{s.value.toFixed(2)}</span>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="co2-foot">{L('co2_foot')}</div>
      </section>

      <section className="dpp-card sustain-card">
        <div className="sustain-icon"><Icon name="leaf" size={18} /></div>
        <p>{C(p.sustainNote)}</p>
      </section>

      <section className="dpp-card">
        <div className="card-eyebrow"><Icon name="box" size={13} /> {L('packaging_title')}</div>
        <div className="pack-list">
          {p.packaging.map((pk, i) => (
            <div className="pack-row" key={i}>
              <div className="pack-main">
                <span className="pack-name">{C(pk.name)}</span>
                <span className="pack-mat">{pk.material}</span>
              </div>
              <span className="pack-code">{pk.code}</span>
              <span className={'tag-recycle ' + (pk.recyclable ? 'yes' : 'no')}>
                {pk.recyclable ? L('recyclable') : L('not_recyclable')}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function FormulaPanel({ p, lang }) {
  const L = (k) => window.SonaxI18n.t(k, lang);
  const C = (s) => window.SonaxI18n.tr(s, lang);
  return (
    <div className="dpp-panel">
      <section className="dpp-card">
        <div className="card-eyebrow"><Icon name="droplet" size={13} /> {L('formula_title')}</div>
        <ul className="ing-list">
          {p.formulation.map((f, i) => (
            <li key={i}>
              <span className="ing-name">{C(f.name)}</span>
              <span className="ing-role">{C(f.role)}</span>
              <span className="ing-pct">{f.pct}%</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function UsagePanel({ p, lang }) {
  const L = (k) => window.SonaxI18n.t(k, lang);
  const C = (s) => window.SonaxI18n.tr(s, lang);
  const key = 'sonax_steps_' + p.id;
  const [done, setDone] = React.useState({});
  React.useEffect(() => {
    try {
      const r = localStorage.getItem(key);
      setDone(r ? JSON.parse(r) : {});
    } catch (e) { setDone({}); }
  }, [key]);
  const toggle = (i) => {
    setDone((d) => {
      const n = { ...d, [i]: !d[i] };
      try { localStorage.setItem(key, JSON.stringify(n)); } catch (e) {}
      return n;
    });
  };
  const reset = () => { setDone({}); try { localStorage.setItem(key, '{}'); } catch (e) {} };
  const count = p.usage.filter((_, i) => done[i]).length;
  return (
    <div className="dpp-panel">
      <section className="dpp-card">
        <div className="card-eyebrow steps-head">
          <span><Icon name="check" size={13} /> {L('directions_title')}</span>
          <span className="steps-count">{count}/{p.usage.length}</span>
        </div>
        <ol className="step-list">
          {p.usage.map((s, i) => (
            <li key={i} className={'step ' + (done[i] ? 'done' : '')}
              onClick={() => toggle(i)} role="button" aria-pressed={!!done[i]}>
              <span className="step-check">{done[i] ? <Icon name="check" size={14} /> : i + 1}</span>
              <span className="step-text">{C(s)}</span>
            </li>
          ))}
        </ol>
        <button className="dpp-reset" onClick={reset}>
          <Icon name="refresh" size={13} /> {L('reset_steps')}
        </button>
      </section>
    </div>
  );
}

function SafetyPanel({ p, lang }) {
  const L = (k) => window.SonaxI18n.t(k, lang);
  const C = (s) => window.SonaxI18n.tr(s, lang);
  return (
    <div className="dpp-panel">
      <section className="dpp-card safety-card">
        <div className="safety-head">
          <Icon name="shield" size={16} />
          <span className="safety-signal">{C(p.signalWord)}</span>
        </div>
        {p.hStatements.length ? (
          <div className="stmt-group">
            <div className="stmt-label">{L('safety_hazard')}</div>
            <ul className="stmt-list">
              {p.hStatements.map((h, i) => <li key={i}>{C(h)}</li>)}
            </ul>
          </div>
        ) : null}
        {p.pStatements.length ? (
          <div className="stmt-group">
            <div className="stmt-label">{L('safety_precaution')}</div>
            <ul className="stmt-list">
              {p.pStatements.map((h, i) => <li key={i}>{C(h)}</li>)}
            </ul>
          </div>
        ) : null}
      </section>
      <section className="dpp-card firstaid-card">
        <div className="card-eyebrow"><Icon name="info" size={13} /> {L('firstaid_title')}</div>
        <p>{C(p.firstAid)}</p>
      </section>
    </div>
  );
}

function CompanyPanel({ p, lang }) {
  const L = (k) => window.SonaxI18n.t(k, lang);
  const C = (s) => window.SonaxI18n.tr(s, lang);
  return (
    <div className="dpp-panel">
      <section className="dpp-card">
        <div className="company-stats">
          <div className="cstat"><span className="cstat-num">100+</span><span className="cstat-lbl">{L('company_countries')}</span></div>
          <div className="cstat"><span className="cstat-num">1950</span><span className="cstat-lbl">{L('company_founded')}</span></div>
          <div className="cstat"><span className="cstat-num">#1</span><span className="cstat-lbl">{L('company_rank')}</span></div>
        </div>
        <p className="company-desc">{C(p.companyDesc)}</p>
        <div className="cert-row">
          {p.certifications.map((c, i) => <span className="cert" key={i}>{C(c)}</span>)}
        </div>
      </section>
    </div>
  );
}

function LangSelect({ lang, onChange }) {
  const enabled = window.SonaxData.getLangs();
  const list = window.SonaxI18n.LANGS.filter((l) => enabled.includes(l.code));
  return (
    <div className="dpp-lang">
      <Icon name="globe" size={13} className="dpp-lang-ic" />
      <select value={lang} onChange={(e) => onChange(e.target.value)} aria-label="Language">
        {list.map((l) => (
          <option key={l.code} value={l.code}>{l.label}</option>
        ))}
      </select>
      <Icon name="chevronDown" size={13} className="dpp-lang-chev" />
    </div>
  );
}

function Landing({ product, heroLayout = 'split', initialTab = 'overview' }) {
  const [tab, setTab] = React.useState(initialTab);
  const [lang, setLang] = React.useState(() => {
    try { return localStorage.getItem('sonax_lang') || 'en'; } catch (e) { return 'en'; }
  });
  const changeLang = (l) => {
    setLang(l);
    try { localStorage.setItem('sonax_lang', l); } catch (e) {}
  };
  const L = (k) => window.SonaxI18n.t(k, lang);
  const p = product;

  return (
    <div className={'dpp lang-' + lang} lang={lang}>
      <div className="dpp-topbar">
        <div className="dpp-brand-wrap">
          <div className="dpp-brand" translate="no">SONAX</div>
          <div className="dpp-passport">{L('passport')}</div>
        </div>
        <LangSelect lang={lang} onChange={changeLang} />
      </div>

      <DppHero p={p} layout={heroLayout} lang={lang} />

      <div className="dpp-tabbar" role="tablist">
        {DPP_TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id}
            className={'dpp-tab ' + (tab === t.id ? 'active' : '')}
            onClick={() => setTab(t.id)}>
            {L(t.key)}
          </button>
        ))}
      </div>

      <div className="dpp-body">
        {tab === 'overview' && <OverviewPanel p={p} lang={lang} />}
        {tab === 'formula' && <FormulaPanel p={p} lang={lang} />}
        {tab === 'usage' && <UsagePanel p={p} lang={lang} />}
        {tab === 'safety' && <SafetyPanel p={p} lang={lang} />}
        {tab === 'company' && <CompanyPanel p={p} lang={lang} />}
      </div>

      <div className="dpp-foot">
        <span translate="no">SONAX GmbH</span>
        <span>· {L('foot_made')}</span>
      </div>
    </div>
  );
}

Object.assign(window, { Landing });
