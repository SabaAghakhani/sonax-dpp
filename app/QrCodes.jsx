// app/QrCodes.jsx — gallery of every product's live QR code
function dlFromEl(el, name) {
  const cv = el.querySelector('canvas');
  const img = el.querySelector('img');
  let u = null;
  if (cv) { try { u = cv.toDataURL('image/png'); } catch (e) {} }
  if (!u && img) u = img.src;
  if (!u) return;
  const a = document.createElement('a');
  a.href = u; a.download = name; a.click();
}

function scansFor(p) {
  if (p.status !== 'Published') return 0;
  let h = 2166136261;
  for (const c of p.id) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return 80 + (Math.abs(h) % 1920);
}

function QrCodeCard({ p, onOpenPublish }) {
  const ref = React.useRef(null);
  const url = window.SonaxData.productUrl(p);
  const slug = window.SonaxData.slugify(p.name);
  const live = p.status === 'Published';
  const scans = scansFor(p);
  return (
    <div className={'qrcode-card ' + (live ? '' : 'inactive')} ref={ref}
      data-pub={live ? '1' : '0'} data-slug={slug}>
      <div className="qrcode-top">
        <div className="qrcode-qr"><Qr value={url} size={86} /></div>
        <div className="qrcode-meta">
          <div className="qrcode-cat">{p.category}</div>
          <div className="qrcode-name">{p.name}</div>
          <StatusBadge status={p.status} />
        </div>
      </div>
      <div className="qrcode-url mono">{url}</div>
      <div className="qrcode-foot">
        <div className="qrcode-scans">
          <Icon name="qr" size={14} />
          {live ? <span><strong>{scans.toLocaleString()}</strong> scans</span>
                : <span>Not published</span>}
        </div>
        <div className="qrcode-actions">
          <button className="icon-btn" title="Download PNG"
            onClick={() => dlFromEl(ref.current, slug + '-qr.png')}>
            <Icon name="download" size={15} />
          </button>
          <button className="icon-btn" title="Open share page" onClick={() => onOpenPublish(p.id)}>
            <Icon name="external" size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

function QrCodes({ products, onOpenPublish }) {
  const rootRef = React.useRef(null);
  const live = products.filter((p) => p.status === 'Published');
  const totalScans = live.reduce((a, p) => a + scansFor(p), 0);
  const avg = live.length ? Math.round(totalScans / live.length) : 0;
  const top = live.slice().sort((a, b) => scansFor(b) - scansFor(a))[0];

  const downloadAll = () => {
    if (!rootRef.current) return;
    const cards = rootRef.current.querySelectorAll('.qrcode-card[data-pub="1"]');
    cards.forEach((c, i) => setTimeout(() => dlFromEl(c, c.dataset.slug + '-qr.png'), i * 280));
  };

  return (
    <div className="dash" ref={rootRef}>
      <div className="dash-head">
        <div>
          <h1 className="page-title">QR Codes</h1>
          <p className="page-sub">Every published passport gets a unique, scannable code. Download individually or as a batch for print.</p>
        </div>
        <button className="btn btn-primary" onClick={downloadAll}>
          <Icon name="download" size={16} /> Download all
        </button>
      </div>

      <div className="dash-stats">
        <div className="kpi"><div className="kpi-num">{live.length}</div><div className="kpi-lbl">Active codes</div></div>
        <div className="kpi"><div className="kpi-num">{totalScans.toLocaleString()}</div><div className="kpi-lbl">Total scans · 30 days</div></div>
        <div className="kpi"><div className="kpi-num">{avg.toLocaleString()}</div><div className="kpi-lbl">Avg scans / code</div></div>
        <div className="kpi kpi-accent">
          <div className="kpi-num kpi-num-sm">{top ? top.name : '—'}</div>
          <div className="kpi-lbl">Most scanned</div>
        </div>
      </div>

      <div className="qrcode-grid">
        {products.map((p) => <QrCodeCard key={p.id} p={p} onOpenPublish={onOpenPublish} />)}
      </div>
    </div>
  );
}

Object.assign(window, { QrCodes });
