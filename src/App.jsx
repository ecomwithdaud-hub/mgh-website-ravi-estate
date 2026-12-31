import React from 'react';
import { Icon, Social } from './icons.jsx';
import { LISTINGS, OFFICE, PAGES, PHONES, faqs, lac, metaFor, short } from './content.js';
import { LANG, LANGS, RTL, inLang, t } from './i18n/index.js';
import { Link, usePath } from './router.jsx';
import { A, Announce, Img, Num, Phones, SiteContext, Ur, WaLink, useSite } from './ui.jsx';
import { EMPTY_FILTER } from './pages/Properties.jsx';
import { Home } from './pages/Home.jsx';
import { Properties, Property } from './pages/Properties.jsx';
import { Overseas, Visit } from './pages/More.jsx';
import { About, Commercial, Contact, Gallery, Guide, Lifestyle, Location, News, NotFound, Precincts, Prices } from './pages/Pages.jsx';

const ROUTES = {
  '/': Home, '/properties': Properties, '/prices': Prices, '/precincts': Precincts,
  '/commercial': Commercial, '/lifestyle': Lifestyle, '/gallery': Gallery, '/location': Location,
  '/news': News, '/guide': Guide, '/overseas': Overseas, '/visit': Visit, '/about': About, '/contact': Contact,
};

// The header menu: a page, or a name with the pages that drop down under it.
// A third value picks a tab on the Properties page.
const MENU = [
  ['Home', '/'],
  ['Properties', [
    ['All properties', '/properties', 'All'],
    ['Residential', '/properties', 'Residential'],
    ['Commercial', '/commercial'],
    ['Precincts', '/precincts'],
    ['Zamindar file', '/properties', 'Zamindar file'],
  ]],
  ['Prices', [['Price list', '/prices'], ['Payment plan', '/prices#payment']]],
  ['Explore', [['Lifestyle', '/lifestyle'], ['Gallery', '/gallery'], ['Location', '/location']]],
  ['Buyer’s guide', [['Buying guide', '/guide'], ['Overseas buyers', '/overseas'], ['Book a visit', '/visit']]],
  ['About us', [['About Ravi Estate', '/about'], ['News', '/news'], ['Contact', '/contact']]],
];

// Language links and social pages, at the very top of every page
function TopStrip({ path }) {
  return (
    <div className="strip">
      <nav aria-label="Language">
        {LANGS.map((l) => (
          <a key={l.code} href={inLang(path, l.code)} lang={l.code} hrefLang={l.code} aria-current={l.code === LANG ? 'true' : undefined}>
            {l.name}
          </a>
        ))}
      </nav>
      <Social />
    </div>
  );
}

