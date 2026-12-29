import React from 'react';
import {
  Countdown, EMPTY_FILTER, Finder, HeroFinder, LiveMap, QuickAnswers, SampleTrust, Shortlist,
  Steps, Tools,
} from './Extras.jsx';
import { LISTINGS, SHOW_SAMPLES } from './content.js';

const A = {
  cover: '/assets/cover.webp',
  street: '/assets/street.webp',
  gate: '/assets/gate.webp',
  night: '/assets/night.webp',
  map: '/assets/map.webp',
  lake: '/assets/lake.webp',
  g0: '/assets/g0.webp',
  g1: '/assets/g1.webp',
  g2: '/assets/g2.webp',
  g3: '/assets/g3.webp',
  g4: '/assets/g4.webp',
  g5: '/assets/g5.webp',
  p1: '/assets/p1.webp',
  p2: '/assets/p2.webp',
  p3: '/assets/p3.webp',
  p4: '/assets/p4.webp',
  p5: '/assets/p5.webp',
  p6: '/assets/p6.webp',
  apt: '/assets/apt.webp',
  farm: '/assets/farm.webp',
  mall: '/assets/mall.webp',
  bay: '/assets/bay.webp',
  high: '/assets/high.webp',
  mgh: '/assets/mgh.png',
  ravi: '/assets/ravi.png',
  poster: '/assets/poster.webp',
  dam: '/assets/dam.webp',
  video: '/assets/video.mp4',
  heroVideo: '/assets/hero-mobile.mp4',
};

const wa = (t) =>
  'https://wa.me/923004154156?text=' + encodeURIComponent('Assalam o Alaikum, ' + t);

const PH = ['3004154156', '3204154156', '3354154156'];

const NAV = [
  ['pricing', 'Prices'],
  ['tools', 'Calculator'],
  ['precincts', 'Precincts'],
  ['commercial', 'Commercial'],
  ['gallery', 'Gallery'],
  ['location', 'Location'],
  ['enquiry', 'Send an enquiry'],
  ['faq', 'Before you buy'],
  ['contact', 'Contact'],
];

const onActivate = (fn) => (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    fn();
  }
};

const HERO_SLIDES = ['cover', 'lake', 'night'];

const GALLERY = [
  { key: 'g0', alt: 'Aerial view of MGH homes and Mangla Lake', w: 1080, h: 763 },
  { key: 'g1', alt: 'Red-roofed villas at MGH at sunset', w: 1080, h: 763 },
  { key: 'g2', alt: 'Villas on the hillside at MGH', w: 1080, h: 763 },
  { key: 'g3', alt: 'MGH homes between green hills and the lake', w: 1080, h: 763 },
  { key: 'g4', alt: 'Homes above the water at Mangla Lake', w: 1080, h: 763 },
  { key: 'g5', alt: 'Rows of white villas with red roofs', w: 1080, h: 763 },
  { key: 'night', alt: 'Lakeside development lit up at night, artist’s impression', w: 1360, h: 902 },
  { key: 'street', alt: 'Road through the MGH villas', w: 1400, h: 785 },
  { key: 'gate', alt: 'MGH entrance gate', w: 1016, h: 1016 },
  { key: 'lake', alt: 'Villas overlooking Mangla Lake', w: 1400, h: 842 },
  { key: 'dam', alt: 'Mangla Dam', w: 926, h: 578 },
];

const FACILITIES = [
  { name: 'Parasailing', icon: 'wind' },
  { name: 'Jet ski', icon: 'wave' },
  { name: 'Golf club', icon: 'flag' },
  { name: 'Boating', icon: 'anchor' },
  { name: 'Fishing', icon: 'fish' },
  { name: 'Horse riding', icon: 'compass' },
  { name: 'Hospital', icon: 'heart' },
  { name: 'School', icon: 'book' },
  { name: 'Supermarket', icon: 'bag' },
  { name: 'Smart homes', icon: 'cpu' },
  { name: 'Power backup', icon: 'bolt' },
];

const FAQS = [
  [
    'Which plots are ready?',
    'Residential and commercial plots in Precinct 1. Confirm the exact plot number on site.',
  ],
  [
    'What files are available?',
    'Zamindar file in 5 Marla. Affidavit files in 5 Marla, 10 Marla and 1 Kanal.',
  ],
  [
    'What should I check?',
    'Verify the file or plot with the MGH office, and get price, charges and transfer terms in writing before paying.',
  ],
];

