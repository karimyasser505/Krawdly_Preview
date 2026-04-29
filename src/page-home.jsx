/* global React, Icon, Nav, Footer, KrLogo, BookingForm */
const { useState: useStateP } = React;

// ---------- Reusable bits ----------
function Stat({ n, label, sub }) {
  return (
    <div className="stat">
      <div className="stat-n">{n}</div>
      <div className="stat-label">{label}</div>
      {sub && <div className="stat-sub">{sub}</div>}
    </div>
  );
}

function LogoWall({ compact }) {
  const logos = ['BLUE OAK', 'taqueria sol', 'NORTH FORK', 'pier 9', 'Verde + Co.', 'GREENMAN HVAC', 'Ridgeline Plumbing', 'CASA & CO'];
  return (
    <div className={`logo-wall ${compact ? 'compact' : ''}`}>
      {logos.map(l => <span key={l} className="logo-mark">{l}</span>)}
    </div>
  );
}

function Testimonial({ quote, name, role, photo }) {
  return (
    <figure className="quote">
      <div className="quote-stars">{[...Array(5)].map((_,i) => <Icon.star key={i} />)}</div>
      <blockquote>{quote}</blockquote>
      <figcaption>
        <span className="quote-avatar" style={{ backgroundImage: `url(${photo})` }} />
        <div>
          <strong>{name}</strong>
          <span>{role}</span>
        </div>
      </figcaption>
    </figure>
  );
}

