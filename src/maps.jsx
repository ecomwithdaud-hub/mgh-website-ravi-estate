import React from 'react';
import { LISTINGS, MAP_PIN, MAP_QUERY, PRECINCTS, statusOf } from './content.js';
import { LANG, t } from './i18n/index.js';
import { Link } from './router.jsx';
import { Img, WaLink } from './ui.jsx';

export const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(MAP_QUERY);
const directionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=' + MAP_PIN;

// label, Google map type (h is satellite with road names, m is the road map), zoom
const VIEWS = [
  ['Lake View up close', 'h', 16],
  ['Lake View and the shore', 'h', 14],
  ['The whole lake', 'h', 11],
  ['Road map', 'm', 14],
];

export function SatelliteMap() {
  const [view, setView] = React.useState(0);
  const [, type, zoom] = VIEWS[view];
  return (
    <div className="satellite">
      <div className="search-tabs gallery-tabs" role="group" aria-label="Map view">
        {VIEWS.map(([name], i) => (
          <button key={name} type="button" aria-pressed={view === i} onClick={() => setView(i)}>{name}</button>
        ))}
      </div>
      <iframe key={view} className="live-map" title="Google satellite map of MGH Pakistan, Mangla" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade"
        src={`https://www.google.com/maps?output=embed&hl=${LANG}&q=${MAP_PIN}&t=${type}&z=${zoom}`} />
      <div className="actions">
        <a className="btn" href={directionsUrl} target="_blank" rel="noopener">Directions to Lake View</a>
        <a className="more" href={mapsUrl} target="_blank" rel="noopener">Open in Google Maps</a>
      </div>
    </div>
  );
}

// A sketch: zone shape, then where its number sits. 1 and 2 are Lake View; 3 to 6 are the GT Road land.
// These are not surveyed boundaries.
const ZONES = [
  ['M170 175Q290 120 432 140L424 300Q290 318 165 288Z', 298, 218],
  ['M432 140Q590 118 735 180L742 290Q590 322 424 300Z', 588, 218],
  ['M70 440H255V560H70Z', 162, 500],
  ['M265 440H445V560H265Z', 355, 500],
  ['M455 440H635V560H455Z', 545, 500],
  ['M645 440H830V560H645Z', 738, 500],
];

export function PrecinctMap() {
  const [n, setN] = React.useState(1);
  const p = PRECINCTS[n - 1];
  const offers = LISTINGS.filter((l) => (p.ready ? l.id === 'residential-plot-precinct-' + n || (n === 2 && l.type === 'Commercial') : l.type === 'GT Road land'));
  return (
    <div className="pmap">
      <div>
        <svg viewBox="0 0 900 650" aria-hidden="true">
          <rect className="pmap-land" width="900" height="650" rx="18" />
          <path className="pmap-lake" d="M0 18Q0 0 18 0H882Q900 0 900 18V230Q830 260 800 200 760 90 600 88 440 70 300 88 140 100 110 210 70 260 0 230Z" />
          <path className="pmap-waves" d="M40 60q20-12 40 0t40 0M700 40q20-12 40 0t40 0M30 150q15-10 30 0t30 0M820 130q15-10 30 0t30 0" />
          <text className="pmap-name on-lake" x="450" y="50">Mangla Lake</text>
          <text className="pmap-name" x="450" y="360">Lake View</text>
          <path className="pmap-m13" d="M0 412H900" />
          <text className="pmap-name" x="840" y="396">M-13</text>
          <path className="pmap-road" d="M0 596H900" />
          <text className="pmap-name on-lake" x="450" y="605">GT Road</text>
          {ZONES.map(([d, x, y], i) => (
            <g key={d} className={`pmap-zone ${n === i + 1 ? 'on' : ''} ${PRECINCTS[i].ready ? 'ready' : ''}`} onClick={() => setN(i + 1)}>
              <path d={d} />
              <text x={x} y={y + 22}>{String(i + 1)}</text>
            </g>
          ))}
        </svg>
        <div className="pmap-tabs" role="group" aria-label="Precincts">
          {PRECINCTS.map((x) => <button key={x.n} type="button" aria-pressed={x.n === n} aria-label={x.title} onClick={() => setN(x.n)}>{x.n}</button>)}
        </div>
      </div>
      <div className="pmap-card" key={n} aria-live="polite">
        <Img name={p.img} alt="" loading="lazy" />
        <div>
          <span className={`pill ${p.ready ? 'pill-ready' : ''}`}>{statusOf(p)}</span>
          <h3>{p.title}</h3>
          <p><b>{p.area}</b></p>
          <p>{p.line}</p>
          {p.pic && <p><small>{t('Picture: {0}', t(p.pic))}</small></p>}
          {offers.length > 0 && (
            <ul>{offers.map((l) => <li key={l.id}><Link to={'/properties/' + l.id}>{l.title}</Link></li>)}</ul>
          )}
          {!p.ready && <p>Plot locations are expected in February 2027.</p>}
          <WaLink className="btn btn-wa" message={`what is available in ${p.title} at MGH, and at what price?`}>Ask price and availability</WaLink>
        </div>
      </div>
    </div>
  );
}