function Header() {
  const path = usePath();
  const { filter, setFilter } = useSite();
  const [menu, setMenu] = React.useState(false);
  const [open, setOpen] = React.useState(''); // name of the open drop-down
  const [compact, setCompact] = React.useState(false);
  const ref = React.useRef(null);

  React.useEffect(() => {
    setMenu(false);
    setOpen('');
  }, [path]);
  React.useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 40);
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setMenu(false);
      setOpen('');
    };
    const onDown = (e) => {
      if (!ref.current.contains(e.target)) setOpen('');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
    };
  }, []);
  const hover = (name) => (e) => e.pointerType === 'mouse' && setOpen(name);
  const here = (to, type) => path === to.split('#')[0] && !to.includes('#') && (!type || filter.type === type);
  const pages = (list) =>
    list.map(([name, to, type]) => (
      <Link
        key={name}
        to={to}
        aria-current={here(to, type) ? 'page' : undefined}
        onClick={() => {
          if (type) setFilter({ ...EMPTY_FILTER, type });
          setOpen('');
          setMenu(false);
        }}
      >
        {name}
      </Link>
    ));

  return (
    <header ref={ref} className={`top ${compact ? 'compact' : ''}`}>
      <div className="bar">
        <Link to="/" className="brand" aria-label="Ravi Estate home">
          <img src="/assets/mgh.png" alt="" width={160} height={187} />
          <img src="/assets/ravi.png" alt="Ravi Estate" width={260} height={140} />
        </Link>
        <nav aria-label="Main" className="nav-desktop">
          {MENU.map(([name, to]) =>
            typeof to === 'string' ? (
              <Link key={name} to={to}>{name}</Link>
            ) : (
              <div key={name} className="drop" onPointerEnter={hover(name)} onPointerLeave={hover('')}>
                <button
                  type="button"
                  aria-expanded={open === name}
                  data-here={to.some(([, p]) => p === path) || undefined}
                  onClick={(e) => setOpen((v) => (e.detail && window.matchMedia('(hover: hover)').matches ? name : v === name ? '' : name))}
                >
                  {name} <Icon name="chevron-down" size={15} />
                </button>
                {open === name && <div className="drop-list">{pages(to)}</div>}
              </div>
            )
          )}
        </nav>
        <a className="header-call" href={'tel:+92' + PHONES[0]}>
          <Icon name="phone" size={18} /> <Num n={PHONES[0]} />
        </a>
        <button type="button" className="menu-btn" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu((v) => !v)}>
          <Icon name={menu ? 'close' : 'menu'} size={24} />
        </button>
      </div>
      {menu && (
        <nav aria-label="Mobile" className="nav-mobile">
          {MENU.map(([name, to]) =>
            typeof to === 'string' ? (
              <Link key={name} to={to} onClick={() => setMenu(false)}>{name}</Link>
            ) : (
              <details key={name} name="menu">
                <summary>{name} <Icon name="chevron-down" size={18} /></summary>
                <div>{pages(to)}</div>
              </details>
            )
          )}
        </nav>
      )}
    </header>
  );
}

function Ticker() {
  const items = LISTINGS.filter((l) => l.price).map((l) => (
    <Link key={l.id} to={'/properties/' + l.id} tabIndex={-1}>
      {l.title} <b>{short(l.price)}</b>
    </Link>
  ));
  return (
    <div className="ticker" aria-hidden="true">
      <div>
        {[0, 1, 2, 3].map((n) => (
          <span key={n}>
            {items}
            <Link to="/news" tabIndex={-1}>
              Balloting expected <b>February 2027</b>
            </Link>
          </span>
        ))}
      </div>
    </div>
  );
}

function Footer() {
  const list = (from, to) =>
    PAGES.slice(from, to).map(([p, name]) => (
      <li key={p}>
        <Link to={p}>{name}</Link>
      </li>
    ));
  return (
    <footer>
      <div className="footer-grid">
        <div>
          <img src="/assets/ravi.png" alt="Ravi Estate" width={260} height={140} />
          <Ur>جہاں جھیل پہاڑوں سے ملتی ہے</Ur>
          <Social />
        </div>
        <ul>{list(0, 7)}</ul>
        <ul>{list(7, 14)}</ul>
        <div>
          <Phones />
          <p>{OFFICE}</p>
        </div>
      </div>
      <p>
        <small>Images include artist’s impressions of planned features. Prices are land cost only.</small>
      </p>
    </footer>
  );
}

function PhoneBar() {
  return (
    <nav className="phone-bar" aria-label="Quick links">
      <Link to="/"><Icon name="home" size={21} />Home</Link>
      <Link to="/properties"><Icon name="grid" size={21} />Properties</Link>
      <Link to="/prices"><Icon name="tag" size={21} />Prices</Link>
      <a href={'tel:+92' + PHONES[0]}><Icon name="phone" size={21} />Call</a>
      <WaLink className="bar-wa" message="please share MGH details."><Icon name="chat" size={21} />WhatsApp</WaLink>
    </nav>
  );
}

function Dock() {
  const [open, setOpen] = React.useState(false);
  const [q, setQ] = React.useState(null);
  return (
    <div className="dock">
      {open && (
        <div className="answers">
          <strong>Quick answers</strong>
          {faqs().map(([question, answer], i) => (
            <div key={question}>
              <button type="button" aria-expanded={q === i} onClick={() => setQ(q === i ? null : i)}>{question}</button>
              {q === i && <p>{answer}</p>}
            </div>
          ))}
          <WaLink className="btn btn-wa" message="I have a question about MGH.">Ask on WhatsApp</WaLink>
        </div>
      )}
      <button type="button" className="dock-btn" aria-expanded={open} aria-label={open ? 'Close quick answers' : 'Open quick answers'} onClick={() => setOpen((v) => !v)}>
        <Icon name={open ? 'close' : 'chat'} size={26} />
      </button>
    </div>
  );
}

