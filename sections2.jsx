/* Sauna + Flow — sections 2: Plans, Story, Host, FAQ, Contact */

function Plans() {
  const plans = [
  { name: "Book a Session", cta: "Book a Session", price: "£18", unit: "Non-Member\nDrop In", sub: "£9 – Membership price for additional sessions", desc: "Pay as you go — perfect for your first visit.", features: ["1 × 60min Session", "Hydration included"], bookUrl: window.SF_BOOKING_URL },
  { name: "Membership", cta: "Buy a Membership", price: "£55", desc: "4 sessions a month, then just £9 per additional session.", features: ["4 × 60min Sessions / month", "£9 per additional session", "Hydration included", "5% off Private Hire"], popular: true, bookUrl: window.SF_REGULARS_SIGNUP_URL },
  { name: "Unlimited Membership", cta: "Buy Unlimited", price: "£99", desc: "12 sessions a month, then just £9 per additional session.", features: ["12 × 60min Sessions / month", "£9 per additional session", "Hydration included", "10% off Private Hire"], bookUrl: window.SF_UNLIMITED_URL },
  { name: "Private Hire", cta: "Book Private Hire", price: "£120", desc: "Hire the whole venue for birthdays, hen do's or just a group get together (Max 8 people).", bookUrl: window.SF_PRIVATE_HIRE_URL },
  { name: "Gift Card", cta: "Buy a Gift Card", pre: "From", price: "£18", desc: "The perfect gift for friends and family.", features: ["£18 – 1 session", "£36 – 2 sessions", "£54 – 3 sessions"], bookUrl: window.SF_GIFT_CARD_URL }];

  return (
    <section id="plans" className="section plans">
      <div className="wrap">
        <div className="plans__head">
          <h2 className="plans__h">Sauna + Flow <em>Membership</em></h2>
          <p style={{ color: "var(--on-dark-3)", maxWidth: 560, margin: "0 auto" }}>Keeping membership simple.</p>
          {!window.SF_BOOKINGS_LIVE &&
          <p className="plans__notice">Hold tight — online booking is launching very soon.</p>
          }
          <p className="plans__format">Book a Session and membership sessions are shared with other guests and hosted by a guide. Want the space to yourselves? Choose Private Hire. Live session times and availability are shown when you book.</p>
        </div>
        <div className="plan-grid plan-grid--cards">
          {plans.map((p, i) =>
          <Reveal key={p.name} delay={i * 90} className={`plan ${p.popular ? "plan--pop" : ""}`}>
              {p.popular && <span className="plan__badge">Popular</span>}
              <Eyebrow style={{ color: p.popular ? "var(--coal-deep)" : "var(--gold)" }}>{p.name}</Eyebrow>
              <div className="plan__price">{p.pre && <span className="plan__unit plan__unit--pre">{p.pre}</span>}{p.price}{p.unit && <span className="plan__unit">{p.unit}</span>}</div>
              {p.sub && <p className="plan__sub">{p.sub}</p>}
              <p className="plan__desc" style={{ color: p.popular ? "rgba(35,31,32,.78)" : "var(--on-dark-3)" }}>{p.desc}</p>
              {p.features &&
              <div className="plan__feats">
                {p.features.map((f) =>
              <div className="plan__feat" key={f}>
                    <span className="tick" style={{ width: 20, height: 20, borderRadius: "50%", display: "grid", placeItems: "center", background: p.popular ? "rgba(35,31,32,.12)" : "var(--gold-wash)", color: p.popular ? "var(--coal-deep)" : "var(--gold)" }}><Icon name="check" size={12} /></span>
                    {f}
                  </div>
              )}
              </div>
              }
              <Button variant={p.popular ? "dark" : "outline"} arrow magnetic disabled={!window.SF_BOOKINGS_LIVE} onClick={() => { p.bookUrl ? window.location.href = p.bookUrl : scrollToId("contact"); }}>{window.SF_BOOKINGS_LIVE ? p.cta : "Coming Soon"}</Button>
            </Reveal>
          )}
        </div>
      </div>
    </section>);

}

function Story() {
  return (
    <section id="about" className="section story">
      <div className="wrap story__grid">
        <Reveal variant="img" className="portrait"><img src={asset("assets/founders-sauna.jpg")} alt="Founders Twig and Hema sitting in front of the Sauna + Flow sauna trailer" /></Reveal>
        <div>
          <Eyebrow tone="ink">Twig &amp; Hema's Story</Eyebrow>
          <h2 className="story__h">From burnout to balance…</h2>
          <p>"<em>Sauna + Flow was born out of a simple need: to slow down, breathe, and reconnect. After years teaching and working in the NHS, we'd forgotten how to return to our own centre.</em>"</p>
          <p><em>Everything changed after a trip to Finland. There, sauna wasn't a luxury or a trend, but a way of life — woven into the rhythm of community.</em></p>
          <p><em>Sauna + Flow is our way of bringing that spirit of ritual to our own neighbourhoods. More than heat and cold — a place to reconnect with your body, your breath, and the people around you.</em></p>
        </div>
      </div>
    </section>);

}

