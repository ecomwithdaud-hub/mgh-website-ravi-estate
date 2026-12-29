import React from 'react';
import {
  ANSWERS, BUDGETS, DOCUMENTS, LISTINGS, REVIEWS, SIZES, STEPS, TRUST_STATS, TYPES,
} from './content.js';

const rs = (n) => 'Rs ' + Math.round(n).toLocaleString('en-US');
export const EMPTY_FILTER = { type: 'All', size: SIZES[0], budget: 0 };

function Select({ label, value, onChange, options }) {
  return (
    <label className="field">
      <span>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([v, t]) => (
          <option key={v} value={v}>
            {t}
          </option>
        ))}
      </select>
    </label>
  );
}

const pairs = (list) => list.map((x) => [x, x]);

function FilterFields({ filter, setFilter }) {
  return (
    <>
      <Select
        label="Size"
        value={filter.size}
        onChange={(size) => setFilter((f) => ({ ...f, size }))}
        options={pairs(SIZES)}
      />
      <Select
        label="Budget"
        value={filter.budget}
        onChange={(b) => setFilter((f) => ({ ...f, budget: Number(b) }))}
        options={BUDGETS}
      />
    </>
  );
}

export function HeroFinder({ filter, setFilter }) {
  const count = LISTINGS.filter((l) => matches(l, filter)).length;
  return (
    <form
      className="hero-finder hero-seq"
      style={{ '--d': '0.75s' }}
      onSubmit={(e) => {
        e.preventDefault();
        document.getElementById('pricing').scrollIntoView();
      }}
    >
      <Select
        label="Looking for"
        value={filter.type}
        onChange={(type) => setFilter((f) => ({ ...f, type }))}
        options={pairs(TYPES)}
      />
      <FilterFields filter={filter} setFilter={setFilter} />
      <button className="btn" type="submit">
        {count === 0 ? 'No exact match' : `Show ${count} ${count === 1 ? 'option' : 'options'}`}
      </button>
    </form>
  );
}

const matches = (l, f) =>
  (f.type === 'All' || l.type === f.type) &&
  (f.size === SIZES[0] || l.size === f.size) &&
  (!f.budget || (l.price && l.price <= f.budget));

