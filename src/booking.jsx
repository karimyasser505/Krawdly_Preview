/* global React, Icon */
const { useState: useStateForm } = React;

const BUSINESS_TYPES = [
  'Restaurant / Food & Beverage',
  'Landscaping / Lawn Care',
  'Plumbing',
  'Electrical',
  'Home Services (General)',
  'HVAC',
  'Cleaning Services',
  'Other',
];

// ---------- Booking Form (used on Landing + Leadflow modal) ----------
function BookingForm({ compact = false, demoState = 'default', onSubmitted }) {
  // demoState: 'default' | 'filled' | 'error' | 'submitted'
  const [first, setFirst] = useStateForm(demoState === 'filled' || demoState === 'submitted' ? 'Maya' : '');
  const [last, setLast] = useStateForm(demoState === 'filled' || demoState === 'submitted' ? 'Alvarez' : '');
  const [email, setEmail] = useStateForm(demoState === 'filled' || demoState === 'submitted' ? 'maya@blueoaktable.com' : '');
  const [phone, setPhone] = useStateForm(demoState === 'filled' || demoState === 'submitted' ? '(415) 555-0118' : '');
  const [biz, setBiz] = useStateForm(demoState === 'filled' || demoState === 'submitted' ? 'Restaurant / Food & Beverage' : '');
  const [other, setOther] = useStateForm('');
  const [agree, setAgree] = useStateForm(demoState === 'filled' || demoState === 'submitted');
  const [submitted, setSubmitted] = useStateForm(demoState === 'submitted');
  const [touched, setTouched] = useStateForm(demoState === 'error');

  const errors = {
    email: touched && (!email || !/.+@.+\..+/.test(email)) ? 'Enter a valid email' : '',
    phone: touched && !phone ? 'Phone number is required' : '',
    agree: touched && !agree ? 'Please agree to continue' : '',
  };

  const submit = (e) => {
    e.preventDefault();
    if (!email || !phone || !agree || !first || !last || !biz) {
      setTouched(true);
      return;
    }
    setSubmitted(true);
    onSubmitted && onSubmitted();
  };

  if (submitted) {
    return <CalendarStep name={first} />;
  }

  return (
    <form className={`bf ${compact ? 'bf-compact' : ''}`} onSubmit={submit} noValidate>
      <div className="bf-row">
        <div className={`field ${touched && !first ? 'error' : ''}`}>
          <label>First name</label>
          <input className="input" placeholder="Maya" value={first} onChange={e => setFirst(e.target.value)} />
        </div>
        <div className={`field ${touched && !last ? 'error' : ''}`}>
          <label>Last name</label>
          <input className="input" placeholder="Alvarez" value={last} onChange={e => setLast(e.target.value)} />
        </div>
      </div>

      <div className={`field ${errors.email ? 'error' : ''}`}>
        <label>Email</label>
        <input className="input" type="email" placeholder="you@business.com"
          value={email} onChange={e => setEmail(e.target.value)} />
        {errors.email && <span className="err"><Icon.alert /> {errors.email}</span>}
      </div>

      <div className={`field ${errors.phone ? 'error' : ''}`}>
        <label>Phone <span className="hint">U.S. format</span></label>
        <input className="input" type="tel" placeholder="(415) 555-0118"
          value={phone} onChange={e => setPhone(e.target.value)} />
        {errors.phone && <span className="err"><Icon.alert /> {errors.phone}</span>}
      </div>

      <div className={`field ${touched && !biz ? 'error' : ''}`}>
        <label>Business type</label>
        <select className="select" value={biz} onChange={e => setBiz(e.target.value)}>
          <option value="">Select your business type…</option>
          {BUSINESS_TYPES.map(b => <option key={b} value={b}>{b}</option>)}
        </select>
      </div>

      {biz === 'Other' && (
        <div className="field">
          <label>Tell us a little more</label>
          <input className="input" placeholder="What kind of business?" value={other} onChange={e => setOther(e.target.value)} />
        </div>
      )}

      <label className={`checkbox ${errors.agree ? 'is-err' : ''}`}>
        <input type="checkbox" checked={agree} onChange={e => setAgree(e.target.checked)} />
        <span>I agree to the <a href="#">Privacy Policy</a> and consent to be contacted about my inquiry.</span>
      </label>
      {errors.agree && <span className="err" style={{ marginTop: -6 }}><Icon.alert /> {errors.agree}</span>}

      <button type="submit" className="btn btn-accent btn-lg bf-submit">
        Book my free strategy call <Icon.arrow />
      </button>

      <div className="bf-trust">
        <span><Icon.shield /> No spam, ever</span>
        <span><Icon.zap /> ~30 sec to fill</span>
        <span><Icon.cal /> Calendar opens next</span>
      </div>
    </form>
  );
}

// ---------- Calendar Step (post-submit, inline) ----------
function CalendarStep({ name = 'there' }) {
  const days = ['Mon\n28', 'Tue\n29', 'Wed\n30', 'Thu\n01', 'Fri\n02'];
  const slots = ['9:00 AM', '9:30 AM', '10:00 AM', '11:30 AM', '1:00 PM', '2:30 PM', '3:00 PM', '4:30 PM'];
  const [day, setDay] = useStateForm(2);
  const [slot, setSlot] = useStateForm(2);
  return (
    <div className="cal">
      <div className="cal-head">
        <span className="eyebrow" style={{ color: 'var(--accent-ink)' }}>Step 2 of 2</span>
        <h3>Pick a time, {name} 👋</h3>
        <p>30-minute strategy call · Zoom link sent on confirmation · No prep required.</p>
      </div>
      <div className="cal-body">
        <div className="cal-month">
          <div className="cal-month-row">
            <button className="cal-nav" aria-label="Prev">‹</button>
            <span>April — May 2026</span>
            <button className="cal-nav" aria-label="Next">›</button>
          </div>
          <div className="cal-days">
            {days.map((d, i) => {
              const [w, n] = d.split('\n');
              return (
                <button key={d} onClick={() => setDay(i)}
                  className={`cal-day ${day === i ? 'is-on' : ''}`}>
                  <span className="dow">{w}</span>
                  <span className="dom">{n}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="cal-slots">
          <div className="cal-slots-head">
            <span>Available times</span>
            <span className="cal-tz">PT · America/Los_Angeles</span>
          </div>
          <div className="cal-slot-grid">
            {slots.map((s, i) => (
              <button key={s} onClick={() => setSlot(i)}
                className={`cal-slot ${slot === i ? 'is-on' : ''}`}>
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="cal-foot">
        <div className="cal-summary">
          <Icon.cal />
          <div>
            <strong>{['Mon Apr 28','Tue Apr 29','Wed Apr 30','Thu May 1','Fri May 2'][day]}</strong>
            <span> · {slots[slot]} PT</span>
          </div>
        </div>
        <button className="btn btn-primary btn-lg">Confirm booking <Icon.arrow /></button>
      </div>
      <div className="cal-credits">
        <Icon.spark style={{ width: 12, height: 12 }} /> Powered by Cal.com · Google Calendar invite sent automatically
      </div>
    </div>
  );
}

Object.assign(window, { BookingForm, CalendarStep, BUSINESS_TYPES });
