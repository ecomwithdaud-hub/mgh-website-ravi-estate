import React from 'react';
import { LISTINGS, PARTS, PRECINCTS, STEPS, faqs, lacs, statusOf } from '../content.js';
import { t as say } from '../i18n/index.js';
import { Icon } from '../icons.jsx';
import { Link, navigate } from '../router.jsx';
import { Announce, Carousel, Clip, CountUp, Countdown, EnquiryForm, Faqs, Img, Picture, PlotCard, Reveal, Section, Ur, WaLink, useSite } from '../ui.jsx';
import { AbroadPrices } from '../overseas.jsx';
import { SatelliteMap } from '../maps.jsx';
import { Sunset } from '../sunset.jsx';
import { EMPTY_FILTER, FilterBar, matches } from './Properties.jsx';

const SLIDES = [
  ['lake', 'Wake up to Mangla Lake', 'جہاں جھیل پہاڑوں سے ملتی ہے'],
  ['villas', 'Build the home your family deserves', 'اپنے خاندان کے لیے اپنا گھر'],
  ['sunset', 'Evenings above the water', 'سکون بھری شامیں'],
  ['night', 'A city in the making', 'ایک نیا شہر بن رہا ہے'],
];

const HEX = [
  ['/properties', 'Plots and land', 'grid'],
  ['/commercial', 'Commercial', 'bag'],
  ['/lifestyle', 'Lifestyle', 'wave'],
  ['/location', 'Location', 'pin'],
  ['/guide', 'How to buy', 'book'],
  ['/prices', 'Prices', 'tag'],
];

const lowest = () => Math.min(...LISTINGS.filter((l) => l.price).map((l) => l.price));

function Hero() {
  const [n, setN] = React.useState(0);
  // Later pictures start loading once the page has settled
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => {
    const t = setTimeout(() => setReady(true), 2000);
    return () => clearTimeout(t);
  }, []);
  React.useEffect(() => {
    const t = setInterval(() => !document.hidden && setN((v) => (v + 1) % SLIDES.length), 6500);
    return () => clearInterval(t);
  }, [n]);
  const search = React.useRef(null);
  // On phones the matches sit below the fold, so bring them up under the tabs
  const showMatches = () => window.innerWidth < 760 && search.current.scrollIntoView();
  const { filter } = useSite();
  const count = LISTINGS.filter((l) => matches(l, filter)).length;
  return (
    <div className="hero">
      {SLIDES.map(([img], i) => (i === 0 || ready) && (
        <Img key={img} name={img} sizes="max(100vw, 150vh)" alt="" className={`slide ${n === i ? 'on' : ''}`} fetchPriority={i ? 'low' : 'high'} />
      ))}
      <div className="hero-in">
        <div className="hero-text">
          <div key={n} className="hero-words">
            <h1>{SLIDES[n][1]}</h1>
            <Ur>{SLIDES[n][2]}</Ur>
          </div>
          <p>Pakistan’s first lake view project, with 2.5 to 3 km of land on the GT Road.{lowest() < Infinity && say(' From Rs {0}.', lacs(lowest()))}</p>
          <div className="actions">
            <WaLink className="btn btn-wa" message="please share MGH prices."><Icon name="chat" size={18} /> Get prices</WaLink>
            <Link className="btn btn-glass" to="/properties">See properties</Link>
          </div>
          <div className="dots">
            {SLIDES.map(([img, t], i) => (
              <button key={img} type="button" aria-label={say('Show: {0}', say(t))} aria-current={n === i} onClick={() => setN(i)} />
            ))}
          </div>
        </div>
        <nav className="hexes" aria-label="Explore">
          <span className="hex hex-mid"><img src="/assets/mgh.png" alt="MGH Pakistan" width={160} height={187} /></span>
          {HEX.map(([to, t, icon], i) => (
            <Link key={to} to={to} className={`hex hex-${i}`} style={{ '--i': i }}><Icon name={icon} size={26} />{t}</Link>
          ))}
        </nav>
      </div>
      <div className="hero-search" ref={search}>
        <FilterBar onPick={showMatches}>
          <button type="button" className="btn" onClick={() => navigate('/properties')}>
            {count ? say(count === 1 ? 'Show 1 match' : 'Show {0} matches', count) : 'No exact match'}
          </button>
        </FilterBar>
      </div>
    </div>
  );
}

// Plots that match the search in the hero, right under it
function Matches() {
  const { filter, setFilter } = useSite();
  const shown = LISTINGS.filter((l) => matches(l, filter));
  return (
    <Section tone="sand" className="matches" title={filter.type === 'All' ? 'Plots and land on offer' : filter.type} more={['/properties', 'All properties']}>
      {shown.length ? (
        <Carousel key={Object.values(filter).join()} label="Plots and land">{shown.map((l) => <PlotCard key={l.id} l={l} />)}</Carousel>
      ) : (
        <div className="empty">
          <p>Nothing listed matches all three. Try another size, or ask us directly.</p>
          <button type="button" className="btn" onClick={() => setFilter(EMPTY_FILTER)}>Clear filters</button>
        </div>
      )}
    </Section>
  );
}