function FAQ() {
  const [open, setOpen] = React.useState([0]);
  const faqs = [
  { q: "What should I bring?", a: "Bring swimwear, two towels (one for sitting, one for drying), a water bottle, and slides/flip-flops. We provide the rest." },
  { q: "What is a session like?", a: "Sessions are 60 minutes, shared with other guests and hosted by a trained guide who helps you manage your heat and cold exposure. Hydration is included. If you'd rather have the space to yourselves, Private Hire gives your group the whole venue." },
  { q: "When can I book?", a: "Live session times and availability are shown on the booking page — just press Book on any plan to see them." },
  { q: "Is it suitable for beginners?", a: "Absolutely. Our guides are trained to help you manage your heat and cold exposure safely. You are in control of your own limits." },
  { q: "Do you offer partner programmes for sports clubs?", a: "Yes, we work with elite football, rugby, and strength gyms to provide on-site recovery zones. We handle all logistics and staffing." },
  { q: "Can I book a private session?", a: "Yes, we offer private hire for groups, teams, or events. Get in touch and we'll talk you through rates." },
  { q: "What are the health contraindications?", a: "If you have heart conditions, high blood pressure, or are pregnant, please consult your doctor before using the sauna or ice bath." }];

  const toggle = (i) => setOpen((o) => o.includes(i) ? o.filter((x) => x !== i) : [...o, i]);
  return (
    <section className="section faq">
      <div className="wrap" style={{ maxWidth: 760 }}>
        <h2 className="faq__h">Common Questions</h2>
        {faqs.map((f, i) => {
          const isOpen = open.includes(i);
          return (
            <div className={`faq-row ${isOpen ? "open" : ""}`} key={i}>
              <button className="faq-q" onClick={() => toggle(i)} aria-expanded={isOpen}>
                <span>{f.q}</span>
                <Icon name="chevron" size={22} className="faq-icn" />
              </button>
              <div className="faq-a"><div><p>{f.a}</p></div></div>
            </div>);

        })}
      </div>
    </section>);

}

function Contact({ formRef }) {
  const [sent, setSent] = React.useState(false);
  const [err, setErr] = React.useState({});
  const submit = async (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const vals = { name: f.name.value.trim(), email: f.email.value.trim(), phone: f.phone.value.trim(), message: f.message.value.trim() };
    const ne = {};
    if (!vals.name) ne.name = true;
    if (!vals.email) ne.email = true;
    setErr(ne); if (Object.keys(ne).length) return;
    const endpoint = window.SF_CONTACT_ENDPOINT;
    try {
      if (endpoint) {
        const body = JSON.stringify({ form: "contact", ...vals });
        await fetch(endpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body });
      }
    } catch (_) { /* opaque no-cors response; assume delivered */ }
    setSent(true);
  };
  if (sent) return (
    <section id="contact" className="section contact" ref={formRef}>
      <div className="wrap contact-success">
        <div className="success-ring"><svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg></div>
        <h2 style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "clamp(2.5rem,6vw,4.5rem)", marginBottom: 18 }}>Thank you.</h2>
        <p style={{ color: "var(--on-dark-3)", fontSize: 18, marginBottom: 30 }}>Your enquiry has been received. We'll be in touch shortly.</p>
        <Button variant="outline" pillcap magnetic onClick={() => {setSent(false);window.scrollTo({ top: 0, behavior: "smooth" });}}>Return Home</Button>
      </div>
    </section>);

  return (
    <section id="contact" className="section contact" ref={formRef}>
      <div className="wrap" style={{ maxWidth: 520 }}>
        <div className="contact__head">
          <h2 className="contact__h">Connect.</h2>
        </div>
        <div className="formcard">
          <form onSubmit={submit} className="contact-grid" noValidate>
            <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
              <div className={`field ${err.name ? "err" : ""}`}><label>Name <span style={{ color: "rgba(255,255,255,.4)" }}>*</span></label><input name="name" placeholder="Enter your name" /><span className="uline" /></div>
              <div className={`field ${err.email ? "err" : ""}`}><label>Email <span style={{ color: "rgba(255,255,255,.4)" }}>*</span></label><input name="email" type="email" placeholder="Enter your email" /><span className="uline" /></div>
              <div className="field"><label>Phone</label><input name="phone" placeholder="Enter your phone number" /><span className="uline" /></div>
              <div className="field field--msg"><label>Comments</label><textarea name="message" placeholder="Leave us a comment or question" /><span className="uline" /></div>
            </div>
            <div className="contact-actions">
              <Button variant="primary" arrow magnetic>Send Enquiry</Button>
            </div>
          </form>
        </div>
      </div>
    </section>);

}

Object.assign(window, { Plans, Story, FAQ, Contact });