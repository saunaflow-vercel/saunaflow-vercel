/* Sauna + Flow — sections 1: Hero, Ritual, Benefits */

function splitWords(text) {
  return text.split(" ").map((w, i) =>
  <span className="word" key={i}><span style={{ "--d": i * 55 + "ms" }}>{w} </span></span>
  );
}

const HERO_SLIDES = [
  { src: "assets/hero-slide-trailer-plunge.jpg", alt: "The sauna trailer behind the cold plunge tub", pos: "50% 56%", posM: "50% 50%" },
  { src: "assets/hero-slide-founders.jpg", alt: "Twig and Hema in front of the Sauna + Flow sauna trailer", pos: "50% 45%", posM: "58% 50%", hM: "125%", bM: "10%" },
  { src: "assets/hero-slide-sauna-bench.jpg", alt: "Sunlight on the cedar benches inside the sauna", pos: "50% 55%", posM: "50% 50%" },
  { src: "assets/hero-slide-sauna-friends.jpg", alt: "Two friends smiling in the sauna", pos: "50% 45%", posM: "93% 50%", hM: "120%", bM: "5.5%" },
  { src: "assets/hero-slide-ramp-bucket.jpg", alt: "Slides and a sauna bucket on the trailer ramp", pos: "50% 70%", posM: "50% 50%" },
  { src: "assets/hero-slide-sign-wall.jpg", alt: "The Sauna + Flow sign on the hessian screen", pos: "50% 72%", posM: "50% 50%" }
];

const XMAS_HOURS = [
  { d: "Fri 18 Dec", t: "9am – 12pm · 5 – 8:30pm" },
  { d: "Sat 19 Dec", t: "9am – 12:30pm · 4 – 7:30pm" },
  { d: "Sun 20 Dec", t: "9am – 12:30pm · 4 – 7:30pm" },
  { d: "Mon 21 Dec", t: "5 – 8pm" },
  { d: "Tue 22 Dec", closed: true },
  { d: "Wed 23 Dec", t: "1 – 4:30pm · 6:15 – 8:30pm" },
  { d: "Thu 24 Dec", tag: "Christmas Eve", t: "12 – 3:30pm" },
  { d: "Fri 25 Dec", tag: "Christmas Day", closed: true },
  { d: "Sat 26 Dec", tag: "Boxing Day", t: "10:15am – 1:45pm" },
  { d: "Sun 27 Dec", t: "10:15am – 12:30pm · 4 – 6:15pm" },
  { d: "Mon 28 & Tue 29 Dec", closed: true },
  { d: "Wed 30 Dec", t: "1 – 4:30pm · 6:15 – 8:30pm" },
  { d: "Thu 31 Dec", tag: "New Year's Eve", t: "1 – 4:30pm" },
  { d: "Fri 1 Jan", tag: "New Year's Day", t: "1 – 4:30pm" },
  { d: "Sat 2 Jan", t: "9am – 12:30pm · 4 – 7:30pm" }
];

function XmasHours({ open, onClose, onBook }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open]);
  if (!open) return null;
  return (
    <div className="xmas-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="xmas" role="dialog" aria-modal="true" aria-label="Christmas opening hours">
        <button className="xmas__close" aria-label="Close" onClick={onClose}><Icon name="x" size={20} /></button>
        <span className="xmas__eyebrow">Fri 18 Dec – Sat 2 Jan</span>
        <h2 className="xmas__h">Christmas <em>opening hours</em></h2>
        <ul className="xmas__list">
          {XMAS_HOURS.map((r) =>
          <li key={r.d} className={r.closed ? "is-closed" : ""}>
              <span className="xmas__day">{r.d}{r.tag && <small>{r.tag}</small>}</span>
              <span className="xmas__time">{r.closed ? "Closed" : r.t}</span>
            </li>
          )}
        </ul>
        <Button variant="primary" onClick={() => { onClose(); onBook(); }}>Book now</Button>
      </div>
    </div>);
}

