import React from 'react';
import { Icon } from './icons.jsx';
import { IMAGES } from './images.js';
import { LISTINGS, PHONES, rs, short } from './content.js';
import { LANG, RTL, t } from './i18n/index.js';
import { Link } from './router.jsx';

export const A = (name) => `/assets/${name}.webp`;
export const wa = (t) =>
  'https://wa.me/92' + PHONES[0] + '?text=' + encodeURIComponent('Assalam o Alaikum, ' + t);
export function sendWa(text) {
  const tab = window.open(wa(text), '_blank');
  if (tab) tab.opener = null;
  else window.location.href = wa(text);
}
const widths = (name) => IMAGES[name] || [[], 16, 10];

// Sends each screen the picture size it needs. sizes is how wide the picture is shown.
export function Img({ name, sizes = '(max-width: 760px) 130vw, 900px', ...rest }) {
  const [list, w, h] = widths(name);
  const full = list[list.length - 1];
  return (
    <img
      src={A(name)}
      srcSet={list.map((n) => `/assets/${name}${n === full ? '' : '-' + n}.webp ${n}w`).join(', ')}
      sizes={sizes}
      width={w}
      height={h}
      {...rest}
    />
  );
}
export const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const SiteContext = React.createContext(null);
export const useSite = () => React.useContext(SiteContext);

