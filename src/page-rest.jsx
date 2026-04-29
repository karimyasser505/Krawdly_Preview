/* global React, Icon, Nav, Footer, Stat, LogoWall, Testimonial, CtaStrip */

// ---------- SERVICES ----------
function ServicesPage({ onBookCall }) {
  const services = [
    { i:<Icon.signal/>, t:'Social Media Content', d:'Weekly content calendars, on-site shoots, reels, and review-engine ops.', features:['On-site monthly shoot','Reels + TikTok production','Review-engine ops','Weekly publishing cadence'], price:'from $2,800/mo' },
    { i:<Icon.chart/>, t:'SEO', d:'Local-pack dominance, schema, Google Business Profile, and editorial coverage.', features:['Local pack optimization','Technical SEO audit','GBP management','Editorial link-building'], price:'from $1,800/mo' },
    { i:<Icon.zap/>, t:'Performance Tracking', d:'A live revenue dashboard — every dollar tied back to a campaign.', features:['Live attribution dashboard','Meta + Google ad ops','Weekly insight calls','Custom KPI reporting'], price:'from $2,200/mo' },
    { i:<Icon.spark/>, t:'Consulting', d:'Pricing, positioning, and operations review with senior strategists.', features:['Senior partner-led','Pricing & positioning audit','90-day rollout plan','Quarterly strategy review'], price:'from $4,500 / engagement' },
  ];
  return (
    <div className="page">
      <Nav active="services" onCta={onBookCall}/>
      <section className="pg-hero">
        <div className="container">
          <span className="eyebrow">Services</span>
          <h1>A full marketing engine — <em>operated for you.</em></h1>
          <p className="pg-lede">Pick one, pick all. Every engagement is led by a senior partner and tied back to revenue. No retainer trap, no junior account managers.</p>
        </div>
      </section>
      <section className="svc-list">
        <div className="container">
          {services.map((s, i) => (
            <div key={s.t} className="svc-row">
              <div className="svc-row-tag">0{i+1}</div>
              <div className="svc-row-icon">{s.i}</div>
              <div className="svc-row-body">
                <h2>{s.t}</h2>
                <p>{s.d}</p>
                <ul>{s.features.map(f => <li key={f}><Icon.check/> {f}</li>)}</ul>
              </div>
              <div className="svc-row-side">
                <span className="svc-price">{s.price}</span>
                <span className="svc-price-note">Custom packages available</span>
                <button className="btn btn-primary btn-sm" onClick={onBookCall}>Discuss <Icon.arrow/></button>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="svc-bundle">
        <div className="container svc-bundle-inner">
          <div>
            <span className="eyebrow" style={{color:'var(--accent-ink)'}}>Most popular</span>
            <h2>The Full Stack — everything, one team.</h2>
            <p>Content, SEO, paid, attribution, and a senior strategist on call. One contract, one partner, one P&L number every week.</p>
            <ul>
              <li><Icon.check/> All four service lines</li>
              <li><Icon.check/> Dedicated senior partner</li>
              <li><Icon.check/> Leadflow seat included</li>
              <li><Icon.check/> Weekly P&L review</li>
            </ul>
          </div>
          <div className="svc-bundle-card">
            <span className="svc-price-num">$8,400<small>/mo</small></span>
            <span className="svc-price-note">3-month minimum · cancel anytime after</span>
            <button className="btn btn-accent btn-lg" onClick={onBookCall} style={{width:'100%', marginTop:16}}>Book a strategy call <Icon.arrow/></button>
          </div>
        </div>
      </section>
      <CtaStrip onBookCall={onBookCall}/>
      <Footer/>
    </div>
  );
}

// ---------- INDUSTRIES ----------
function IndustriesPage({ onBookCall }) {
  const others = [
    { t:'Plumbing', d:'Emergency-call funnels, recurring service plans, dispatch integration.', img:'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=600&q=80' },
    { t:'HVAC', d:'Seasonal demand modeling, install + maintenance pipelines.', img:'https://images.unsplash.com/photo-1631545806609-e9d62b6c4f4f?w=600&q=80' },
    { t:'Electrical', d:'Residential and commercial pipelines with permit-aware copy.', img:'https://images.unsplash.com/photo-1565608438257-fac3c27beb36?w=600&q=80' },
    { t:'Landscaping', d:'Seasonal sign-ups, recurring lawn-care contracts.', img:'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=600&q=80' },
    { t:'Cleaning', d:'Repeat residential and commercial booking engines.', img:'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=80' },
    { t:'Home Services (General)', d:'Roofing, painting, remodel, and other home-services trades.', img:'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&q=80' },
  ];
  return (
    <div className="page">
      <Nav active="industries" onCta={onBookCall}/>

      <section className="ind-hero">
        <div className="container ind-hero-grid">
          <div>
            <span className="eyebrow">Primary niche</span>
            <h1>Restaurants <em>first.</em></h1>
            <p>We started in restaurants and we've stayed in restaurants. From neighborhood pizzerias to hospitality groups, we know the unit economics, the seasonality, and the way reservations actually move.</p>
            <ul className="ind-hero-stats">
              <li><strong>47</strong><span>restaurants served</span></li>
              <li><strong>312%</strong><span>avg. revenue lift</span></li>
              <li><strong>$4.2M</strong><span>tracked Q1 revenue</span></li>
            </ul>
            <button className="btn btn-primary btn-lg" onClick={onBookCall}>Talk to a restaurant partner <Icon.arrow/></button>
          </div>
          <div className="photo ind-hero-photo">
            <img alt="" src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80"/>
          </div>
        </div>
      </section>

      <section className="ind-others">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Home services we serve</span>
            <h2>Trade-shop ready. Dispatch-aware. <em>Revenue-tied.</em></h2>
          </div>
          <div className="ind-others-grid">
            {others.map(o => (
              <a key={o.t} href="#" className="ind-card">
                <div className="ind-photo"><img alt="" src={o.img}/></div>
                <div className="ind-body">
                  <h3>{o.t}</h3>
                  <p>{o.d}</p>
                  <span className="ind-link">Case studies <Icon.arrow/></span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <CtaStrip onBookCall={onBookCall}/>
      <Footer/>
    </div>
  );
}

// ---------- ABOUT ----------
function AboutPage({ onBookCall }) {
  const team = [
    { n:'Maya Alvarez', r:'Founding Partner · Strategy', p:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80' },
    { n:'Daniel Park', r:'Partner · Performance', p:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80' },
    { n:'Jordan Kim', r:'Head of Content', p:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80' },
    { n:'Asha Patel', r:'Engineering · Leadflow', p:'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=300&q=80' },
  ];
  return (
    <div className="page">
      <Nav active="about" onCta={onBookCall}/>
      <section className="pg-hero">
        <div className="container about-hero">
          <span className="eyebrow">About</span>
          <h1>We started Krowdly because we got tired of agencies that <em>don't pick up the phone.</em></h1>
          <p className="pg-lede">Founded in 2021 by two operators and a marketer. Built for U.S. restaurants and home-service businesses. Headquartered in Austin, TX — serving clients nationwide.</p>
        </div>
      </section>

      <section className="about-values">
        <div className="container">
          <div className="vals-grid">
            {[
              { n:'01', t:'Senior or it doesn\'t happen', d:'Every account is led by a partner. No junior reps. No agency middlemen.' },
              { n:'02', t:'Tied to revenue, always', d:'If a campaign isn\'t making you money, it\'s not on the roadmap.' },
              { n:'03', t:'Pick up the phone', d:'Average response time on a client call: under 4 hours. Even on Sunday.' },
            ].map(v => (
              <div key={v.n} className="val-card">
                <span className="val-n">{v.n}</span>
                <h3>{v.t}</h3>
                <p>{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-team">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">The team</span>
            <h2>A small team, on the phone.</h2>
          </div>
          <div className="team-grid">
            {team.map(m => (
              <div key={m.n} className="team-card">
                <div className="team-photo" style={{backgroundImage:`url(${m.p})`}}/>
                <strong>{m.n}</strong>
                <span>{m.r}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaStrip onBookCall={onBookCall}/>
      <Footer/>
    </div>
  );
}

// ---------- CONTACT ----------
function ContactPage({ onBookCall }) {
  return (
    <div className="page">
      <Nav active="contact" onCta={onBookCall}/>
      <section className="pg-hero">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1>Let's talk.</h1>
          <p className="pg-lede">Book a call for strategy. Email for everything else. We answer within one business day — usually faster.</p>
        </div>
      </section>

      <section className="contact-body">
        <div className="container contact-grid">
          <div className="contact-info">
            <div className="contact-block">
              <Icon.mail/>
              <div>
                <span>Email</span>
                <strong>hello@krowdly.co</strong>
                <small>Replies within 1 business day · TBD client to confirm</small>
              </div>
            </div>
            <div className="contact-block">
              <Icon.phone/>
              <div>
                <span>Phone</span>
                <strong>(415) 555-0118</strong>
                <small>TBD client to confirm</small>
              </div>
            </div>
            <div className="contact-block">
              <Icon.cal/>
              <div>
                <span>Hours</span>
                <strong>Mon–Fri, 9am–6pm CT</strong>
                <small>TBD client to confirm</small>
              </div>
            </div>
            <div className="contact-block">
              <Icon.pin/>
              <div>
                <span>Headquarters</span>
                <strong>Austin, TX</strong>
                <small>Serving the U.S.</small>
              </div>
            </div>

            <div className="contact-map">
              <div className="contact-map-stripes">
                <span style={{fontFamily:'var(--mono)', fontSize:11, color:'var(--muted)'}}>[ Google Maps embed — optional ]</span>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={e => e.preventDefault()}>
            <h3>Send a message</h3>
            <div className="bf-row">
              <div className="field"><label>Name</label><input className="input" placeholder="Your name"/></div>
              <div className="field"><label>Email</label><input className="input" type="email" placeholder="you@business.com"/></div>
            </div>
            <div className="field"><label>Subject</label><input className="input" placeholder="What's this about?"/></div>
            <div className="field"><label>Message</label><textarea className="textarea" placeholder="Tell us a little about your business and what you'd like to talk about…"/></div>
            <label className="checkbox"><input type="checkbox"/><span>I agree to the <a href="#">Privacy Policy</a>.</span></label>
            <button className="btn btn-primary btn-lg" type="submit">Send message <Icon.arrow/></button>
          </form>
        </div>
      </section>
      <Footer/>
    </div>
  );
}

// ---------- LEGAL TEMPLATE ----------
function LegalPage({ onBookCall, title = 'Privacy Policy' }) {
  return (
    <div className="page">
      <Nav onCta={onBookCall}/>
      <section className="legal">
        <div className="container-narrow">
          <span className="eyebrow">Legal</span>
          <h1>{title}</h1>
          <p className="legal-meta">Last updated April 28, 2026 · v1.0</p>

          <nav className="legal-toc">
            <span>On this page</span>
            <ul>
              <li><a href="#a">1. Information we collect</a></li>
              <li><a href="#b">2. How we use it</a></li>
              <li><a href="#c">3. Your rights (CCPA / GDPR)</a></li>
              <li><a href="#d">4. Cookies & tracking</a></li>
              <li><a href="#e">5. Third-party services</a></li>
              <li><a href="#f">6. Contact</a></li>
            </ul>
          </nav>

          <div className="legal-body">
            <h2 id="a">1. Information we collect</h2>
            <p>When you fill out a form on this site, we collect your name, email address, phone number, and the business type you select. We also collect basic analytics about how you use the site — pages visited, referral source, and approximate location — through Google Analytics 4 and the Meta Pixel.</p>
            <p>This is placeholder copy. The final document will be reviewed by a U.S.-licensed attorney before launch.</p>

            <h2 id="b">2. How we use it</h2>
            <p>We use your contact information to reach out about your inquiry, send a Google Calendar invite for a scheduled meeting, and — if you've opted in — to send occasional marketing emails. You can unsubscribe at any time.</p>

            <h2 id="c">3. Your rights (CCPA / GDPR)</h2>
            <p>If you reside in California or the European Union, you have the right to access, correct, delete, or port the personal information we hold about you. To exercise these rights, email us at hello@krowdly.co.</p>

            <h2 id="d">4. Cookies & tracking</h2>
            <p>We use cookies for analytics and ad-conversion tracking. On your first visit, you'll see a consent banner — you can decline non-essential cookies and still use the site. See our Cookie Policy for the full list.</p>

            <h2 id="e">5. Third-party services</h2>
            <p>We share data, where strictly necessary, with: Google (Calendar + Analytics), Meta (Pixel + CAPI), Cal.com or Calendly (booking), and our CRM (TBD). Each provider's privacy practices are governed by their own policies.</p>

            <h2 id="f">6. Contact</h2>
            <p>Questions about this policy? Email <a href="#">hello@krowdly.co</a> or write to us at our Austin headquarters. We answer within one business day.</p>
          </div>

          <aside className="legal-related">
            <span>Related</span>
            <a href="#">Terms of Service →</a>
            <a href="#">Cookie Policy →</a>
            <a href="#">Disclaimer →</a>
            <a href="#">CCPA Notice →</a>
          </aside>
        </div>
      </section>
      <Footer/>
    </div>
  );
}

Object.assign(window, { ServicesPage, IndustriesPage, AboutPage, ContactPage, LegalPage });
