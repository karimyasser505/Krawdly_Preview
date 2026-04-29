/* global React */
const { useState } = React;

// ---------- Logo ----------
function KrLogo({ size = 20, color }) {
  return (
    <span className="kr-logo" style={{ fontSize: size, color: color || 'inherit' }}>
      <span className="dot" />krowdly
    </span>
  );
}

// ---------- Icons (minimal stroke) ----------
const Icon = {
  arrow: (p) => (
    <svg className="arrow" viewBox="0 0 14 14" fill="none" {...p}>
      <path d="M2.5 7h9M8 3.5L11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  check: (p) => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" {...p}>
      <path d="M2 7.5l3 3 7-7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  star: (p) => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" {...p}>
      <path d="M7 1l1.85 3.95L13 5.6l-3 3.05.75 4.35L7 10.95 3.25 13 4 8.65 1 5.6l4.15-.65L7 1z"/>
    </svg>
  ),
  alert: (p) => (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" {...p}>
      <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M6 3.5v3M6 8.2v.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  close: (p) => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" {...p}>
      <path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  ),
  menu: (p) => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" {...p}>
      <path d="M3 6h14M3 14h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  ),
  external: (p) => (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" {...p}>
      <path d="M4 2h6v6M10 2L4.5 7.5M4 6v4H1V4h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  phone: (p) => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" {...p}>
      <path d="M2 3.5C2 2.7 2.7 2 3.5 2h1.7l1 2.5L4.7 5.7c.6 1.4 1.7 2.5 3.1 3.1l1.2-1.5L11.5 8.3v1.7c0 .8-.7 1.5-1.5 1.5C5.6 11.5 2 7.9 2 3.5z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
    </svg>
  ),
  mail: (p) => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" {...p}>
      <rect x="1.5" y="3" width="11" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M2 4l5 4 5-4" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
    </svg>
  ),
  pin: (p) => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" {...p}>
      <path d="M7 12.5C9.5 9.5 11 7.5 11 5.5a4 4 0 10-8 0c0 2 1.5 4 4 7z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
      <circle cx="7" cy="5.5" r="1.4" stroke="currentColor" strokeWidth="1.4"/>
    </svg>
  ),
  spark: (p) => (
    <svg viewBox="0 0 16 16" fill="none" {...p}>
      <path d="M8 1.5l1.4 4.1 4.1 1.4-4.1 1.4L8 12.5l-1.4-4.1L2.5 7l4.1-1.4L8 1.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
    </svg>
  ),
  shield: (p) => (
    <svg viewBox="0 0 16 16" fill="none" {...p}>
      <path d="M8 1.5L2.5 3.5v4c0 3.5 2.5 6 5.5 7 3-1 5.5-3.5 5.5-7v-4L8 1.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
      <path d="M5.5 8l2 2 3-3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  zap: (p) => (
    <svg viewBox="0 0 16 16" fill="none" {...p}>
      <path d="M9 1.5L3.5 9h4L7 14.5 12.5 7h-4L9 1.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
    </svg>
  ),
  chart: (p) => (
    <svg viewBox="0 0 16 16" fill="none" {...p}>
      <path d="M2 13h12M3.5 11V8M6.5 11V5.5M9.5 11V7M12.5 11V3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
  signal: (p) => (
    <svg viewBox="0 0 16 16" fill="none" {...p}>
      <path d="M3 11V8M6 11V6M9 11V4M12 11V2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  filter: (p) => (
    <svg viewBox="0 0 16 16" fill="none" {...p}>
      <path d="M2 4h12M4 8h8M6 12h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  user: (p) => (
    <svg viewBox="0 0 16 16" fill="none" {...p}>
      <circle cx="8" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M3 13.5c1-2.5 3-3.5 5-3.5s4 1 5 3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
  cal: (p) => (
    <svg viewBox="0 0 16 16" fill="none" {...p}>
      <rect x="2" y="3" width="12" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M2 6h12M5 1.5v3M11 1.5v3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
  ig: (p) => (
    <svg viewBox="0 0 16 16" fill="none" {...p}>
      <rect x="2" y="2" width="12" height="12" rx="3" stroke="currentColor" strokeWidth="1.3"/>
      <circle cx="8" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.3"/>
      <circle cx="11.5" cy="4.5" r="0.6" fill="currentColor"/>
    </svg>
  ),
  li: (p) => (
    <svg viewBox="0 0 16 16" fill="currentColor" {...p}>
      <path d="M3 6h2v8H3V6zm1-3.5a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4zM7 6h2v1.2c.4-.7 1.3-1.3 2.5-1.3 2 0 2.5 1.3 2.5 3V14h-2v-4c0-1-.3-1.7-1.3-1.7s-1.7.7-1.7 1.7V14H7V6z"/>
    </svg>
  ),
  fb: (p) => (
    <svg viewBox="0 0 16 16" fill="currentColor" {...p}>
      <path d="M9 14V8.5h2L11.3 6.5H9V5.2c0-.6.2-1 1-1h1.3v-2C11 2.1 10.4 2 9.6 2 7.9 2 7 3 7 4.9V6.5H5v2h2V14h2z"/>
    </svg>
  ),
  x: (p) => (
    <svg viewBox="0 0 16 16" fill="currentColor" {...p}>
      <path d="M11.5 2h2L9.3 7l5 7h-3.8L7.5 9.7 4 14H2l4.5-5.4L1.7 2h3.8l2.7 3.8L11.5 2z"/>
    </svg>
  ),
};

// ---------- Top Nav ----------
function Nav({ active = 'home', onCta }) {
  const links = [
    { id: 'services', label: 'Services' },
    { id: 'industries', label: 'Industries' },
    { id: 'leadflow', label: 'Leadflow' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  return (
    <>
      {/* Desktop nav — hidden via CSS on mobile */}
      <header className="kr-nav">
        <div className="container kr-nav-inner">
          <a href="#home"><KrLogo size={20} /></a>
          <nav className="kr-nav-links">
            {links.map(l => (
              <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'is-active' : ''}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="kr-nav-cta">
            <a href="#home" className="kr-nav-quiet">Sign in</a>
            <button className="btn btn-primary btn-sm" onClick={onCta}>
              Book a call <Icon.arrow />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile nav bar — shown via CSS on mobile */}
      <header className="kr-nav-mobile">
        <a href="#home"><KrLogo size={18} /></a>
        <button className="kr-burger" aria-label="Open menu" onClick={() => setDrawerOpen(true)}>
          <Icon.menu />
        </button>
      </header>

      {/* Mobile drawer overlay */}
      {drawerOpen && (
        <div style={{position:'fixed',inset:0,zIndex:200}}>
          <MobileDrawer onClose={() => setDrawerOpen(false)} onCta={() => { setDrawerOpen(false); onCta && onCta(); }} />
        </div>
      )}
    </>
  );
}

// ---------- Mobile Drawer ----------
function MobileDrawer({ onClose, onCta }) {
  const links = [
    { label: 'Services', href: '#services' },
    { label: 'Industries', href: '#industries' },
    { label: 'Leadflow', href: '#leadflow' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];
  return (
    <div className="kr-drawer">
      <div className="kr-drawer-top">
        <KrLogo size={16} />
        <button className="kr-drawer-close" aria-label="Close" onClick={onClose}><Icon.close /></button>
      </div>
      <nav className="kr-drawer-links">
        {links.map((l, i) => (
          <a key={l.label} href={l.href} style={{ animationDelay: `${i * 40}ms` }} onClick={onClose}>
            <span>{l.label}</span>
            <Icon.arrow style={{ opacity: 0.3 }} />
          </a>
        ))}
      </nav>
      <div className="kr-drawer-cta">
        <button className="btn btn-primary" style={{ width: '100%' }} onClick={onCta}>
          Book a call <Icon.arrow />
        </button>
        <p className="kr-drawer-note">hello@krowdly.co · (415) 555-0118</p>
      </div>
    </div>
  );
}

// ---------- Footer ----------
function Footer() {
  return (
    <footer className="kr-foot">
      <div className="container kr-foot-inner">
        <div className="kr-foot-top">
          <div className="kr-foot-brand">
            <KrLogo size={22} />
            <p>Marketing that fills tables — and trucks.<br/>Built for restaurants & home services.</p>
            <form className="kr-news" onSubmit={e => e.preventDefault()}>
              <input className="input" placeholder="hello@yourbiz.com" aria-label="Email"/>
              <button className="btn btn-primary btn-sm" type="submit">Get the newsletter</button>
            </form>
          </div>
          <div className="kr-foot-cols">
            <div>
              <h5>Agency</h5>
              <ul><li><a href="#services">Services</a></li><li><a href="#industries">Industries</a></li><li><a href="#about">About</a></li><li><a href="#contact">Contact</a></li></ul>
            </div>
            <div>
              <h5>Product</h5>
              <ul><li><a href="#leadflow">Leadflow</a></li><li><a href="#leadflow">Demo</a></li><li><a href="#leadflow">Pricing</a></li><li><a href="#leadflow">Changelog</a></li></ul>
            </div>
            <div>
              <h5>Legal</h5>
              <ul><li><a href="#privacy">Privacy</a></li><li><a href="#terms">Terms</a></li><li><a href="#cookies">Cookies</a></li><li><a href="#disclaimer">Disclaimer</a></li></ul>
            </div>
          </div>
        </div>
        <div className="kr-foot-bot">
          <span>© 2025 Krowdly. All rights reserved.</span>
          <div className="kr-social">
            <a href="#" aria-label="Instagram"><Icon.ig /></a>
            <a href="#" aria-label="LinkedIn"><Icon.li /></a>
            <a href="#" aria-label="Facebook"><Icon.fb /></a>
            <a href="#" aria-label="X"><Icon.x /></a>
          </div>
          <span className="kr-foot-hq">Made in Austin, TX · Serving the U.S.</span>
        </div>
      </div>
    </footer>
  );
}

// expose
Object.assign(window, { KrLogo, Icon, Nav, Footer, MobileDrawer });