export function Finder({ assets, wa, filter, setFilter, saved, toggleSaved, openImage }) {
  const shown = LISTINGS.filter((l) => matches(l, filter));
  return (
    <>
      <div className="finder-bar">
        <div className="tabs" role="group" aria-label="Property type">
          {TYPES.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={filter.type === t}
              onClick={() => setFilter((f) => ({ ...f, type: t }))}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="finder-selects">
          <FilterFields filter={filter} setFilter={setFilter} />
        </div>
      </div>
      <p className="finder-count" aria-live="polite">
        {shown.length} {shown.length === 1 ? 'option' : 'options'}
        {filter.budget > 0 && ' with a listed price in your budget'}
      </p>
      {shown.length === 0 && (
        <div className="finder-empty">
          <p>Nothing listed matches all three. Try another size, or ask us directly.</p>
          <button type="button" className="btn" onClick={() => setFilter(EMPTY_FILTER)}>
            Clear filters
          </button>
        </div>
      )}
      <div className="listings">
        {shown.map((l, i) => {
          const isSaved = saved.includes(l.id);
          return (
            <article className="listing" key={l.id} style={{ '--i': i }}>
              <div className="listing-media">
                <button
                  type="button"
                  className="listing-open"
                  aria-label={'Enlarge picture for ' + l.title}
                  onClick={() => openImage(l.img, l.title)}
                >
                  <img src={assets[l.img]} alt="" width={16} height={10} loading="lazy" />
                </button>
                <span className="listing-type">{l.note || l.type}</span>
                <button
                  type="button"
                  className="save"
                  aria-pressed={isSaved}
                  aria-label={(isSaved ? 'Remove from' : 'Add to') + ' shortlist: ' + l.title}
                  onClick={() => toggleSaved(l.id)}
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                    <path d="M12 21s-7.5-4.7-10-9.3C.4 8.3 2.2 4 6.2 4c2.4 0 4.3 1.3 5.8 3.4C13.5 5.3 15.4 4 17.8 4c4 0 5.800 4.300 4.200 7.700C19.500 16.300 12 21 12 21z" />
                  </svg>
                </button>
              </div>
              <div className="listing-body">
                <b className="listing-price">{l.price ? rs(l.price) : 'Ask for price'}</b>
                <h3>{l.title}</h3>
                <a
                  className="btn"
                  href={wa(
                    `I am interested in ${l.title}${l.price ? ' at ' + rs(l.price) : ''}. Is it available?`
                  )}
                  target="_blank"
                  rel="noopener"
                >
                  {l.price ? 'Book' : 'Ask us'}
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}

export function Shortlist({ saved, clear, wa }) {
  if (!saved.length) return null;
  const items = LISTINGS.filter((l) => saved.includes(l.id));
  const text =
    'I shortlisted these at MGH:\n' +
    items.map((l) => `• ${l.title}${l.price ? ' (' + rs(l.price) + ')' : ''}`).join('\n') +
    '\nPlease share availability and full charges.';
  return (
    <div className="shortlist" role="region" aria-label="Your shortlist">
      <span>{items.length} saved</span>
      <a className="btn" href={wa(text)} target="_blank" rel="noopener">
        Send on WhatsApp
      </a>
      <button type="button" onClick={clear}>
        Clear
      </button>
    </div>
  );
}

function Range({ label, value, set, min, max, step, show }) {
  return (
    <label className="range">
      <span>
        {label} <b>{show(value)}</b>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => set(Number(e.target.value))}
      />
    </label>
  );
}

const PRICED = LISTINGS.filter((l) => l.price);

export function Tools({ wa }) {
  const [id, setId] = React.useState(PRICED[0].id);
  const [down, setDown] = React.useState(30);
  const [months, setMonths] = React.useState(12);
  const [qty, setQty] = React.useState('5');
  const [unit, setUnit] = React.useState('marla');
  const [perMarla, setPerMarla] = React.useState('272.25');
  const item = PRICED.find((l) => l.id === id);
  const first = (item.price * down) / 100;
  const monthly = (item.price - first) / months;
  const marla = Math.max(0, Number(qty) || 0) * (unit === 'kanal' ? 20 : 1);
  const sqft = marla * Number(perMarla);
  const f = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 2 });

  return (
    <div className="tools rv-stagger">
      <div className="tool" style={{ '--i': 0 }}>
        <h3>Split the cost</h3>
        <Select label="File" value={id} onChange={setId} options={PRICED.map((l) => [l.id, l.title])} />
        <Range label="First payment" value={down} set={setDown} min={10} max={90} step={5} show={(v) => v + '%'} />
        <Range label="Spread over" value={months} set={setMonths} min={3} max={36} step={3} show={(v) => v + ' months'} />
        <div className="result" aria-live="polite">
          <span>
            Pay first <b>{rs(first)}</b>
          </span>
          <span>
            Then each month <b>{rs(monthly)}</b>
          </span>
        </div>
        <p>
          <small>
            This only divides the land cost. It is not an offer. Ask whether instalments are
            available, and on what terms.
          </small>
        </p>
        <a
          className="btn"
          target="_blank"
          rel="noopener"
          href={wa(
            `are instalments available for ${item.title}? I was thinking of ${rs(first)} first, then about ${rs(monthly)} a month for ${months} months.`
          )}
        >
          Ask about this plan
        </a>
      </div>
      <div className="tool" style={{ '--i': 1 }}>
        <h3>Convert land size</h3>
        <div className="convert">
          <label className="field">
            <span>Amount</span>
            <input type="number" min="0" step="any" inputMode="decimal" value={qty} onChange={(e) => setQty(e.target.value)} />
          </label>
          <Select label="Unit" value={unit} onChange={setUnit} options={[['marla', 'Marla'], ['kanal', 'Kanal']]} />
        </div>
        <Select
          label="Marla standard"
          value={perMarla}
          onChange={setPerMarla}
          options={[['272.25', '272.25 sq ft'], ['250', '250 sq ft'], ['225', '225 sq ft']]}
        />
        <div className="result" aria-live="polite">
          <span>
            Square feet <b>{f(sqft)}</b>
          </span>
          <span>
            Square yards <b>{f(sqft / 9)}</b>
          </span>
          <span>
            Kanal <b>{f(marla / 20)}</b>
          </span>
        </div>
        <p>
          <small>Societies use different marla sizes. Ask which one applies to your file.</small>
        </p>
      </div>
    </div>
  );
}

export function Steps() {
  return (
    <ol className="steps rv-stagger">
      {STEPS.map(([t, d], i) => (
        <li key={t} style={{ '--i': i }}>
          <h3>{t}</h3>
          <p>{d}</p>
        </li>
      ))}
    </ol>
  );
}

export function Countdown() {
  // Midnight on 1 February 2027 in Pakistan
  const days = Math.ceil((Date.parse('2027-02-01T00:00:00+05:00') - Date.now()) / 86400000);
  if (days <= 0) return null;
  return (
    <p className="countdown">
      <b>{days}</b> {days === 1 ? 'day' : 'days'} until February 2027
    </p>
  );
}

export function LiveMap() {
  const [open, setOpen] = React.useState(false);
  if (!open)
    return (
      <button type="button" className="btn" onClick={() => setOpen(true)}>
        Show live map
      </button>
    );
  return (
    <iframe
      className="live-map"
      title="Google map of MGH Pakistan, Mangla"
      src={
        'https://www.google.com/maps?output=embed&q=' +
        encodeURIComponent('MGH Pakistan, Mangla Gaddari Road, Mangla Cantt, Jhelum')
      }
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}

export function QuickAnswers() {
  const [q, setQ] = React.useState(null);
  return (
    <div className="answers">
      <strong>Quick answers</strong>
      {ANSWERS.map(([question, answer], i) => (
        <div key={question}>
          <button type="button" aria-expanded={q === i} onClick={() => setQ(q === i ? null : i)}>
            {question}
          </button>
          {q === i && <p>{answer}</p>}
        </div>
      ))}
    </div>
  );
}

export function SampleTrust() {
  return (
    <section id="reviews" className="rv samples">
      <p className="sample-note">
        Sample section. It shows on test links only, and is hidden on the live website until the
        real details are added.
      </p>
      <h2>What buyers say</h2>
      <div className="reviews">
        {REVIEWS.map(([name, city, text], i) => (
          <figure key={i}>
            <blockquote>{text}</blockquote>
            <figcaption>
              {name}, {city}
            </figcaption>
          </figure>
        ))}
      </div>
      <dl className="trust-stats">
        {TRUST_STATS.map(([n, t]) => (
          <div key={t}>
            <dd>{n}</dd>
            <dt>{t}</dt>
          </div>
        ))}
      </dl>
      <h3>Documents</h3>
      <ul className="docs">
        {DOCUMENTS.map((d) => (
          <li key={d}>{d}: scan to be added</li>
        ))}
      </ul>
    </section>
  );
}
