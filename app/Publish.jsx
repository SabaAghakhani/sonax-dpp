// app/Publish.jsx — share screen: big live QR + phone preview + URL actions
function Publish({ product, onBack, onEdit, onOpenPreview, heroLayout, justPublished }) {
  const p = product;
  const url = window.SonaxData.productUrl(p);
  const [copied, setCopied] = React.useState(false);
  const wrapRef = React.useRef(null);

  const copy = () => {
    try {
      navigator.clipboard.writeText(url);
    } catch (e) {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const download = () => {
    const cv = wrapRef.current && wrapRef.current.querySelector('canvas');
    const img = wrapRef.current && wrapRef.current.querySelector('img');
    let dataUrl = null;
    if (cv) { try { dataUrl = cv.toDataURL('image/png'); } catch (e) {} }
    if (!dataUrl && img) dataUrl = img.src;
    if (!dataUrl) return;
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = window.SonaxData.slugify(p.name) + '-qr.png';
    a.click();
  };

  return (
    <div className="publish">
      <div className="editor-bar">
        <button className="btn btn-ghost btn-sm" onClick={onBack}>
          <Icon name="arrowLeft" size={15} /> Products
        </button>
        <div className="editor-bar-title">
          <span className="editor-bar-name">{p.name}</span>
          <StatusBadge status={p.status} />
        </div>
        <div className="editor-bar-actions">
          <button className="btn btn-ghost btn-sm" onClick={() => onEdit(p.id)}>
            <Icon name="edit" size={14} /> Edit data
          </button>
        </div>
      </div>

      <div className="publish-body">
        <div className="publish-main">
          {justPublished ? (
            <div className="publish-banner">
              <span className="publish-banner-ic"><Icon name="check" size={16} /></span>
              Passport published — the QR code below is now live.
            </div>
          ) : null}

          <div className="publish-eyebrow"><Icon name="qr" size={14} /> Digital Product Passport</div>
          <h1 className="publish-title">Scan to view the passport</h1>
          <p className="publish-sub">
            This QR code is generated live from the product’s public URL. Print it on the label,
            carton or shelf — every scan opens the multilingual passport for {p.name}.
          </p>

          <div className="qr-stage" ref={wrapRef}>
            <div className="qr-big-card">
              <div className="qr-big-brand" translate="no">SONAX</div>
              <Qr value={url} size={236} />
              <div className="qr-big-cap">{p.category}</div>
            </div>
          </div>

          <div className="url-bar">
            <span className="url-bar-ic"><Icon name="external" size={15} /></span>
            <span className="url-bar-text mono">{url}</span>
            <button className="btn btn-ghost btn-sm" onClick={copy}>
              <Icon name={copied ? 'check' : 'copy'} size={14} /> {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <div className="publish-actions">
            <button className="btn btn-primary" onClick={download}>
              <Icon name="download" size={15} /> Download QR (PNG)
            </button>
            <button className="btn btn-line" onClick={onOpenPreview}>
              <Icon name="external" size={15} /> Open passport preview
            </button>
          </div>

          <div className="publish-tips">
            <div className="ptip"><span className="ptip-n">01</span> Quiet-zone safe — keep at least 8 mm clear margin when printing.</div>
            <div className="ptip"><span className="ptip-n">02</span> Resolves to a responsive passport in EN, DE, 中文, 日本語 and ES.</div>
            <div className="ptip"><span className="ptip-n">03</span> Re-publishing keeps the same URL — no need to reprint labels.</div>
          </div>
        </div>

        <aside className="publish-aside">
          <div className="rail-head">
            <span className="rail-eyebrow"><span className="live-dot" /> What customers see</span>
          </div>
          <PhoneFrame>
            <Landing product={p} heroLayout={heroLayout} />
          </PhoneFrame>
        </aside>
      </div>
    </div>
  );
}

Object.assign(window, { Publish });