const ROAD_STATS = [
  { value: 100, suffix: ' km', label: 'from Islamabad' },
  { value: 200, suffix: ' km', label: 'from Lahore' },
  {
    value: 35,
    suffix: ' minutes',
    label: 'to Islamabad, projected once the Kharian–Islamabad Motorway opens',
  },
];

function Icon({ name, size = 16, className = '' }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className,
    'aria-hidden': true,
  };
  switch (name) {
    case 'phone':
      return (
        <svg {...props}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
    case 'pin':
      return (
        <svg {...props}>
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case 'chat':
      return (
        <svg {...props}>
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      );
    case 'chevron-down':
      return (
        <svg {...props}>
          <polyline points="6 9 12 15 18 9" />
        </svg>
      );
    case 'chevron-right':
      return (
        <svg {...props}>
          <polyline points="9 18 15 12 9 6" />
        </svg>
      );
    case 'chevron-left':
      return (
        <svg {...props}>
          <polyline points="15 18 9 12 15 6" />
        </svg>
      );
    case 'menu':
      return (
        <svg {...props}>
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      );
    case 'close':
      return (
        <svg {...props}>
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      );
    case 'wind':
      return (
        <svg {...props}>
          <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
        </svg>
      );
    case 'wave':
      return (
        <svg {...props}>
          <path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
          <path d="M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
        </svg>
      );
    case 'flag':
      return (
        <svg {...props}>
          <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
          <line x1="4" y1="22" x2="4" y2="15" />
        </svg>
      );
    case 'anchor':
      return (
        <svg {...props}>
          <circle cx="12" cy="5" r="3" />
          <line x1="12" y1="22" x2="12" y2="8" />
          <path d="M5 12H2a10 10 0 0 0 20 0h-3" />
        </svg>
      );
    case 'fish':
      return (
        <svg {...props}>
          <path d="M18 12c-3 4-7 5-12 2l-4 2 1-4-1-4 4 2c5-3 9-2 12 2z" />
          <circle cx="14" cy="11" r="1" />
        </svg>
      );
    case 'compass':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      );
    case 'heart':
      return (
        <svg {...props}>
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      );
    case 'book':
      return (
        <svg {...props}>
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      );
    case 'bag':
      return (
        <svg {...props}>
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      );
    case 'cpu':
      return (
        <svg {...props}>
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      );
    case 'bolt':
      return (
        <svg {...props}>
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    default:
      return null;
  }
}

function WaLink({ text, message, className = 'btn', children }) {
  return (
    <a className={className} href={wa(message)} target="_blank" rel="noopener">
      {children || text}
    </a>
  );
}

function Phones() {
  return (
    <div className="phone-list">
      {PH.map((n) => (
        <a key={n} className="contact-line" href={'tel:+92' + n}>
          <Icon name="phone" size={16} />
          <span>{'+92 ' + n.slice(0, 3) + ' ' + n.slice(3)}</span>
        </a>
      ))}
    </div>
  );
}

// Icons: Font Awesome Free (CC BY 4.0)
function Social() {
  const items = [
    [
      'fb',
      'Ravi Estate on Facebook',
      'https://www.facebook.com/p/Ravi-Estate-61566842098280/',
      '0 0 320 512',
      'M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z',
    ],
    [
      'ig',
      'Ravi Estate on Instagram',
      'https://www.instagram.com/ravi_estate.pk',
      '0 0 448 512',
      'M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z',
    ],
  ];
  return (
    <span className="soc">
      {items.map(([c, l, u, v, d]) => (
        <a key={c} className={c} href={u} aria-label={l} target="_blank" rel="noopener">
          <svg viewBox={v} width={18} height={18} fill="currentColor" aria-hidden="true">
            <path d={d} />
          </svg>
        </a>
      ))}
    </span>
  );
}

function Cta({ title, message }) {
  return (
    <div className="cta rv">
      <h3>{title}</h3>
      <div className="cta-actions">
        <WaLink text="WhatsApp Ravi Estate" message={message} />
        <a className="btn" href="tel:+923004154156">
          Call 0300-4154156
        </a>
      </div>
    </div>
  );
}

// Silent opening video for phones; the cover picture stays underneath until it plays
function HeroVideo() {
  const [show, setShow] = React.useState(false);
  const [playing, setPlaying] = React.useState(false);
  const ref = React.useRef(null);

  React.useEffect(() => {
    setShow(
      window.matchMedia('(max-width: 760px)').matches &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
        !navigator.connection?.saveData
    );
  }, []);

  React.useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // React does not write the muted attribute, which phones need for autoplay
    video.muted = true;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    obs.observe(video);
    return () => obs.disconnect();
  }, [show]);

  if (!show) return null;
  return (
    <video
      ref={ref}
      className={`hero-video ${playing ? 'playing' : ''}`}
      src={A.heroVideo}
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setPlaying(true)}
    />
  );
}

