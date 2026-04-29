/* global React, Icon, Nav, Footer, BookingForm, LeadflowMockup, CtaStrip, Testimonial, Stat, LogoWall */
const { useState: useLF } = React;

// ---------- LEADFLOW page ----------
function LeadflowPage({ onOpenDemo, onBookCall }) {
  return (
    <div className="page">
      <Nav active="leadflow" onCta={onBookCall} />

      <section className="lf-hero">
        <div className="container lf-hero-grid">
          <div className="lf-hero-copy">
            <span className="tag" style={{background:'var(--sage-soft)', color:'var(--sage)', borderColor:'transparent'}}>● Krowdly product · v2.4</span>
            <h1>Every lead. <em>One inbox.</em><br/>Closed faster.</h1>
            <p className="lede">Leadflow unifies calls, forms, OpenTable, Yelp, Angi, Meta, and Google into a single ranked queue — with auto-replies, ownership, and revenue attribution baked in.</p>
            <div className="lf-hero-cta">
              <button className="btn btn-primary btn-lg" onClick={onOpenDemo}>Book a demo <Icon.arrow/></button>
              <a href="#" className="btn btn-ghost btn-lg">See it in 60 seconds</a>
            </div>
            <div className="lf-hero-meta">
              <span><Icon.check/> 14-day free trial</span>
              <span><Icon.check/> No card required</span>
              <span><Icon.check/> Migrate in 1 day</span>
            </div>
          </div>
          <div className="lf-hero-art"><LeadflowMockup /></div>
        </div>
      </section>

      <section className="lf-features">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Built for the way operators actually work</span>
            <h2>The product that turns chaos into <em>covers</em>.</h2>
          </div>
          <div className="lf-feat-grid">
            {[
              { i:<Icon.signal/>, t:'Unified inbox', d:'14+ sources merge into one ranked queue. Hot leads bubble to the top automatically.' },
              { i:<Icon.zap/>, t:'Auto-reply in <60s', d:'Templated, AI-personalized replies fire the moment a lead lands. SMS + email.' },
              { i:<Icon.chart/>, t:'Revenue attribution', d:'Every booking ties back to its source. Know exactly which channel pays.' },
              { i:<Icon.user/>, t:'Round-robin ownership', d:'Auto-assign to a host or dispatcher with SLA timers and re-route on no-touch.' },
              { i:<Icon.shield/>, t:'Review engine', d:'Auto-request reviews post-service. Filter, route, and respond from the same queue.' },
              { i:<Icon.cal/>, t:'Calendar sync', d:'Two-way sync with Google, OpenTable, Resy, and your dispatch board.' },
            ].map(f => (
              <div key={f.t} className="lf-feat">
                <div className="lf-feat-icon">{f.i}</div>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lf-how">
        <div className="container lf-how-inner">
          <div>
            <span className="eyebrow">How it works</span>
            <h2>Three steps. Live in one day.</h2>
            <ol className="lf-steps">
              <li><strong>01 · Connect your sources.</strong> One-click integrations for the 14 channels we support out of the box. Custom webhooks for the rest.</li>
              <li><strong>02 · Set your rules.</strong> Auto-reply templates, ownership, SLA timers, and routing — point-and-click.</li>
              <li><strong>03 · Watch the queue.</strong> Hot leads first. Closed leads tied back to revenue. That's it.</li>
            </ol>
            <button className="btn btn-primary" onClick={onOpenDemo}>Book a 20-min demo <Icon.arrow/></button>
          </div>
          <div className="lf-pricing">
            <div className="lf-price-head">
              <span className="eyebrow" style={{color:'var(--accent-ink)'}}>Starter</span>
              <div className="lf-price">
                <span className="lf-price-num">$249</span>
                <span className="lf-price-per">/ month</span>
              </div>
              <p>Up to 1,000 leads/mo. All channels. No setup fees.</p>
            </div>
            <ul>
              <li><Icon.check/> All 14 source integrations</li>
              <li><Icon.check/> Auto-reply (SMS + email)</li>
              <li><Icon.check/> Live revenue dashboard</li>
              <li><Icon.check/> Up to 5 seats</li>
              <li><Icon.check/> Email & chat support</li>
            </ul>
            <button className="btn btn-accent btn-lg" onClick={onOpenDemo} style={{width:'100%'}}>Start free trial <Icon.arrow/></button>
            <span className="lf-price-foot">No card required · cancel any time</span>
          </div>
        </div>
      </section>

      <section className="lf-quote">
        <div className="container">
          <Testimonial
            quote="Leadflow replaced our voicemail box, our spreadsheet, and two part-time hosts. We respond to every lead in under a minute now."
            name="Janelle Reyes" role="GM, Ridgeline Plumbing · Austin"
            photo="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80"
          />
        </div>
      </section>

      <CtaStrip onBookCall={onOpenDemo} />
      <Footer />
    </div>
  );
}

// ---------- BOOK A DEMO MODAL ----------
function DemoModal({ open, onClose, demoState = 'default' }) {
  if (!open) return null;
  return (
    <div className="dm-overlay" onClick={onClose}>
      <div className="dm-card" onClick={e => e.stopPropagation()}>
        <button className="dm-close" onClick={onClose} aria-label="Close"><Icon.close/></button>
        <div className="dm-grid">
          <aside className="dm-side">
            <span className="tag" style={{background:'rgba(255,252,245,0.08)', color:'rgba(255,252,245,0.7)', borderColor:'rgba(255,252,245,0.12)'}}>Leadflow demo</span>
            <h2>See your leads land — live, on the call.</h2>
            <p>20 minutes with a senior partner. We'll wire up one of your sources during the call so you can watch leads route in real time.</p>
            <ul className="dm-bullets">
              <li><Icon.check/> Live source connection</li>
              <li><Icon.check/> Custom workflow tour</li>
              <li><Icon.check/> Pricing & rollout plan</li>
            </ul>
            <div className="dm-faces">
              <span style={{backgroundImage:'url(https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80)'}}/>
              <span style={{backgroundImage:'url(https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80)'}}/>
              <span style={{backgroundImage:'url(https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80)'}}/>
              <small>You'll meet one of our senior partners.</small>
            </div>
          </aside>
          <div className="dm-form">
            <div className="dm-form-head">
              <span className="eyebrow" style={{color:'var(--accent-ink)'}}>Step 1 of 2</span>
              <h3>Tell us about your business</h3>
            </div>
            <BookingForm compact demoState={demoState}/>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { LeadflowPage, DemoModal });
