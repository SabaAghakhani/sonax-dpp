// app/Editor.jsx — admin form with live phone preview + live QR
function Field({ label, hint, children }) {
  return (
    <label className="field">
      <span className="field-label">{label}{hint ? <em>{hint}</em> : null}</span>
      {children}
    </label>
  );
}

function Toggle({ checked, onChange }) {
  return (
    <button type="button" className={'toggle ' + (checked ? 'on' : '')}
      onClick={() => onChange(!checked)} aria-pressed={checked}>
      <span className="toggle-knob" />
    </button>
  );
}

function FormSection({ icon, title, desc, children }) {
  return (
    <section className="form-card">
      <div className="form-card-head">
        <div className="form-card-icon"><Icon name={icon} size={16} /></div>
        <div>
          <div className="form-card-title">{title}</div>
          {desc ? <div className="form-card-desc">{desc}</div> : null}
        </div>
      </div>
      <div className="form-grid">{children}</div>
    </section>
  );
}

function Editor({ product, onChange, onBack, onPublish, onOpenPreview, heroLayout }) {
  const p = product;
  const set = (k, v) => onChange({ ...p, [k]: v, updatedAt: Date.now() });

  const fileRef = React.useRef(null);
  const onPickImage = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => set('image', r.result);
    r.readAsDataURL(f);
  };

  // formulation row editing
  const setForm = (i, k, v) => {
    const next = p.formulation.map((row, idx) => (idx === i ? { ...row, [k]: k === 'pct' ? Number(v) : v } : row));
    set('formulation', next);
  };
  const addForm = () => set('formulation', [...p.formulation, { name: '', pct: 0, role: '' }]);
  const delForm = (i) => set('formulation', p.formulation.filter((_, idx) => idx !== i));

  const url = window.SonaxData.productUrl(p);

  return (
    <div className="editor">
      <div className="editor-bar">
        <button className="btn btn-ghost btn-sm" onClick={onBack}>
          <Icon name="arrowLeft" size={15} /> Products
        </button>
        <div className="editor-bar-title">
          <span className="editor-bar-name">{p.name || 'Untitled product'}</span>
          <StatusBadge status={p.status} />
        </div>
        <div className="editor-bar-actions">
          <button className="btn btn-ghost btn-sm" onClick={onOpenPreview}>
            <Icon name="external" size={14} /> Full preview
          </button>
          <button className="btn btn-primary btn-sm" onClick={onPublish}>
            <Icon name="qr" size={14} /> {p.status === 'Published' ? 'View QR' : 'Publish & generate QR'}
          </button>
        </div>
      </div>

      <div className="editor-cols">
        <div className="editor-form">
          <FormSection icon="box" title="General" desc="Core identity shown in the passport hero.">
            <Field label="Product name"><input className="input" value={p.name}
              onChange={(e) => set('name', e.target.value)} /></Field>
            <div className="grid-2">
              <Field label="SKU"><input className="input mono" value={p.sku}
                onChange={(e) => set('sku', e.target.value)} placeholder="03124000" /></Field>
              <Field label="Volume"><input className="input" value={p.volume}
                onChange={(e) => set('volume', e.target.value)} placeholder="1 L" /></Field>
            </div>
            <Field label="Category"><input className="input" value={p.category}
              onChange={(e) => set('category', e.target.value)} placeholder="Exterior · Wash" /></Field>
            <Field label="Tagline" hint="one line"><textarea className="textarea" rows={2}
              value={p.tagline} onChange={(e) => set('tagline', e.target.value)} /></Field>

            <Field label="Product image" hint="placeholder until uploaded">
              <div className="img-upload">
                <div className="img-upload-prev">
                  <ProductImage product={p} label="product shot" />
                </div>
                <div className="img-upload-actions">
                  <input ref={fileRef} type="file" accept="image/*" hidden onChange={onPickImage} />
                  <button className="btn btn-ghost btn-sm" onClick={() => fileRef.current && fileRef.current.click()}>
                    <Icon name="image" size={14} /> {p.image ? 'Replace' : 'Upload'}
                  </button>
                  {p.image ? (
                    <button className="btn btn-ghost btn-sm" onClick={() => set('image', null)}>
                      <Icon name="trash" size={14} /> Remove
                    </button>
                  ) : null}
                </div>
              </div>
            </Field>
          </FormSection>

          <FormSection icon="leaf" title="Formulation & environment"
            desc="Lifecycle data feeds the CO₂ chart and sustainability note.">
            <div className="grid-2">
              <Field label="Total CO₂e" hint="kg"><input className="input mono" type="number" step="0.01"
                value={p.co2Total} onChange={(e) => set('co2Total', Number(e.target.value))} /></Field>
              <Field label="Recycled content" hint="%"><input className="input mono" type="number"
                value={p.recycledContent} onChange={(e) => set('recycledContent', Number(e.target.value))} /></Field>
            </div>
            <Field label="Recyclable packaging">
              <div className="inline-toggle">
                <Toggle checked={p.recyclable} onChange={(v) => set('recyclable', v)} />
                <span>{p.recyclable ? 'Yes — fully recyclable' : 'No'}</span>
              </div>
            </Field>
            <Field label="Sustainability note"><textarea className="textarea" rows={2}
              value={p.sustainNote} onChange={(e) => set('sustainNote', e.target.value)} /></Field>

            <div className="rows-edit">
              <div className="rows-edit-head">
                <span>Ingredients</span>
                <button className="btn btn-ghost btn-xs" onClick={addForm}><Icon name="plus" size={13} /> Add</button>
              </div>
              {p.formulation.map((row, i) => (
                <div className="ing-edit-row" key={i}>
                  <input className="input input-sm" value={row.name} placeholder="Ingredient"
                    onChange={(e) => setForm(i, 'name', e.target.value)} />
                  <input className="input input-sm" value={row.role} placeholder="Role"
                    onChange={(e) => setForm(i, 'role', e.target.value)} />
                  <input className="input input-sm mono pct-in" type="number" value={row.pct}
                    onChange={(e) => setForm(i, 'pct', e.target.value)} />
                  <button className="icon-btn" onClick={() => delForm(i)}><Icon name="x" size={14} /></button>
                </div>
              ))}
            </div>
          </FormSection>

          <FormSection icon="check" title="Usage & disposal" desc="One step per line — becomes the interactive checklist.">
            <Field label="How to use"><textarea className="textarea" rows={5}
              value={p.usage.join('\n')} onChange={(e) => set('usage', e.target.value.split('\n').filter((x) => x.trim()))} /></Field>
          </FormSection>

          <FormSection icon="shield" title="Safety & company" desc="GHS statements and brand background.">
            <Field label="Signal word">
              <select className="input" value={p.signalWord} onChange={(e) => set('signalWord', e.target.value)}>
                <option>Warning</option><option>Danger</option><option>None</option>
              </select>
            </Field>
            <Field label="Hazard statements (H)" hint="one per line"><textarea className="textarea" rows={3}
              value={p.hStatements.join('\n')} onChange={(e) => set('hStatements', e.target.value.split('\n').filter((x) => x.trim()))} /></Field>
            <Field label="Precautionary statements (P)" hint="one per line"><textarea className="textarea" rows={3}
              value={p.pStatements.join('\n')} onChange={(e) => set('pStatements', e.target.value.split('\n').filter((x) => x.trim()))} /></Field>
            <Field label="First aid"><textarea className="textarea" rows={2}
              value={p.firstAid} onChange={(e) => set('firstAid', e.target.value)} /></Field>
            <Field label="Company background"><textarea className="textarea" rows={3}
              value={p.companyDesc} onChange={(e) => set('companyDesc', e.target.value)} /></Field>
            <Field label="Certifications" hint="comma separated"><input className="input"
              value={p.certifications.join(', ')}
              onChange={(e) => set('certifications', e.target.value.split(',').map((x) => x.trim()).filter(Boolean))} /></Field>
          </FormSection>
        </div>

        <aside className="editor-rail">
          <div className="rail-inner">
            <div className="rail-head">
              <span className="rail-eyebrow"><span className="live-dot" /> Live passport</span>
              <span className="rail-hint">Updates as you type</span>
            </div>
            <PhoneFrame>
              <Landing product={p} heroLayout={heroLayout} />
            </PhoneFrame>

            <div className="rail-qr">
              <div className="rail-qr-code"><Qr value={url} size={108} /></div>
              <div className="rail-qr-info">
                <div className="rail-qr-label">Scan-to-view URL</div>
                <div className="rail-qr-url mono">{url}</div>
                <button className="btn btn-primary btn-sm rail-publish" onClick={onPublish}>
                  <Icon name="share" size={14} /> {p.status === 'Published' ? 'Open share page' : 'Publish & share'}
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

Object.assign(window, { Editor });
