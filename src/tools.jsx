import React from 'react';
import { LISTINGS, full } from './content.js';
import { wa } from './ui.jsx';

export function Select({ label, value, onChange, options }) {
  return (
    <label className="field">
      <span>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([v, text]) => (
          <option key={v} value={v}>
            {text}
          </option>
        ))}
      </select>
    </label>
  );
}

export function Tools({ initial }) {
  const PRICED = LISTINGS.filter((l) => l.price);
  const [id, setId] = React.useState(initial || PRICED[0]?.id);
  const [qty, setQty] = React.useState('5');
  const [unit, setUnit] = React.useState('marla');
  const [perMarla, setPerMarla] = React.useState('272.25');
  const item = PRICED.find((l) => l.id === id);
  if (!item) return null;
  const marla = Math.max(0, Number(qty) || 0) * (unit === 'kanal' ? 20 : 1);
  const sqft = marla * Number(perMarla);
  const f = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 2 });

  return (
    <div className="tools">
      <div className="tool">
        <h3>What you pay</h3>
        <Select label="Land" value={id} onChange={setId} options={PRICED.map((l) => [l.id, l.title])} />
        <div className="result" aria-live="polite">
          <span>
            Land cost, paid in full <b>{full(item.price)}</b>
          </span>
          <span>
            Development charges <b>Later</b>
          </span>
        </div>
        <p>
          <small>Development charges are paid when possession is announced. Ask us about the transfer fee and any other charges.</small>
        </p>
        <a className="btn" target="_blank" rel="noopener" href={wa(`please share the full charges for ${item.title}.`)}>
          Ask for full charges
        </a>
      </div>
      <div className="tool">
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