export function WaLink({ message, className = 'btn', children }) {
  return (
    <a className={className} href={wa(message)} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

// Phone numbers read left to right in every language
export const Num = ({ n }) => <bdi dir="ltr">{'0' + n.slice(0, 3) + '-' + n.slice(3)}</bdi>;

export function Phones() {
  return (
    <div className="phone-list">
      {PHONES.map((n) => (
        <a key={n} className="contact-line" href={'tel:+92' + n}>
          <Icon name="phone" size={16} />
          <Num n={n} />
        </a>
      ))}
    </div>
  );
}

// Urdu line beside an English heading. The Urdu and Arabic versions do not need it.
export const Ur = ({ children, className = '' }) => LANG !== 'en' ? null : (
  <p className={'ur ' + className} lang="ur" dir="rtl">
    {children}
  </p>
);

// Fades its content in the first time it is seen
export function Reveal({ as: Tag = 'div', className = '', from = 'up', delay = 0, children, ...rest }) {
  const ref = React.useRef(null);
  const [seen, setSeen] = React.useState(false);
  React.useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        // Show it too if a fast scroll already went past it
        if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
        setSeen(true);
        obs.disconnect();
      },
      { threshold: 0.05 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={`rv rv-${from} ${seen ? 'in' : ''} ${className}`}
      style={{ '--delay': delay * 90 + 'ms' }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function Section({ tone = '', title, intro, ur, more, id, children, className = '' }) {
  return (
    <div className={`tone ${tone}`} id={id}>
      <section className={className}>
        {title && (
          <Reveal className="section-head">
            <div>
              <h2>{title}</h2>
              {intro && <p>{intro}</p>}
            </div>
            {ur && <Ur>{ur}</Ur>}
            {more && (
              <Link className="more" to={more[0]}>
                {more[1]} <Icon name="arrow" size={18} />
              </Link>
            )}
          </Reveal>
        )}
        {children}
      </section>
    </div>
  );
}

export function PageHero({ title, text, ur, img, position, children }) {
  return (
    <div className="page-hero">
      <Img className="kenburns" name={img} sizes="max(100vw, 95vh)" alt="" style={{ objectPosition: position }} fetchPriority="high" />
      <div className="page-hero-text">
        <h1>{title}</h1>
        {ur && <Ur>{ur}</Ur>}
        {text && <p>{text}</p>}
        {children && <div className="actions">{children}</div>}
      </div>
    </div>
  );
}

// Swipe on phones, arrows on larger screens
export function Carousel({ label, children, className = '' }) {
  const ref = React.useRef(null);
  const [ends, setEnds] = React.useState([true, false]);
  const measure = React.useCallback(() => {
    const el = ref.current;
    if (el) setEnds([Math.abs(el.scrollLeft) < 8, Math.abs(el.scrollLeft) + el.clientWidth > el.scrollWidth - 8]);
  }, []);
  React.useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure, children]);
  const go = (dir) =>
    ref.current.scrollBy({
      left: (RTL ? -dir : dir) * ref.current.clientWidth * 0.8,
      behavior: reduced() ? 'auto' : 'smooth',
    });
  return (
    <div className={'carousel ' + className} role="group" aria-label={label}>
      <div className="carousel-track" ref={ref} onScroll={measure}>
        {children}
      </div>
      {!(ends[0] && ends[1]) && (
        <div className="carousel-nav">
          <button type="button" aria-label="Previous" disabled={ends[0]} onClick={() => go(-1)}>
            <Icon name="chevron-left" size={22} />
          </button>
          <button type="button" aria-label="Next" disabled={ends[1]} onClick={() => go(1)}>
            <Icon name="chevron-right" size={22} />
          </button>
        </div>
      )}
    </div>
  );
}

// Turns over on hover, or with its button on touch screens and keyboards
export function FlipCard({ front, back, label }) {
  const [on, setOn] = React.useState(false);
  const hover = (v) => (e) => e.pointerType === 'mouse' && setOn(v);
  return (
    <div className={`flip ${on ? 'on' : ''}`} onPointerEnter={hover(true)} onPointerLeave={hover(false)}>
      <div className="flip-inner">
        <div className="flip-face" inert={on ? '' : undefined}>{front}</div>
        <div className="flip-face flip-back" inert={on ? undefined : ''}>{back}</div>
      </div>
      <button type="button" className="flip-btn" aria-pressed={on} aria-label={t('Turn over: {0}', t(label))} onClick={() => setOn((v) => !v)}>
        <Icon name="turn" size={18} />
      </button>
    </div>
  );
}

export function CountUp({ value, suffix = '' }) {
  const ref = React.useRef(null);
  const [n, setN] = React.useState(0);
  React.useEffect(() => {
    let raf;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      if (reduced()) return setN(value);
      const start = performance.now();
      const step = (now) => {
        const p = Math.min((now - start) / 1300, 1);
        setN(Math.round(value * (1 - (1 - p) ** 3)));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
    obs.observe(ref.current);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);
  return (
    <b ref={ref} className="count">
      {n}
      {t(suffix)}
    </b>
  );
}

// Silent looping clip that loads and plays while it is on screen, on every device.
// Its button pauses it. Phones in low power mode refuse to autoplay, so it tries again at the first tap.
export function Clip({ src, poster, className = '' }) {
  const ref = React.useRef(null);
  const [playing, setPlaying] = React.useState(false);
  const stopped = React.useRef(false); // the visitor pressed pause
  const visible = React.useRef(false);
  const play = React.useCallback(() => {
    const v = ref.current;
    if (!v || !visible.current || stopped.current || !v.paused) return;
    // React does not write the muted attribute, which phones need for autoplay
    v.muted = true;
    v.defaultMuted = true;
    if (!v.src) v.src = `/assets/${src}.mp4`;
    v.play().catch(() => {});
  }, [src]);
  React.useEffect(() => {
    const v = ref.current;
    const obs = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
      if (e.isIntersecting) play();
      else v.pause();
    });
    obs.observe(v);
    const again = ['pointerup', 'touchend', 'keydown', 'visibilitychange'];
    again.forEach((name) => document.addEventListener(name, play, { passive: true }));
    return () => {
      obs.disconnect();
      again.forEach((name) => document.removeEventListener(name, play));
    };
  }, [play]);
  return (
    <>
      <video ref={ref} className={className} poster={A(poster)} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button
        type="button"
        className="clip-btn"
        aria-label={playing ? 'Pause' : 'Play'}
        onClick={() => {
          stopped.current = playing;
          if (playing) ref.current.pause();
          else play();
        }}
      >
        <Icon name={playing ? 'pause' : 'play'} size={18} />
      </button>
    </>
  );
}

export function PlotCard({ l, i = 0 }) {
  const { saved, toggleSaved } = useSite();
  const isSaved = saved.includes(l.id);
  return (
    <article className="plot" style={{ '--i': i }}>
      <div className="plot-media">
        <Link to={'/properties/' + l.id} tabIndex={-1} aria-hidden="true">
          <Img name={l.img} alt="" loading="lazy" />
        </Link>
        <span className={`pill ${l.ready ? 'pill-ready' : ''}`}>{l.note || l.type}</span>
        <button
          type="button"
          className="save"
          aria-pressed={isSaved}
          aria-label={t(isSaved ? 'Remove from shortlist: {0}' : 'Add to shortlist: {0}', t(l.title))}
          onClick={() => toggleSaved(l.id)}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M12 20.5C5 15.5 2.5 12 2.5 8.6 2.5 5.9 4.6 4 7 4c2 0 3.8 1 5 3 1.2-2 3-3 5-3 2.4 0 4.5 1.9 4.5 4.6 0 3.4-2.5 6.9-9.5 11.9z" />
          </svg>
        </button>
      </div>
      <div className="plot-body">
        <b className="price">{l.price ? short(l.price) : 'Ask for price'}</b>
        <h3>
          <Link to={'/properties/' + l.id}>{l.title}</Link>
        </h3>
        <p className="plot-facts">
          <span><Icon name="pin" size={15} /> {l.type === 'GT Road land' ? 'GT Road' : l.ready ? 'Lake View' : 'MGH Pakistan'}</span>
          {(l.sizeText || l.size) && <span><Icon name="grid" size={15} /> {l.sizeText || l.size}</span>}
          {l.pic && <span>{l.pic}</span>}
        </p>
        <div className="plot-actions">
          <Link className="mini" to={'/properties/' + l.id}>Details</Link>
          <a className="mini mini-call" href={'tel:+92' + PHONES[0]}>Call</a>
          <WaLink className="mini mini-wa" message={askAbout(l)}>WhatsApp</WaLink>
        </div>
      </div>
    </article>
  );
}

export const askAbout = (l) =>
  `I am interested in ${l.title}${l.price ? ' at ' + rs(l.price) : ''} at MGH. Is it available?`;

export function EnquiryForm({ property = '' }) {
  const onSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k) => data.get(k).trim();
    const lines = [`my name is ${get('name')}.`, `I am interested in: ${get('property')}.`];
    if (get('budget')) lines.push(`My budget is Rs ${get('budget')}.`);
    if (get('visit')) lines.push(`I would like to visit on ${get('visit')}.`);
    lines.push('Please share availability and full charges.');
    sendWa(lines.join('\n'));
  };
  return (
    <form className="enquiry" onSubmit={onSubmit}>
      <label className="field">
        <span>Your name</span>
        <input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={80} />
      </label>
      <label className="field">
        <span>What are you looking for?</span>
        <select name="property" required defaultValue={property}>
          <option value="" disabled>Choose one</option>
          {LISTINGS.map((l) => <option key={l.id} value={l.title}>{l.title}</option>)}
        </select>
      </label>
      <div className="field-pair">
        <label className="field">
          <span>Budget in rupees (optional)</span>
          <input name="budget" inputMode="numeric" maxLength={40} />
        </label>
        <label className="field">
          <span>Visit date (optional)</span>
          <input name="visit" type="date" />
        </label>
      </div>
      <button type="submit" className="btn btn-wa">
        <Icon name="chat" size={18} /> Continue on WhatsApp
      </button>
      <small>WhatsApp opens with your message ready. Nothing is sent until you press send there.</small>
    </form>
  );
}

export function Faqs({ items }) {
  const [open, setOpen] = React.useState(0);
  return (
    <div className="faq-list">
      {items.map(([q, a], i) => (
        <div className={`faq-item ${open === i ? 'open' : ''}`} key={q}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            <span>{q}</span>
            <Icon name="chevron-right" size={18} />
          </button>
          <div className="faq-panel" inert={open === i ? undefined : ''}>
            <div><p>{a}</p></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Countdown() {
  // Midnight on 1 February 2027 in Pakistan
  const days = Math.ceil((Date.parse('2027-02-01T00:00:00+05:00') - Date.now()) / 86400000);
  if (days <= 0) return null;
  return (
    <p className="countdown">
      <CountUp value={days} /> {days === 1 ? 'day until February 2027' : 'days until February 2027'}
    </p>
  );
}

export function Picture({ name, alt, sizes, className = '' }) {
  const { openImages } = useSite();
  return (
    <button type="button" className={'picture ' + className} aria-label={t('Enlarge: {0}', t(alt))} onClick={() => openImages([[name, alt]], 0)}>
      <Img name={name} alt={alt} sizes={sizes} loading="lazy" />
    </button>
  );
}
