// app/Dashboard.jsx — admin product catalog (scalable list)
function StatusBadge({ status }) {
  const cls = status === 'Published' ? 'badge-green' : 'badge-muted';
  return (
    <span className={'badge ' + cls}>
      <span className="badge-dot" /> {status}
    </span>
  );
}

function ProductCard({ p, onEdit, onQr }) {
  return (
    <div className="prod-card" onClick={() => onEdit(p.id)}>
      <div className="prod-thumb">
        <ProductImage product={p} label="product shot" />
        <div className="prod-thumb-top">
          <StatusBadge status={p.status} />
        </div>
      </div>
      <div className="prod-card-body">
        <div className="prod-cat">{p.category}</div>
        <div className="prod-name">{p.name}</div>
        <div className="prod-meta">
          <span className="mono">{p.sku || '—'}</span>
          <span className="prod-dot">·</span>
          <span>{p.volume}</span>
        </div>
        <div className="prod-stats">
          <div className="prod-stat">
            <Icon name="leaf" size={13} />
            <span>{Number(p.co2Total).toFixed(2)} kg CO₂e</span>
          </div>
          <div className="prod-stat">
            <Icon name="refresh" size={13} />
            <span>{p.recycledContent}% rPCR</span>
          </div>
        </div>
      </div>
      <div className="prod-card-actions">
        <button className="btn btn-ghost btn-sm" onClick={(e) => { e.stopPropagation(); onEdit(p.id); }}>
          <Icon name="edit" size={14} /> Edit
        </button>
        <button className="btn btn-ghost btn-sm" onClick={(e) => { e.stopPropagation(); onQr(p.id); }}>
          <Icon name="qr" size={14} /> QR
        </button>
      </div>
    </div>
  );
}

function Dashboard({ products, onEdit, onQr, onNew }) {
  const [q, setQ] = React.useState('');
  const [filter, setFilter] = React.useState('All');
  const filters = ['All', 'Published', 'Draft'];
  const shown = products.filter((p) => {
    if (filter !== 'All' && p.status !== filter) return false;
    if (q && !(p.name + ' ' + p.sku + ' ' + p.category).toLowerCase().includes(q.toLowerCase()))
      return false;
    return true;
  });
  const published = products.filter((p) => p.status === 'Published').length;

  return (
    <div className="dash">
      <div className="dash-head">
        <div>
          <h1 className="page-title">Products</h1>
          <p className="page-sub">Manage product data and generate a Digital Product Passport for each item.</p>
        </div>
        <button className="btn btn-primary" onClick={onNew}>
          <Icon name="plus" size={16} /> New product
        </button>
      </div>

      <div className="dash-stats">
        <div className="kpi">
          <div className="kpi-num">{products.length}</div>
          <div className="kpi-lbl">Total products</div>
        </div>
        <div className="kpi">
          <div className="kpi-num">{published}</div>
          <div className="kpi-lbl">Published passports</div>
        </div>
        <div className="kpi">
          <div className="kpi-num">{products.length - published}</div>
          <div className="kpi-lbl">In draft</div>
        </div>
        <div className="kpi kpi-accent">
          <div className="kpi-num">5</div>
          <div className="kpi-lbl">Languages supported</div>
        </div>
      </div>

      <div className="dash-toolbar">
        <div className="search">
          <Icon name="search" size={16} />
          <input value={q} onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name, SKU or category…" />
        </div>
        <div className="seg">
          {filters.map((f) => (
            <button key={f} className={'seg-btn ' + (filter === f ? 'active' : '')}
              onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
      </div>

      {shown.length ? (
        <div className="prod-grid">
          {shown.map((p) => (
            <ProductCard key={p.id} p={p} onEdit={onEdit} onQr={onQr} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <Icon name="box" size={28} />
          <p>No products match your search.</p>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { Dashboard });