function Hero({ onBook }) {
  const [slide, setSlide] = useState(0);
  const [slidesReady, setSlidesReady] = useState(false);
  useEffect(() => {
    const ready = () => setSlidesReady(true);
    if (document.readyState === "complete") ready(); else window.addEventListener("load", ready, { once: true });
    return () => window.removeEventListener("load", ready);
  }, []);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setSlide((i) => (i + 1) % HERO_SLIDES.length), slide === 0 ? 10000 : 6500);
    return () => clearTimeout(t);
  }, [slide]);
  const showXmas = Date.now() < new Date("2027-01-03T00:00:00").getTime();
  const [xmasOpen, setXmasOpen] = useState(false);
  const heroRef = useRef(null),bgRef = useRef(null),contentRef = useRef(null);
  useEffect(() => {
    const h = heroRef.current;
    const id = requestAnimationFrame(() => h && h.classList.add("in"));
    const inFallback = setTimeout(() => h && h.classList.add("in"), 400);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const bg = bgRef.current,c = contentRef.current;if (!bg || !c) return;
        if (reduce || !window.SFM.parallax) {bg.style.transform = "";c.style.transform = "";c.style.opacity = "";return;}
        const y = window.scrollY;
        bg.style.transform = `translateY(${y * 0.14}px) scale(${1 + Math.min(y, 900) * 0.00018})`;
        c.style.transform = `translateY(${y * 0.07}px)`;
        c.style.opacity = String(Math.max(0, 1 - y / 620));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {cancelAnimationFrame(id);clearTimeout(inFallback);cancelAnimationFrame(raf);window.removeEventListener("scroll", onScroll);};
  }, []);
  return (
    <header className="hero" ref={heroRef}>
      <div className="hero__bg" ref={bgRef}>
        {HERO_SLIDES.map((sl, i) =>
        <img key={sl.src} className={"hero__slide" + (i === slide ? " on" : "")} src={i === 0 || slidesReady ? asset(sl.src) : undefined} alt={i === slide ? sl.alt : ""} aria-hidden={i !== slide} style={{ "--pos": sl.pos, "--posm": sl.posM, "--hm": sl.hM, "--bm": sl.bM }} />
        )}
      </div>
      <div className="hero__scrim" /><div className="hero__grad" />
      <div className="hero__content" ref={contentRef}>
        <div className="wrap">
          <div style={{ maxWidth: 900 }}>
            <div className="kicker-row"><Eyebrow tone="light" style={{ letterSpacing: ".25em" }}>Est. 2026</Eyebrow></div>
            <div className="hero__lockup">
              <img className="hero__wm" src={asset("assets/logo-wordmark-trim.svg")} alt="Sauna + Flow" />
            </div>
            <div style={{ maxWidth: 580, marginTop: 22 }}>
              <h2 className="hero__accent">{splitWords("Now booking at Ealing Cricket Club")}</h2>
              {showXmas &&
              <div className="hero__notice"><span className="dot" /><span><strong>Christmas opening hours</strong> — 18 Dec to 2 Jan. <button type="button" className="hero__notice-link" onClick={() => setXmasOpen(true)}>See times</button></span></div>
              }
              <div className="hero__book"><Button variant="primary" magnetic onClick={onBook}>Book now</Button></div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero__cue"><span>Scroll</span><span className="line" /></div>
      {showXmas && <XmasHours open={xmasOpen} onClose={() => setXmasOpen(false)} onBook={onBook} />}
    </header>);

}