function Shortlist({ saved, clear }) {
  if (!saved.length) return null;
  const items = LISTINGS.filter((l) => saved.includes(l.id));
  const text = 'I shortlisted these at MGH:\n' +
    items.map((l) => `• ${l.title}${l.price ? ' (Rs ' + lac(l.price) + ')' : ''}`).join('\n') +
    '\nPlease share availability and full charges.';
  return (
    <div className="shortlist" role="region" aria-label="Your shortlist">
      <span>{t('{0} saved', items.length)}</span>
      <WaLink className="btn btn-wa" message={text}>Send on WhatsApp</WaLink>
      <button type="button" onClick={clear}>Clear</button>
    </div>
  );
}

function Lightbox({ box, setBox }) {
  const closeRef = React.useRef(null);
  const { items, index } = box;
  const move = (d) => setBox((b) => b && { ...b, index: (b.index + d + b.items.length) % b.items.length });
  React.useEffect(() => {
    const opener = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeRef.current.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === 'Escape') setBox(null);
      if (e.key === 'ArrowRight') move(RTL ? -1 : 1);
      if (e.key === 'ArrowLeft') move(RTL ? 1 : -1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      opener?.focus?.({ preventScroll: true });
    };
  }, []);
  const [name, alt] = items[index];
  return (
    <div className="light" role="dialog" aria-modal="true" aria-label="Picture viewer" onClick={(e) => e.target === e.currentTarget && setBox(null)}>
      <figure>
        <Img key={name} name={name} alt={alt} />
        <figcaption>{alt}{items.length > 1 && t(' ({0} of {1})', index + 1, items.length)}</figcaption>
      </figure>
      <button ref={closeRef} type="button" className="light-close" aria-label="Close" onClick={() => setBox(null)}><Icon name="close" size={24} /></button>
      {items.length > 1 && (
        <>
          <button type="button" className="light-prev" aria-label="Previous picture" onClick={() => move(-1)}><Icon name="chevron-left" size={26} /></button>
          <button type="button" className="light-next" aria-label="Next picture" onClick={() => move(1)}><Icon name="chevron-right" size={26} /></button>
        </>
      )}
    </div>
  );
}

function savedFromStorage() {
  try {
    const ids = JSON.parse(localStorage.getItem('mgh-saved') || '[]');
    return LISTINGS.map((l) => l.id).filter((id) => ids.includes(id));
  } catch {
    return [];
  }
}

export default function App() {
  const path = usePath();
  const [saved, setSaved] = React.useState(savedFromStorage);
  const [filter, setFilter] = React.useState(EMPTY_FILTER);
  const [box, setBox] = React.useState(null);

  React.useEffect(() => {
    try {
      localStorage.setItem('mgh-saved', JSON.stringify(saved));
    } catch {
      // Private browsing can refuse storage; the shortlist still works until the page closes
    }
  }, [saved]);
  React.useEffect(() => {
    document.title = metaFor(path).title;
    setBox(null);
  }, [path]);

  const listing = LISTINGS.find((l) => path === '/properties/' + l.id);
  const Page = ROUTES[path] || (listing ? Property : NotFound);
  const site = {
    saved,
    toggleSaved: (id) => setSaved((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id])),
    filter,
    setFilter,
    openImages: (items, index) => setBox({ items, index }),
  };

  return (
    <SiteContext.Provider value={site}>
      <a className="skip" href="#main">Skip to content</a>
      <TopStrip path={path} />
      <Header />
      <Announce />
      <main id="main" tabIndex={-1} key={path}>
        <Page listing={listing} />
      </main>
      <Ticker />
      <Footer />
      <Shortlist saved={saved} clear={() => setSaved([])} />
      <Dock />
      <PhoneBar />
      {box && <Lightbox box={box} setBox={setBox} />}
    </SiteContext.Provider>
  );
}
