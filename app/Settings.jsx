// app/Settings.jsx — console configuration (several controls wired live)
function Settings({ products, onResetData }) {
  const D = window.SonaxData;
  const [base, setBaseS] = React.useState(() => D.getBase());
  const [defLang, setDefLang] = React.useState(() => {
    try { return localStorage.getItem('sonax_lang') || 'en'; } catch (e) { return 'en'; }
  });
  const [langs, setLangsS] = React.useState(() => D.getLangs());
  const [ecc, setEcc] = React.useState('M');
  const [org, setOrg] = React.useState('SONAX GmbH');
  const [saved, setSaved] = React.useState(false);

  const flash = () => { setSaved(true); setTimeout(() => setSaved(false), 1600); };

  const onBase = (v) => { setBaseS(v); D.setBase(v); };
  const onDefLang = (v) => { setDefLang(v); try { localStorage.setItem('sonax_lang', v); } catch (e) {} flash(); };
  const toggleLang = (code) => {
    if (code === 'en') return; // base language always on
    const next = langs.includes(code) ? langs.filter((c) => c !== code) : [...langs, code];
    // keep canonical order
    const ordered = D.ALL_LANGS.filter((c) => next.includes(c));
    setLangsS(ordered); D.setLangs(ordered); flash();
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(products, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'sonax-catalog.json'; a.click();
  };

  const langName = (c) => (window.SonaxI18n.LANGS.find((l) => l.code === c) || {}).label || c;

  return (
    <div className="dash">
      <div className="dash-head">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-sub">Configure how passports are published, which languages are offered, and manage catalog data.</p>
        </div>
        <span className={'save-pill ' + (saved ? 'show' : '')}><Icon name="check" size={14} /> Saved</span>
      </div>

      <div className="settings-wrap">
        <section className="form-card">
          <div className="form-card-head">
            <div className="form-card-icon"><Icon name="qr" size={16} /></div>
            <div>
              <div className="form-card-title">Passport publishing</div>
              <div className="form-card-desc">Controls the public URL encoded into every QR code.</div>
            </div>
          </div>
          <div className="form-grid">
            <Field label="Public passport domain" hint="used in QR URLs">
              <input className="input mono" value={base} onChange={(e) => onBase(e.target.value)} />
            </Field>
            <div className="grid-2">
              <Field label="Default language">
                <select className="input" value={defLang} onChange={(e) => onDefLang(e.target.value)}>
                  {window.SonaxI18n.LANGS.filter((l) => langs.includes(l.code)).map((l) => (
                    <option key={l.code} value={l.code}>{l.label}</option>
                  ))}
                </select>
              </Field>
              <Field label="QR error correction">
                <select className="input" value={ecc} onChange={(e) => { setEcc(e.target.value); flash(); }}>
                  <option value="L">Low (7%)</option>
                  <option value="M">Medium (15%)</option>
                  <option value="Q">Quartile (25%)</option>
                  <option value="H">High (30%)</option>
                </select>
              </Field>
            </div>
            <div className="url-preview mono">
              <span className="url-preview-lbl">Preview</span>
              {base}?dpp=<span style={{color:'var(--text-3)'}}>{'<encoded product data>'}</span>
            </div>
          </div>
        </section>

        <section className="form-card">
          <div className="form-card-head">
            <div className="form-card-icon"><Icon name="globe" size={16} /></div>
            <div>
              <div className="form-card-title">Languages</div>
              <div className="form-card-desc">Languages a customer can switch between on the passport. English is the base language.</div>
            </div>
          </div>
          <div className="lang-list">
            {window.SonaxI18n.LANGS.map((l) => {
              const on = langs.includes(l.code);
              return (
                <div className="lang-toggle" key={l.code}>
                  <div className="lang-toggle-main">
                    <div className="lang-flag">{l.code.toUpperCase()}</div>
                    <div>
                      <div className="lang-name">{l.label}</div>
                      <div className="lang-native">{l.code === 'en' ? 'Base language · always on' : (on ? 'Enabled' : 'Disabled')}</div>
                    </div>
                  </div>
                  <Toggle checked={on} onChange={() => toggleLang(l.code)} />
                </div>
              );
            })}
          </div>
        </section>

        <section className="form-card">
          <div className="form-card-head">
            <div className="form-card-icon"><Icon name="settings" size={16} /></div>
            <div>
              <div className="form-card-title">Organisation & data</div>
              <div className="form-card-desc">Account details and catalog management.</div>
            </div>
          </div>
          <div className="form-grid">
            <Field label="Organisation name">
              <input className="input" value={org} onChange={(e) => setOrg(e.target.value)} />
            </Field>
            <div className="danger-row">
              <div className="info">
                <strong>Export catalog</strong><br />
                Download all {products.length} products as JSON.
              </div>
              <button className="btn btn-ghost btn-sm" onClick={exportJson}>
                <Icon name="download" size={14} /> Export JSON
              </button>
            </div>
          </div>
        </section>

        <section className="form-card danger-card">
          <div className="form-card-head">
            <div className="form-card-icon" style={{ color: 'var(--red)' }}><Icon name="trash" size={16} /></div>
            <div>
              <div className="form-card-title">Reset demo data</div>
              <div className="form-card-desc">Restore the sample catalog. This replaces all current products.</div>
            </div>
          </div>
          <div className="danger-row">
            <div className="info">Any edits you've made will be discarded.</div>
            <button className="btn btn-danger btn-sm" onClick={onResetData}>
              <Icon name="refresh" size={14} /> Reset to sample data
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

Object.assign(window, { Settings });