function Ritual() {
  const steps = [
  { num: "/01", title: "Activation", temp: { v: "80°C+", k: "hot" }, desc: "10 minutes. High heat (80°C+) to expand blood vessels, delivering oxygen and nutrient-rich blood to muscles and tissues, beginning the repair of damaged areas." },
  { num: "/02", title: "Contrast", temp: { v: "5°C", k: "cold" }, cold: true, desc: "1–2 minutes. Full immersion in cold water. Vessels rapidly contract, forcing blood toward the core, which reduces inflammation and swelling in the muscles." },
  { num: "/03", title: "Integration", temp: { v: "Hot ⇄ Cold", k: "hot" }, desc: "Alternating hot and cold, ending cold. The pumping action of opening and closing — 'vascular exercise' — flushes metabolic waste and improves circulation." }];

  const imgs = [["sauna-interior.png", "Cedar sauna interior lit by amber strip-light"], ["sauna-stove.png", "Narvi stove between the benches"], ["sauna-bucket.png", "Sauna bucket and ladle by the heater"]];
  return (
    <section id="experience" className="section ritual">
      <div className="wrap">
        <div className="ritual__head">
          <div>
            <Eyebrow>The Ritual</Eyebrow>
            <h2 className="ritual__title">The <span className="up" style={{ fontFamily: "Argue", fontWeight: "300" }}>Ritual.</span></h2>
          </div>
          <p className="ritual__sub" style={{ padding: "0px 0px 16px" }}>A 60-Minute Nervous System Reset. A Social Ritual. Not a Treatment.</p>
        </div>
        <div className="imggrid">
          {imgs.map(([im, alt], i) => <figure key={im}><img src={asset("assets/" + im)} alt={alt} /></figure>)}
        </div>
        <div className="ritual-split">
          <div className="ritual-aside">
            <p className="ritual-quote">"<em>There's something pure and simple about heat. It's one of the oldest wellness practices we have.</em>"</p>
            <ContrastMeter />
          </div>
          <div className="steps">
            {steps.map((s, i) =>
            <Reveal as="div" key={s.num} delay={i * 90} className={`step ${s.cold ? "cold" : ""}`}>
                <span className="step__bar" />
                <span className="step__num">{s.num}</span>
                <div>
                  <h4 className="step__title">{s.title}<span className={`step__temp ${s.temp.k}`}>{s.temp.v}</span></h4>
                  <p>{s.desc}</p>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>);

}

function Benefits() {
  const pillars = [
  { ic: "pillar-physical.png", t: "Physical", s: "Heat. Cold. Breathe.", d: "For a stronger body and better health." },
  { ic: "pillar-social.png", t: "Social", s: "Connection. Community.", d: "A space to belong and be together." },
  { ic: "pillar-spiritual.png", t: "Spiritual", s: "Rest. Restore.", d: "For clarity, calm and inner balance." }];

  const items = [
  { t: "Neuro-Restoration", d: "Calm the sympathetic nervous system and exit the 'fight or flight' loop of modern life.", p: "M3 12h4l2.5 7 4-14 2.5 7h5" },
  { t: "Circulation Boost", d: "Thermal cycles create a workout for your heart, improving circulation and elasticity.", p: "M12 21s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z" },
  { t: "Peak Recovery", d: "Flush metabolic waste and reduce inflammation post-training with heat exposure.", p: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2" },
  { t: "Community Engagement", d: "Being together with others in the present moment. There is no past or future in the sauna.", p: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM15 11a3 3 0 1 0 0-6M3 20c0-3 3-5 6-5s6 2 6 5M15 16c3 0 6 1 6 4" }];

  return (
    <section id="benefits" className="benefits">
      <div className="wrap">
        <div className="benefits__head">
          <div>
            <Eyebrow tone="ink">Built on three pillars</Eyebrow>
            <h2 className="benefits__h" style={{ fontWeight: "300" }}>Why <em style={{ fontFamily: "Argue", fontWeight: "300" }}>We Gather.</em></h2>
          </div>
          <div className="stats">
            {[["80", "°C", "Avg. Heat"], ["5", "°C", "Avg. Cold"], ["60", "min", "Reset"]].map(([n, s, l]) =>
            <div key={l}><div className="stat__n"><Counter to={+n} suffix={s} /></div><div className="stat__l">{l}</div></div>)}
          </div>
        </div>

        <div className="pillars-grid">
          {pillars.map((p) =>
          <div className="pillar-card" key={p.t}>
              <img className="pillar-card__ico" src={asset("assets/" + p.ic)} alt="" />
              <h3 className="pillar-card__t">{p.t}</h3>
              <div className="pillar-card__s">{p.s}</div>
              <p className="pillar-card__d">{p.d}</p>
            </div>
          )}
        </div>

        <div className="benefit-grid">
          {items.map((b, i) =>
          <Reveal key={b.t} delay={i * 80} className="benefit-card">
              <div className="benefit-ico"><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d={b.p} /></svg></div>
              <div>
                <h3>{b.t}</h3>
                <p>{b.d}</p>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>);

}

Object.assign(window, { Hero, Ritual, Benefits });