// The land between the two roads
export function GtFront() {
  return (
    <Section tone="lake" className="split gt-front" id="gt-road">
      <Reveal from="left">
        <h2>A huge front on the GT Road</h2>
        <p className="gt-km">2.5 to 3 km</p>
        <p>After Lake View, this is the second strength of MGH. The land of Precincts 3 to 6 is one patch, with the GT Road at one end and the upcoming M-13 motorway at the other.</p>
        <p>It is undeveloped today. We announce the exact location in February 2027.</p>
        <div className="actions">
          <Link className="btn" to="/prices">See land prices</Link>
          <WaLink className="btn btn-wa" message="please tell me about the GT Road land at MGH.">Ask about GT Road land</WaLink>
        </div>
      </Reveal>
      <Reveal from="right" className="roads">
        <p className="road road-m13">M-13 motorway, upcoming</p>
        <div className="road-land"><b>MGH GT Road land</b><span>Precincts 3, 4, 5 and 6</span></div>
        <p className="road-km"><span>2.5 to 3 km</span></p>
        <p className="road road-gt">GT Road</p>
        <small>A sketch, not to scale.</small>
      </Reveal>
    </Section>
  );
}

export function Parts() {
  return (
    <div className="paths">
      {PARTS.map(([name, line, facts, img, to, go], i) => (
        <Reveal key={name} delay={i}>
          <Link to={to} className="path">
            <span className="arch"><Img name={img} alt="" loading="lazy" /></span>
            <h3>{name}</h3>
            <p>{line}</p>
            <ul>{facts.map((f) => <li key={f}>{f}</li>)}</ul>
            <span className="more">{go} <Icon name="arrow" size={18} /></span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

export const REELS = [
  ['hero-mobile', 'clip-lake', 'The lake'],
  ['clip-gate', 'clip-gate', 'The entrance'],
  ['clip-boats', 'clip-boats', 'Evenings by the water'],
];

export function PrecinctTiles() {
  return (
    <div className="precinct-tiles">
      {PRECINCTS.map((p, i) => (
        <Reveal key={p.n} delay={i % 3} from="zoom">
          <Link to="/precincts" className="tile">
            <Img name={p.img} alt="" loading="lazy" />
            <span><b>{p.title}</b>{say(p.area)}. {say(statusOf(p))}</span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

export function Home() {
  return (
    <>
      <Hero />
      <Matches />
      <Sunset />
      <Section title="One project, three parts" intro="MGH is not only on the lake. Know which part you are buying." ur="ایک منصوبہ، تین حصے">
        <Parts />
      </Section>

      <GtFront />
      <Announce />

      <Section title="Two by the lake, four on the GT Road" intro="Only Precincts 1 and 2 are on Mangla Lake, and they are sold out. Precincts 3 to 6 are undeveloped land on the GT Road." ur="دو جھیل پر، چار جی ٹی روڈ پر" more={['/precincts', 'See every precinct']}>
        <PrecinctTiles />
      </Section>

      <Section title="See it move" intro="Short clips from our MGH video." more={['/gallery', 'Full video and pictures']}>
        <div className="reels">
          {REELS.map(([src, poster, t], i) => (
            <Reveal key={t} delay={i} className="reel"><Clip src={src} poster={poster} /><span>{t}</span></Reveal>
          ))}
        </div>
      </Section>

      <div className="stack">
        {STEPS.map(([t, d, img], i) => (
          <div className={`stack-card stack-${i}`} key={t} style={{ '--i': i }}>
            <div>
              <b className="stack-no">{i + 1}</b>
              <h2>{t}</h2>
              <p>{d}</p>
              {i === 3 && <Link className="btn btn-glass" to="/guide">Read the buying guide</Link>}
            </div>
            <Img className="stack-pic" name={img} alt="" loading="lazy" />
          </div>
        ))}
      </div>

      <Section tone="night" className="split">
        <Reveal from="left">
          <h2>February 2027</h2>
          <Ur>قرعہ اندازی فروری 2027 میں متوقع ہے</Ur>
          <p>GT Road plot locations are expected, with the balloting announcement a few days later. Open files must be transferred first.</p>
          <Countdown />
          <WaLink message="please update me about the GT Road balloting.">Tell me when it is announced</WaLink>
        </Reveal>
        <Reveal from="right" className="poster"><Picture name="poster" alt="Ravi Estate announcement for 5 Marla, 10 Marla and 1 Kanal, February 2027" /></Reveal>
      </Section>

      <Section className="split">
        <Reveal from="left" className="arch arch-wide"><Img name={'entrance'} alt="The domed entrance gate at MGH" loading="lazy" /></Reveal>
        <Reveal from="right">
          <h2>Close to both cities</h2>
          <div className="numbers">
            <p><CountUp value={100} suffix=" km" /> from Islamabad</p>
            <p><CountUp value={200} suffix=" km" /> from Lahore</p>
          </div>
          <p>35 minutes to Islamabad is projected once the Kharian–Islamabad Motorway opens.</p>
          <div className="actions"><Link className="btn" to="/visit">Book a visit</Link><Link className="btn btn-line" to="/location">See the route</Link></div>
        </Reveal>
      </Section>

      <Section tone="lake" title="See Lake View from above" intro="Precincts 1 and 2 on Mangla Lake. Zoom in to follow the roads and the shoreline." more={['/location', 'How to reach us']}>
        <SatelliteMap />
      </Section>

      <Announce />
      <Section title="Living abroad?" intro="See land prices in your money, then book a video call." more={['/overseas', 'Buy from abroad']}>
        <AbroadPrices />
      </Section>

      <Section tone="sand" className="adviser">
        <Reveal className="adviser-card">
          <div className="adviser-pic">
            <Clip src="hero-mobile" poster="clip-lake" />
            <div><h2>Talk to Ravi Estate</h2><p>Ravi Estate, DHA Phase 8, Lahore</p></div>
          </div>
          <EnquiryForm />
        </Reveal>
      </Section>

      <Section title="Before you buy" className="narrow" more={['/guide', 'Buying guide']}><Faqs items={faqs().slice(0, 4)} /></Section>
    </>
  );
}
