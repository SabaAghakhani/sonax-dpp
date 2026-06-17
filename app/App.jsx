// app/App.jsx — shell, router, state, tweaks
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "heroLayout": "split",
  "accent": "#e63329",
  "radius": 16
}/*EDITMODE-END*/;

const ACCENTS = ['#e63329', '#1a73e8', '#0c1929', '#c8841a', '#1f9d57'];

function Sidebar({ section, onNav }) {
  const items = [
    { id: 'products', label: 'Products', icon: 'box' },
    { id: 'qrcodes', label: 'QR Codes', icon: 'qr' },
    { id: 'sustainability', label: 'Sustainability', icon: 'leaf' },
    { id: 'settings', label: 'Settings', icon: 'settings' },
  ];
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark"><Icon name="layers" size={18} /></div>
        <div className="brand-text">
          <span className="brand-name" translate="no">SONAX</span>
          <span className="brand-sub">Product Console</span>
        </div>
      </div>

      <nav className="side-nav">
        {items.map((it) => (
          <button key={it.id} className={'side-link ' + (section === it.id ? 'active' : '')}
            onClick={() => onNav(it.id)}>
            <Icon name={it.icon} size={17} /> <span>{it.label}</span>
            {section === it.id ? <Icon name="chevronRight" size={15} className="side-chev" /> : null}
          </button>
        ))}
      </nav>

      <div className="side-card">
        <div className="side-card-title">Passport coverage</div>
        <div className="side-card-bar"><span style={{ width: '60%' }} /></div>
        <div className="side-card-meta">3 of 5 published</div>
      </div>

      <div className="side-user">
        <div className="side-avatar">AD</div>
        <div className="side-user-text">
          <span>Admin</span>
          <em>SONAX DE</em>
        </div>
      </div>
    </aside>
  );
}

function FullPreview({ product, heroLayout, onClose }) {
  const url = window.SonaxData.productUrl(product);
  return (
    <div className="fullprev">
      <div className="fullprev-top">
        <button className="btn btn-ghost btn-sm" onClick={onClose}>
          <Icon name="arrowLeft" size={15} /> Back to console
        </button>
        <div className="fullprev-urlbar">
          <span className="fp-lock"><Icon name="shield" size={13} /></span>
          <span className="mono">{url}</span>
        </div>
        <div className="fullprev-spacer" />
      </div>
      <div className="fullprev-stage">
        <div className="fullprev-device">
          <Landing product={product} heroLayout={heroLayout} />
        </div>
      </div>
    </div>
  );
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [products, setProducts] = React.useState(() => window.SonaxData.loadProducts());
  const [view, setView] = React.useState('dashboard'); // dashboard | editor | publish | preview
  const [selId, setSelId] = React.useState(null);
  const [justPublished, setJustPublished] = React.useState(false);

  React.useEffect(() => { window.SonaxData.saveProducts(products); }, [products]);

  const selected = products.find((p) => p.id === selId) || null;

  const updateProduct = (next) =>
    setProducts((ps) => ps.map((p) => (p.id === next.id ? next : p)));

  const goProducts = () => { setView('dashboard'); setSelId(null); setJustPublished(false); };
  const goEdit = (id) => { setSelId(id); setView('editor'); setJustPublished(false); };
  const goQr = (id) => { setSelId(id); setView('publish'); setJustPublished(false); };
  const goPreview = () => setView('preview');

  const PRODUCT_VIEWS = ['dashboard', 'editor', 'publish'];
  const section = PRODUCT_VIEWS.includes(view) ? 'products' : view;
  const onNav = (id) => {
    if (id === 'products') { goProducts(); return; }
    setSelId(null); setJustPublished(false); setView(id);
  };
  const onResetData = () => {
    const fresh = window.SonaxData.resetProducts();
    setProducts(fresh); setSelId(null); setView('dashboard');
  };

  const onNew = () => {
    const np = window.SonaxData.blankProduct();
    setProducts((ps) => [np, ...ps]);
    setSelId(np.id);
    setView('editor');
  };

  const onPublish = () => {
    if (selected && selected.status !== 'Published') {
      const next = { ...selected, status: 'Published', updatedAt: Date.now() };
      updateProduct(next);
      setJustPublished(true);
    } else {
      setJustPublished(false);
    }
    setView('publish');
  };

  const accentStyle = {
    '--red': t.accent,
    '--red-dim': t.accent + '20',
    '--r': t.radius + 'px',
  };

  if (view === 'preview' && selected) {
    return (
      <div className="root" style={accentStyle}>
        <FullPreview product={selected} heroLayout={t.heroLayout} onClose={() => setView('editor')} />
        <TweaksUI t={t} setTweak={setTweak} />
      </div>
    );
  }

  return (
    <div className="root app-shell" style={accentStyle}>
      <Sidebar section={section} onNav={onNav} />
      <main className="main">
        {view === 'dashboard' && (
          <Dashboard products={products} onEdit={goEdit} onQr={goQr} onNew={onNew} />
        )}
        {view === 'qrcodes' && (
          <QrCodes products={products} onOpenPublish={goQr} />
        )}
        {view === 'sustainability' && (
          <Sustainability products={products} />
        )}
        {view === 'settings' && (
          <Settings products={products} onResetData={onResetData} />
        )}
        {view === 'editor' && selected && (
          <Editor product={selected} onChange={updateProduct} onBack={goProducts}
            onPublish={onPublish} onOpenPreview={goPreview} heroLayout={t.heroLayout} />
        )}
        {view === 'publish' && selected && (
          <Publish product={selected} onBack={goProducts} onEdit={goEdit}
            onOpenPreview={goPreview} heroLayout={t.heroLayout} justPublished={justPublished} />
        )}
        {(view === 'editor' || view === 'publish') && !selected && (
          <div className="empty"><p>Product not found.</p></div>
        )}
      </main>
      <TweaksUI t={t} setTweak={setTweak} />
    </div>
  );
}

function TweaksUI({ t, setTweak }) {
  return (
    <TweaksPanel>
      <TweakSection label="Passport hero" />
      <TweakRadio label="Hero layout" value={t.heroLayout}
        options={['split', 'centered', 'editorial']}
        onChange={(v) => setTweak('heroLayout', v)} />
      <TweakSection label="Brand" />
      <TweakColor label="Accent" value={t.accent} options={ACCENTS}
        onChange={(v) => setTweak('accent', v)} />
      <TweakSlider label="Corner radius" value={t.radius} min={4} max={24} unit="px"
        onChange={(v) => setTweak('radius', v)} />
    </TweaksPanel>
  );
}

(function boot() {
  const raw = new URLSearchParams(window.location.search).get('dpp');
  if (raw) {
    try {
      const padded = raw.replace(/-/g, '+').replace(/_/g, '/');
      const b64 = padded.length % 4 ? padded + '='.repeat(4 - (padded.length % 4)) : padded;
      const binaryStr = atob(b64);
      const bytes = Uint8Array.from(binaryStr, c => c.charCodeAt(0));
      const product = JSON.parse(new TextDecoder().decode(bytes));
      document.title = product.name + ' · SONAX Digital Product Passport';
      ReactDOM.createRoot(document.getElementById('root')).render(
        <Landing product={product} heroLayout="split" />
      );
      return;
    } catch (e) {
      console.error('DPP decode error', e);
    }
  }
  ReactDOM.createRoot(document.getElementById('root')).render(<App />);
})();
