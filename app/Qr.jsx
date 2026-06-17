// app/Qr.jsx — live QR code (qrcodejs) + phone frame wrapper
function Qr({ value, size = 200, dark = '#0a0b0d', light = '#ffffff' }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || !window.QRCode) return;
    el.innerHTML = '';
    try {
      new window.QRCode(el, {
        text: value || 'https://sonax.com',
        width: size,
        height: size,
        colorDark: dark,
        colorLight: light,
        correctLevel: window.QRCode.CorrectLevel.M,
      });
      // qrcodejs renders both a <canvas> and an <img>; keep one clean element.
      const img = el.querySelector('img');
      if (img) {
        img.style.display = 'block';
        img.style.width = size + 'px';
        img.style.height = size + 'px';
      }
      const cv = el.querySelector('canvas');
      if (cv && img) cv.style.display = 'none';
    } catch (e) {}
  }, [value, size, dark, light]);
  return <div className="qr-canvas" ref={ref} style={{ width: size, height: size }} />;
}

// Phone frame containing scrollable content (the mobile passport).
function PhoneFrame({ children, scale = 1, label }) {
  return (
    <div className="phone-wrap" style={{ '--phone-scale': scale }}>
      <div className="phone">
        <div className="phone-notch" />
        <div className="phone-screen">{children}</div>
      </div>
      {label ? <div className="phone-label">{label}</div> : null}
    </div>
  );
}

Object.assign(window, { Qr, PhoneFrame });