// ---------- HOME ----------
function HomePage({ onOpenDemo, onBookCall }) {
  return (
    <div className="page">
      <Nav active="home" onCta={onBookCall} />

      {/* HERO */}
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div className="home-hero-copy">
            <span className="eyebrow">Marketing agency · est. 2021</span>
            <h1>
              We fill <em>tables</em>, <br/>
              and book <em>trucks</em>.
            </h1>
            <p className="lede">
              Krowdly is a results-driven marketing agency for U.S. restaurants and home-service
              businesses. We turn paid ads, content, and SEO into the only metric that matters —
              revenue on your books.
            </p>
            <div className="home-hero-cta">
              <button className="btn btn-primary btn-lg" onClick={onBookCall}>Book a strategy call <Icon.arrow /></button>
              <button className="btn btn-ghost btn-lg" onClick={onOpenDemo}>See Leadflow demo</button>
            </div>
            <div className="home-hero-meta">
              <div><strong>4.9</strong> <span>· 87 client reviews</span></div>
              <div className="dot-sep" />
              <div><Icon.shield style={{width:14,height:14}}/> <span>Money-back · first 30 days</span></div>
            </div>
          </div>

          <div className="home-hero-art">
            <div className="photo home-hero-photo">
              <img alt="" src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=900&q=80" />
            </div>
            <div className="home-hero-card metric-card">
              <span className="metric-eyebrow"><span className="live-dot" /> live · last 90 days</span>
              <div className="metric-big">
                <span>3.4×</span>
                <small>more reservations</small>
              </div>
              <div className="metric-line">
                <svg viewBox="0 0 200 60" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0" stopColor="oklch(0.68 0.14 55)" stopOpacity="0.4"/>
                      <stop offset="1" stopColor="oklch(0.68 0.14 55)" stopOpacity="0"/>
                    </linearGradient>
                  </defs>
                  <path d="M0,50 L20,46 L40,42 L60,38 L80,30 L100,32 L120,22 L140,18 L160,10 L180,8 L200,4 L200,60 L0,60 Z" fill="url(#g1)" />
                  <path d="M0,50 L20,46 L40,42 L60,38 L80,30 L100,32 L120,22 L140,18 L160,10 L180,8 L200,4" fill="none" stroke="oklch(0.42 0.13 50)" strokeWidth="1.5" />
                </svg>
              </div>
              <div className="metric-foot">
                <span>Blue Oak Table · SF</span>
                <span className="metric-up">▲ 241%</span>
              </div>
            </div>
            <div className="home-hero-card review-card">
              <div className="quote-stars" style={{marginBottom:6}}>{[...Array(5)].map((_,i) => <Icon.star key={i} />)}</div>
              <p>"Booked solid through August. We've never had a Tuesday like this."</p>
              <span>— Daniel Park, Owner</span>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="home-marquee">
            <span>Trusted by</span>
            <LogoWall compact />
          </div>
        </div>
      </section>

      {/* INDUSTRIES STRIP */}
      <section className="home-industries">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Industries we know cold</span>
            <h2>We don't take every client. We take the right ones.</h2>
          </div>
          <div className="ind-grid">
            {[
              { t: 'Restaurants', s: 'Reservations, foot traffic, delivery margins.', tag: 'Primary niche', img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80' },
              { t: 'Plumbing', s: 'Emergency calls, recurring service plans.', img: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=600&q=80' },
              { t: 'HVAC', s: 'Seasonal demand, install + maintenance.', img: 'https://images.unsplash.com/photo-1631545806609-e9d62b6c4f4f?w=600&q=80' },
              { t: 'Electrical', s: 'Residential + commercial pipelines.', img: 'https://images.unsplash.com/photo-1565608438257-fac3c27beb36?w=600&q=80' },
              { t: 'Landscaping', s: 'Lawn care contracts, seasonal sign-ups.', img: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=600&q=80' },
              { t: 'Cleaning', s: 'Repeat residential and commercial bookings.', img: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=80' },
            ].map((i, idx) => (
              <a key={i.t} href="#" className={`ind-card ${idx === 0 ? 'is-feat' : ''}`}>
                <div className="ind-photo"><img alt="" src={i.img}/></div>
                <div className="ind-body">
                  {i.tag && <span className="tag" style={{background:'var(--accent-soft)', borderColor:'transparent', color:'var(--accent-ink)'}}>{i.tag}</span>}
                  <h3>{i.t}</h3>
                  <p>{i.s}</p>
                  <span className="ind-link">Case studies <Icon.arrow /></span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="home-services">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What we do</span>
            <h2>A full marketing engine, <em>operated for you.</em></h2>
            <p className="section-lede">No retainer trap, no junior account managers. Senior strategy, hands-on execution, and a single point of contact.</p>
          </div>
          <div className="svc-grid">
            {[
              { i: <Icon.signal/>, t: 'Social Media Content', d: 'Weekly content calendars, on-site shoots, reels, and review-engine ops.', tag: '01' },
              { i: <Icon.chart/>, t: 'SEO', d: 'Local-pack dominance, schema, Google Business Profile, and editorial coverage.', tag: '02' },
              { i: <Icon.zap/>, t: 'Performance Tracking', d: 'A live revenue dashboard — every dollar tied back to a campaign.', tag: '03' },
              { i: <Icon.spark/>, t: 'Consulting', d: 'Pricing, positioning, and operations review with senior strategists.', tag: '04' },
            ].map(s => (
              <a key={s.t} href="#" className="svc-card">
                <div className="svc-tag">{s.tag}</div>
                <div className="svc-icon">{s.i}</div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
                <span className="svc-link">Learn more <Icon.arrow /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* LEADFLOW TEASER */}
      <section className="home-lf">
        <div className="container home-lf-grid">
          <div className="home-lf-copy">
            <span className="eyebrow" style={{ color: 'var(--sage)' }}>The Krowdly product</span>
            <h2>Meet <span className="lf-mark">Leadflow</span> — the inbox for every lead you get.</h2>
            <p>Calls, forms, DMs, reviews, OpenTable, Yelp, Angi — Leadflow pulls every customer signal into one queue, scored and ready to close.</p>
            <ul className="lf-bullets">
              <li><Icon.check/> Unified inbox · 14+ sources</li>
              <li><Icon.check/> Auto-reply in &lt; 60s</li>
              <li><Icon.check/> Revenue attribution per lead</li>
            </ul>
            <div style={{ display: 'flex', gap: 12 }}>
              <button className="btn btn-primary" onClick={onOpenDemo}>Book a demo <Icon.arrow /></button>
              <a href="#leadflow" className="btn btn-ghost">Tour the product</a>
            </div>
          </div>
          <LeadflowMockup />
        </div>
      </section>

      {/* PROOF — stats */}
      <section className="home-stats">
        <div className="container">
          <div className="stat-row">
            <Stat n="312%" label="Avg. revenue lift" sub="across 47 restaurants in year one" />
            <Stat n="< 60s" label="Lead response time" sub="vs. industry avg of 47 minutes" />
            <Stat n="$4.2M" label="Tracked client revenue" sub="attributed Q1 2026" />
            <Stat n="4.9" label="Client satisfaction" sub="87 verified reviews" />
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="home-quotes">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Word of mouth</span>
            <h2>Operators talk. We listen.</h2>
          </div>
          <div className="quote-grid">
            <Testimonial
              quote="They didn't pitch us a strategy — they pitched us a P&L outcome. Six months later, we're up 38% on weeknight covers."
              name="Daniel Park" role="Owner, Blue Oak Table · SF"
              photo="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80"
            />
            <Testimonial
              quote="Krowdly is the first agency that actually picks up the phone. And the only one that's tied their work to my dispatch board."
              name="Janelle Reyes" role="GM, Ridgeline Plumbing · Austin"
              photo="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80"
            />
            <Testimonial
              quote="We replaced three vendors with one team. Their consulting work alone paid for the year."
              name="Marcus Chen" role="Founder, North Fork · NYC"
              photo="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80"
            />
          </div>
          <LogoWall />
        </div>
      </section>

      {/* CASE STUDY (before/after) */}
      <section className="home-case">
        <div className="container home-case-inner">
          <div className="home-case-meta">
            <span className="eyebrow">Case study · 04</span>
            <h2>Blue Oak Table went from 38% capacity to a 6-week waitlist.</h2>
            <p>How we rebuilt their reservation engine, reviews, and weeknight ad strategy in one quarter.</p>
            <a href="#" className="btn-link">Read the case study <Icon.arrow /></a>
          </div>
          <div className="home-case-ba">
            <div className="ba">
              <span className="ba-tag">Before</span>
              <div className="ba-num">38%</div>
              <span>weeknight capacity</span>
            </div>
            <Icon.arrow style={{ width: 28, height: 28, color: 'var(--muted)' }}/>
            <div className="ba is-after">
              <span className="ba-tag">After</span>
              <div className="ba-num">96%</div>
              <span>6-wk waitlist</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <CtaStrip onBookCall={onBookCall} />
      <Footer />
    </div>
  );
}

function LeadflowMockup() {
  return (
    <div className="lf-app">
      <div className="lf-app-top">
        <div className="lf-app-traffic">
          <span/><span/><span/>
        </div>
        <span className="lf-app-url">leadflow.app/inbox</span>
      </div>
      <div className="lf-app-body">
        <aside className="lf-side">
          <div className="lf-side-section">
            <span className="lf-side-h">Inbox</span>
            <ul>
              <li className="is-on"><span className="bullet" style={{background:'var(--accent)'}}/> All leads <em>342</em></li>
              <li><span className="bullet" style={{background:'var(--sage)'}}/> Hot <em>14</em></li>
              <li><span className="bullet" style={{background:'var(--muted-2)'}}/> Booked <em>89</em></li>
            </ul>
          </div>
          <div className="lf-side-section">
            <span className="lf-side-h">Sources</span>
            <ul>
              <li>Google Ads</li>
              <li>Meta</li>
              <li>OpenTable</li>
              <li>Website form</li>
            </ul>
          </div>
        </aside>
        <main className="lf-main">
          <div className="lf-main-head">
            <strong>All leads</strong>
            <span><Icon.filter/> Filter</span>
          </div>
          {[
            { t:'Lauren Choi', s:'Birthday — party of 8', src:'OpenTable', tag:'Hot', val:'$420' },
            { t:'Marco Fields', s:'Patio reservation, Fri', src:'Google Ads', tag:'New', val:'$180' },
            { t:'Aisha B.', s:'Anniversary, Sat 7pm', src:'Meta', tag:'Hot', val:'$340' },
            { t:'Pat Donnelly', s:'Wants to book private', src:'Form', tag:'New', val:'$1,200' },
          ].map((l, i) => (
            <div key={i} className={`lf-row ${i === 0 ? 'is-on' : ''}`}>
              <div className="lf-avatar">{l.t.split(' ').map(s=>s[0]).join('')}</div>
              <div className="lf-row-body">
                <div className="lf-row-top"><strong>{l.t}</strong> <span className="lf-src">· {l.src}</span></div>
                <span>{l.s}</span>
              </div>
              <span className={`lf-pill ${l.tag === 'Hot' ? 'hot':''}`}>{l.tag}</span>
              <span className="lf-val">{l.val}</span>
            </div>
          ))}
        </main>
      </div>
    </div>
  );
}

function CtaStrip({ onBookCall }) {
  return (
    <section className="cta-strip">
      <div className="container cta-strip-inner">
        <div>
          <h2>Ready to fill the room?</h2>
          <p>30-minute strategy call. No deck, no pitch — we'll diagnose your funnel live.</p>
        </div>
        <button className="btn btn-accent btn-lg" onClick={onBookCall}>Book a free call <Icon.arrow /></button>
      </div>
    </section>
  );
}

Object.assign(window, { HomePage, LogoWall, Testimonial, Stat, LeadflowMockup, CtaStrip });
