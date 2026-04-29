/* global React, Icon, KrLogo, BookingForm */

// ---------- LANDING PAGE (ads, no nav) ----------
function LandingPage({ demoState = 'default' }) {
  return (
    <div className="page lp-page">
      <header className="lp-mini">
        <div className="container lp-mini-inner">
          <KrLogo size={18} />
          <div className="lp-mini-trust">
            <span><Icon.shield /> SSL secure</span>
            <span><Icon.cal /> Real calendar booking</span>
            <span className="lp-mini-phone">Call: <strong>(415) 555-0118</strong></span>
          </div>
        </div>
      </header>

      <section className="lp-hero">
        <div className="container lp-hero-grid">
          <div className="lp-hero-copy">
            <span className="tag lp-tag">★★★★★ 4.9 · 87 verified clients</span>
            <h1>The marketing engine your <em>restaurant</em> deserves.</h1>
            <p className="lp-lede">
              Get a no-pitch, 30-minute strategy call with a senior Krowdly partner. We'll diagnose your funnel, project your numbers, and only continue if the math works.
            </p>
            <ul className="lp-bullets">
              <li><Icon.check/> Live audit of your reviews, ads, and reservation flow</li>
              <li><Icon.check/> Custom revenue projection — built on the call</li>
              <li><Icon.check/> No deck, no junior reps, no obligation</li>
            </ul>

            <div className="lp-proof">
              <div className="lp-proof-stack">
                <span className="lp-proof-photos">
                  {[
                    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80',
                    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80',
                    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80',
                    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80',
                  ].map((src,i) => <span key={i} style={{backgroundImage:`url(${src})`}}/>)}
                </span>
                <div>
                  <strong>312% avg. revenue lift</strong>
                  <span>across 47 restaurants in year one</span>
                </div>
              </div>
            </div>
          </div>

          <aside className="lp-form-card">
            <div className="lp-form-head">
              <span className="eyebrow" style={{color:'var(--accent-ink)'}}>Step 1 of 2 · ~30 sec</span>
              <h2>Book a free strategy call</h2>
              <p>Then pick your time on the next step.</p>
            </div>
            <BookingForm demoState={demoState} />
          </aside>
        </div>
      </section>

      <section className="lp-marquee">
        <div className="container">
          <div className="logo-wall">
            <span style={{fontSize:11, fontFamily:'var(--mono)', color:'var(--muted)', letterSpacing:'0.12em', textTransform:'uppercase'}}>As featured in</span>
            <span className="logo-mark">EATER</span>
            <span className="logo-mark">Bon Appétit</span>
            <span className="logo-mark">Restaurant Dive</span>
            <span className="logo-mark">Modern Restaurant Mgmt</span>
          </div>
        </div>
      </section>

      <section className="lp-how">
        <div className="container">
          <h2 className="lp-h2">Three steps. Zero pressure.</h2>
          <div className="lp-how-grid">
            {[
              { n:'01', t:'Tell us about your business', d:'Five fields. Less than a minute.' },
              { n:'02', t:'Pick a 30-min slot', d:'Real calendar — your call lands on a senior partner\'s schedule.' },
              { n:'03', t:'Get a custom revenue projection', d:'Live on the call. Take it to your books, take it elsewhere — your call.' },
            ].map(s => (
              <div key={s.n} className="lp-step">
                <span className="lp-step-n">{s.n}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-social">
        <div className="container lp-social-inner">
          <figure className="quote lp-big-quote">
            <div className="quote-stars">{[...Array(5)].map((_,i)=><Icon.star key={i}/>)}</div>
            <blockquote>"They didn't pitch us a strategy — they pitched us a P&L outcome. Six months later, we're up 38% on weeknight covers. The Krowdly call paid for itself before we hired them."</blockquote>
            <figcaption>
              <span className="quote-avatar" style={{backgroundImage:'url(https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80)'}}/>
              <div>
                <strong>Daniel Park</strong>
                <span>Owner · Blue Oak Table, San Francisco</span>
              </div>
            </figcaption>
          </figure>
          <div className="lp-social-side">
            <Stat n="312%" label="Avg revenue lift" sub="year one"/>
            <Stat n="< 60s" label="Lead response time" sub="vs. 47-min industry avg"/>
            <Stat n="$4.2M" label="Tracked client revenue" sub="Q1 2026"/>
          </div>
        </div>
      </section>

      <section className="lp-faq">
        <div className="container-narrow">
          <h2 className="lp-h2 center">Common questions</h2>
          <div className="faq-list">
            {[
              ['Is this really free?', "Yes. The 30-minute call is no-cost and no-obligation. We'll only suggest working together if we believe we'll make you money."],
              ['Do you work with my industry?', "We specialize in restaurants and U.S. home services — landscaping, plumbing, electrical, HVAC, cleaning. If we're not a fit, we'll say so on the call."],
              ['What happens after I submit the form?', 'A real calendar widget loads inline — no redirect. You pick a slot, we send a Google Calendar invite immediately.'],
              ["What's the call like?", "30 minutes. Camera optional. We diagnose your funnel live and walk through the math. No deck."],
            ].map(([q,a]) => (
              <details key={q} className="faq-item">
                <summary>{q}<span className="faq-plus">+</span></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-final-cta">
        <div className="container lp-final-inner">
          <h2>Ready in 30 seconds.</h2>
          <button className="btn btn-accent btn-lg" onClick={() => document.querySelector('.lp-form-card')?.scrollIntoView({block:'start'})}>
            Book my free strategy call <Icon.arrow />
          </button>
        </div>
      </section>

      <footer className="lp-foot">
        <div className="container lp-foot-inner">
          <KrLogo size={16}/>
          <span>© 2025 Krowdly. All rights reserved.</span>
          <div>
            <a href="#">Privacy</a><a href="#">Terms</a><a href="#">Cookies</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

Object.assign(window, { LandingPage });