function EnquiryForm() {
  const onSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k) => data.get(k).trim();
    const lines = [`my name is ${get('name')}.`, `I am interested in: ${get('property')}.`];
    if (get('budget')) lines.push(`My budget is Rs ${get('budget')}.`);
    lines.push('Please share availability and full charges.');
    const url = wa(lines.join('\n'));
    const tab = window.open(url, '_blank');
    if (tab) tab.opener = null;
    else window.location.href = url;
  };

  return (
    <form className="enquiry" onSubmit={onSubmit}>
      <label>
        Your name
        <input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={80} />
      </label>
      <label>
        What are you looking for?
        <select name="property" required defaultValue="">
          <option value="" disabled>
            Choose one
          </option>
          {LISTINGS.map((l) => (
            <option key={l.id}>{l.title}</option>
          ))}
        </select>
      </label>
      <label>
        Budget in rupees (optional)
        <input name="budget" inputMode="numeric" maxLength={40} />
      </label>
      <button type="submit" className="btn">
        <Icon name="chat" size={18} />
        Continue on WhatsApp
      </button>
    </form>
  );
}

function App() {
  const [introDone, setIntroDone] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [lightbox, setLightbox] = React.useState(null); // { items: [{src, alt}], index: number }
  const [openFaq, setOpenFaq] = React.useState(null);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [dockOpen, setDockOpen] = React.useState(false);
  const [filter, setFilter] = React.useState(EMPTY_FILTER);
  const [slide, setSlide] = React.useState(0);
  const [saved, setSaved] = React.useState(() => {
    try {
      const ids = JSON.parse(localStorage.getItem('mgh-shortlist') || '[]');
      return LISTINGS.map((l) => l.id).filter((id) => ids.includes(id));
    } catch {
      return [];
    }
  });
  const [statsStarted, setStatsStarted] = React.useState(false);
  const [statVals, setStatVals] = React.useState([0, 0, 0]);
  const heroBgRef = React.useRef(null);
  const statsRef = React.useRef(null);
  const menuBtnRef = React.useRef(null);
  const lightCloseRef = React.useRef(null);
  const lightboxOpen = lightbox !== null;

  React.useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setIntroDone(true);
    } else {
      const t = setTimeout(() => setIntroDone(true), 950);
      return () => clearTimeout(t);
    }
  }, []);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04 }
    );
    document.querySelectorAll('.rv').forEach((el) => observer.observe(el));

    const statsObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStatsStarted(true);
            statsObs.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );
    if (statsRef.current) statsObs.observe(statsRef.current);

    const onScroll = () => {
      const y = window.scrollY;
      const bar = document.getElementById('bar');
      const max = document.body.scrollHeight - window.innerHeight;
      if (bar && max > 0) bar.style.width = (100 * y) / max + '%';

      const heroEl = document.querySelector('.hero');
      const heroThreshold = heroEl ? Math.max(120, heroEl.offsetHeight - 90) : 400;
      setScrolled(y > heroThreshold);

      if (heroBgRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const offset = Math.min(y * 0.24, 180);
        heroBgRef.current.style.transform = `translate3d(0, ${offset}px, 0) scale(1.1)`;
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      statsObs.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  React.useEffect(() => {
    if (!statsStarted) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setStatVals(ROAD_STATS.map((s) => s.value));
      return;
    }
    const duration = 1200;
    const start = performance.now();
    let raf;
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setStatVals(ROAD_STATS.map((s) => Math.round(s.value * eased)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [statsStarted]);

  React.useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight')
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null
        );
      if (e.key === 'ArrowLeft')
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index - 1 + prev.items.length) % prev.items.length }
            : null
        );
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  React.useEffect(() => {
    try {
      localStorage.setItem('mgh-shortlist', JSON.stringify(saved));
    } catch {
      // Private browsing can refuse storage; the shortlist still works until the page closes
    }
  }, [saved]);

  // Cross-fade the opening pictures on larger screens; phones play the video instead
  React.useEffect(() => {
    if (!window.matchMedia('(min-width: 761px) and (prefers-reduced-motion: no-preference)').matches)
      return;
    const t = setInterval(() => {
      if (!document.hidden) setSlide((n) => n + 1);
    }, 3500);
    return () => clearInterval(t);
  }, []);

  const toggleSaved = (id) =>
    setSaved((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  // Hold the page still behind the image viewer and return focus when it closes
  React.useEffect(() => {
    if (!lightboxOpen) return;
    const opener = document.activeElement;
    document.body.style.overflow = 'hidden';
    lightCloseRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = '';
      opener?.focus?.({ preventScroll: true });
    };
  }, [lightboxOpen]);

  React.useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setMenuOpen(false);
      menuBtnRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const openSingle = (key, alt) =>
    setLightbox({ items: [{ src: A[key], alt }], index: 0 });

  const openGallery = (idx) =>
    setLightbox({
      items: GALLERY.map((g) => ({ src: A[g.key], alt: g.alt })),
      index: idx,
    });

  const renderCards = (list, variant = '') => (
    <div className={`cards rv-stagger ${variant ? 'cards-' + variant : ''}`}>
      {list.map(([k, t, d, tag], idx) => {
        const isReady = tag === 'Plots ready';
        return (
          <article
            className={`card ${isReady ? 'card-ready' : ''}`}
            key={t}
            style={{ '--i': idx }}
          >
            <div className="card-media">
              <img
                src={A[k]}
                alt={t}
                loading="lazy"
                tabIndex={0}
                role="button"
                aria-label={'Enlarge picture of ' + t}
                onClick={() => openSingle(k, t)}
                onKeyDown={onActivate(() => openSingle(k, t))}
              />
            </div>
            <div className="card-body">
              <h3>{t}</h3>
              {tag && (
                <span className={`badge ${isReady ? 'badge-ready' : 'badge-dev'}`}>
                  {tag}
                </span>
              )}
              <p>{d}</p>
              <WaLink
                text={'Ask about ' + t}
                message={'please send me details of ' + t + ' at MGH.'}
              />
            </div>
          </article>
        );
      })}
    </div>
  );

  return (
    <>
      <div id="bar" />

      {!introDone && (
        <div className="intro-overlay" aria-hidden="true">
          <div className="intro-logo-wrap">
            <img src={A.mgh} alt="" className="intro-logo" />
          </div>
        </div>
      )}

      <header className={`top ${scrolled ? 'scrolled' : ''}`}>
        <img src={A.mgh} alt="MGH Pakistan" className="nav-logo" />
        <nav aria-label="Primary">
          {NAV.slice(0, 6).map(([i, t]) => (
            <a key={i} href={'#' + i}>
              {t}
            </a>
          ))}
        </nav>
        <div className="nav-right">
          <img src={A.ravi} alt="Ravi Estate" className="nav-ravi" />
          <Social />
          <WaLink text="Get prices" message="please share MGH prices." />
          <button
            ref={menuBtnRef}
            type="button"
            className="menu-btn"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={24} />
          </button>
        </div>
        {menuOpen && (
          <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
            {NAV.map(([i, t]) => (
              <a key={i} href={'#' + i} onClick={() => setMenuOpen(false)}>
                {t}
              </a>
            ))}
          </nav>
        )}
      </header>

      <div className="note">
        Announcement: 10 Marla and 1 Kanal balloting and location reveal expected in February 2027
      </div>

      <div className="hero">
        <div ref={heroBgRef} className="bg" role="img" aria-label="Villas beside Mangla Lake">
          {HERO_SLIDES.map(
            (k, i) =>
              // Later pictures load on the first tick, one tick before they can show
              (i === 0 || slide > 0) && (
                <img
                  key={k}
                  src={A[k]}
                  alt=""
                  className={Math.floor(slide / 2) % HERO_SLIDES.length === i ? 'on' : ''}
                  fetchPriority={i === 0 ? 'high' : 'auto'}
                />
              )
          )}
        </div>
        <HeroVideo />
        <div className="hero-content">
          <h1 className="hero-seq" style={{ '--d': '0.15s' }}>
            Wake up to Mangla Lake
          </h1>
          <p className="hero-sub hero-seq" style={{ '--d': '0.3s' }}>
            Built for the life you imagine
          </p>
          <p className="hero-desc hero-seq" style={{ '--d': '0.45s' }}>
            Residential and commercial property at MGH Pakistan. Plots ready in Precinct 1. Files
            in 5 Marla, 10 Marla and 1 Kanal.
          </p>
          <div className="hero-actions hero-seq" style={{ '--d': '0.6s' }}>
            <WaLink text="Get prices on WhatsApp" message="please share MGH prices." />
            <a className="btn btn-outline" href="tel:+923004154156">
              Call now
            </a>
          </div>
        </div>
        <HeroFinder filter={filter} setFilter={setFilter} />
      </div>

      <div className="marquee" aria-hidden="true">
        <div>
          {[...FACILITIES, ...FACILITIES].map((f, i) => (
            <span key={i}>
              <Icon name={f.icon} size={18} />
              {f.name}
            </span>
          ))}
        </div>
      </div>

      <section id="city" className="two rv">
        <div>
          <h2>A city in the making</h2>
          <p>
            MGH brings homes, commerce and leisure to the hills around Mangla Lake, with community
            parks, community centres, underground electrification and a wide sector road network.
          </p>
          <p>
            Its plan covers villas, apartments, farmhouses, smart homes, malls, high street shops
            and hotels.
          </p>
          <WaLink text="Book a site visit" message="I want to visit MGH." />
        </div>
        <div className="video-frame">
          <video
            src={A.video}
            controls
            playsInline
            preload="metadata"
            poster={A.lake}
          />
        </div>
      </section>

      <div className="band">
        <section id="pricing" className="rv">
          <h2>Find your place at MGH</h2>
          <p>Tap the heart to build a shortlist, then send it to us in one message.</p>
          <Finder
            assets={A}
            wa={wa}
            filter={filter}
            setFilter={setFilter}
            saved={saved}
            toggleSaved={toggleSaved}
            openImage={openSingle}
          />
          <p>Open land available. Land for societies.</p>
          <p>
            <small>
              Land cost only as listed. Ask about development, transfer and other charges before
              paying.
            </small>
          </p>
          <WaLink
            text="Ask about open land"
            message="I am interested in open land for a society."
          />
        </section>
      </div>

      <section id="tools" className="rv">
        <h2>Work out the numbers</h2>
        <Tools wa={wa} />
      </section>

      <div className="band">
        <section id="steps" className="rv">
          <h2>How buying works</h2>
          <Steps />
        </section>
      </div>

      <section id="enquiry" className="two rv">
        <div>
          <h2>Tell us what you need</h2>
          <p>
            Fill this in and WhatsApp opens with your message ready to send to Ravi Estate. Nothing
            is sent until you press send there.
          </p>
        </div>
        <EnquiryForm />
      </section>

      <section id="facts" className="rv">
        <h2>Project facts</h2>
        <p>
          MGH Pakistan at Mangla is billed as Pakistan’s first and biggest lake view housing
          project.
        </p>
        <h3>Location</h3>
        <p>7 KM Mangla Gaddari Road, Mangla Cantt, Jhelum</p>
        <a
          className="btn"
          target="_blank"
          rel="noopener"
          href={
            'https://www.google.com/maps/search/?api=1&query=' +
            encodeURIComponent('MGH Pakistan, Mangla Gaddari Road, Mangla Cantt, Jhelum')
          }
        >
          Open in Google Maps
        </a>
        <h3 style={{ marginTop: 40 }}>Facilities and activities</h3>
        <ul className="chips rv-stagger">
          {FACILITIES.map((f, idx) => (
            <li key={f.name} style={{ '--i': idx }}>
              <Icon name={f.icon} size={16} className="chip-icon" />
              <span>{f.name}</span>
            </li>
          ))}
        </ul>
        <p>Ask which facilities are open today and which are planned.</p>
        <WaLink
          text="Ask about facilities"
          message="which MGH facilities are open today?"
        />
      </section>

      <section id="precincts" className="rv">
        <h2>Six precincts</h2>
        <p>
          Precinct 1 has residential and commercial plots ready. Precincts 2 to 6 are under
          development, and their pictures show the vision.
        </p>
        {renderCards([
          ['p1', 'Precinct 1', 'Serene, peaceful living with a touch of luxury.', 'Plots ready'],
          ['p2', 'Precinct 2', 'Nature and luxury, with views of Mangla Lake.', 'Under development'],
          [
            'p3',
            'Precinct 3',
            'Planned smart homes with AI and remote-control features.',
            'Under development',
          ],
          [
            'p4',
            'Precinct 4',
            'A planned collection of luxury villas and modern houses.',
            'Under development',
          ],
          [
            'p5',
            'Precinct 5',
            'Planned designer farmhouses with dense plantation around them.',
            'Under development',
          ],
          ['p6', 'Precinct 6', 'Planned international-style luxury resort.', 'Under development'],
        ])}
      </section>

      <Cta
        title="Want a plot you can see today?"
        message="I am interested in a ready plot in Precinct 1."
      />

      <section id="living" className="rv">
        <h2>Luxury living</h2>
        {renderCards(
          [
            ['apt', 'Luxury apartments', 'Modern amenities and wide views.'],
            ['farm', 'MGH farmhouses', 'Quiet settings for rest, among green landscapes.'],
          ],
          'living'
        )}
      </section>

      <div className="band">
        <section id="commercial" className="rv">
          <h2>Commercial ventures</h2>
          <p>
            Space for retail, dining and offices. Commercial plots come in 4 Marla, 8 Marla and 1
            Kanal, with ready plots in Precinct 1. Signature hotels are part of the vision.
          </p>
          {renderCards(
            [
              ['mall', 'MGH Mall', 'A planned mall for shopping brands.'],
              ['bay', 'Business Bay', 'A planned business address by the water.'],
              [
                'high',
                'High Street Commercial',
                'Planned shops and offices along a high street.',
              ],
            ],
            'commercial'
          )}
        </section>
      </div>

      <section id="gallery" className="rv">
        <h2>Gallery and vision</h2>
        <p>Tap any picture to enlarge it.</p>
        <div className="gal rv-stagger">
          {GALLERY.map((g, i) => (
            <div
              className="gal-item"
              key={g.key}
              style={{ '--i': i }}
              tabIndex={0}
              role="button"
              aria-label={'Open ' + g.alt}
              onClick={() => openGallery(i)}
              onKeyDown={onActivate(() => openGallery(i))}
            >
              <img src={A[g.key]} alt={g.alt} width={g.w} height={g.h} loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      <Cta
        title="Seen something you like?"
        message="I saw the MGH gallery and want more information."
      />

      <div className="band">
        <section id="news" className="rv">
          <h2>February 2027</h2>
          <div className="two">
            <div>
              <p>
                Balloting and location for 10 Marla and 1 Kanal are expected to be revealed in
                February 2027.
              </p>
              <Countdown />
              <WaLink
                text="Tell me when it is announced"
                message="please update me about the 10 Marla and 1 Kanal balloting."
              />
            </div>
            <div className="poster-glow">
              <img
                src={A.poster}
                alt="Ravi Estate announcement for 10 Marla and 1 Kanal, February 2027"
                role="button"
                width={1254}
                height={1254}
                loading="lazy"
                tabIndex={0}
                onClick={() =>
                  openSingle(
                    'poster',
                    'Ravi Estate announcement for 10 Marla and 1 Kanal, February 2027'
                  )
                }
                onKeyDown={onActivate(() =>
                  openSingle(
                    'poster',
                    'Ravi Estate announcement for 10 Marla and 1 Kanal, February 2027'
                  )
                )}
              />
            </div>
          </div>
        </section>
      </div>

      <section id="location" className="rv">
        <h2>Location</h2>
        <div className="two">
          <ul ref={statsRef} className="road">
            {ROAD_STATS.map((s, i) => (
              <li key={s.label}>
                <b>{statVals[i] + s.suffix}</b>
                {s.label}
              </li>
            ))}
          </ul>
          <div className="map-wrap">
            <img
              src={A.map}
              alt="Location map of MGH"
              role="button"
              width={1344}
              height={756}
              loading="lazy"
              tabIndex={0}
              onClick={() => openSingle('map', 'Location map of MGH')}
              onKeyDown={onActivate(() => openSingle('map', 'Location map of MGH'))}
            />
          </div>
        </div>
        <div className="map-actions">
          <WaLink
            text="Send me directions"
            message="please send me the MGH site location."
          />
          <LiveMap />
        </div>
      </section>

      {SHOW_SAMPLES && <SampleTrust />}

      <section id="faq" className="rv">
        <h2>Before you buy</h2>
        <div className="faq-list">
          {FAQS.map(([q, a], idx) => {
            const isOpen = openFaq === idx;
            return (
              <div className={`faq-item ${isOpen ? 'open' : ''}`} key={q}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{q}</span>
                  <Icon name="chevron-right" size={18} className="faq-arrow" />
                </button>
                <div className="faq-panel">
                  <div>
                    <p>{a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <Cta
        title="Talk to Nawaz Lashari, Ravi Estate"
        message="I would like to speak about MGH."
      />

      <section id="contact" className="rv">
        <h2>Contact Ravi Estate</h2>
        <p className="contact-name">Mr. Nawaz Lashari</p>
        <Phones />
        <p className="contact-line">
          <Icon name="pin" size={16} />
          <span>98-D, DHA Phase 8, Broadway Commercial, Lahore</span>
        </p>
        <div style={{ margin: '14px 0' }}>
          <Social />
        </div>
        <p>
          <WaLink text="WhatsApp us" message="I want to speak about MGH." />
        </p>
      </section>

      <footer>
        <img src={A.ravi} alt="Ravi Estate" />
        <Phones />
        <p className="contact-line footer-addr">
          <Icon name="pin" size={16} />
          <span>98-D, DHA Phase 8, Broadway Commercial, Lahore</span>
        </p>
        <div style={{ margin: '12px 0' }}>
          <Social />
        </div>
        <p>
          <small>Images include artist’s impressions of planned features.</small>
        </p>
      </footer>

      <Shortlist saved={saved} clear={() => setSaved([])} wa={wa} />

      <div className={`dock-bubble ${dockOpen ? 'open' : ''} ${scrolled ? '' : 'at-top'}`}>
        {dockOpen && (
          <div className="dock-menu">
            <QuickAnswers />
            <a className="btn dock-item" href="tel:+923004154156">
              <Icon name="phone" size={16} />
              <span>Call now</span>
            </a>
            <WaLink
              className="btn dock-item dock-wa"
              message="please share MGH details."
            >
              <Icon name="chat" size={16} />
              <span>WhatsApp</span>
            </WaLink>
          </div>
        )}
        <button
          type="button"
          className="bubble-btn"
          aria-label={dockOpen ? 'Close contact options' : 'Contact Ravi Estate'}
          aria-expanded={dockOpen}
          onClick={() => setDockOpen((v) => !v)}
        >
          <Icon name={dockOpen ? 'close' : 'chat'} size={24} />
        </button>
      </div>

      {lightbox && (
        <div
          className="light"
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onClick={() => setLightbox(null)}
        >
          <button
            ref={lightCloseRef}
            type="button"
            className="light-close"
            aria-label="Close lightbox"
            onClick={() => setLightbox(null)}
          >
            <Icon name="close" size={24} />
          </button>
          {lightbox.items.length > 1 && (
            <button
              type="button"
              className="light-nav light-prev"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((prev) => ({
                  ...prev,
                  index: (prev.index - 1 + prev.items.length) % prev.items.length,
                }));
              }}
            >
              <Icon name="chevron-left" size={26} />
            </button>
          )}
          <img
            key={lightbox.items[lightbox.index].src}
            src={lightbox.items[lightbox.index].src}
            alt={lightbox.items[lightbox.index].alt}
            onClick={(e) => e.stopPropagation()}
          />
          {lightbox.items.length > 1 && (
            <>
              <button
                type="button"
                className="light-nav light-next"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox((prev) => ({
                    ...prev,
                    index: (prev.index + 1) % prev.items.length,
                  }));
                }}
              >
                <Icon name="chevron-right" size={26} />
              </button>
              <div className="light-count" onClick={(e) => e.stopPropagation()}>
                {lightbox.index + 1} / {lightbox.items.length}
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}

export default App;
