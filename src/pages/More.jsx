import React from 'react';
import { LISTINGS, OFFICE, SITE_ADDRESS } from '../content.js';
import { Icon } from '../icons.jsx';
import { SatelliteMap } from '../maps.jsx';
import { AbroadPrices } from '../overseas.jsx';
import { Link } from '../router.jsx';
import { Img, PageHero, Phones, Reveal, Section, WaLink, sendWa } from '../ui.jsx';

const MEET = [
  ['site', 'Visit the site at Mangla', 'visit the MGH site at Mangla'],
  ['office', 'Meet at the Lahore office', 'meet at your Lahore office'],
  ['video', 'Video call on WhatsApp', 'have a WhatsApp video call'],
];
const TIMES = ['Morning', 'Afternoon', 'Evening'];
const pad = (n) => String(n).padStart(2, '0');
const day = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

function VisitForm({ start = 'site' }) {
  const [meet, setMeet] = React.useState(start);
  const [people, setPeople] = React.useState(2);
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const onSubmit = (e) => {
    e.preventDefault();
    const get = (k) => (new FormData(e.currentTarget).get(k) || '').trim();
    const lines = [
      `my name is ${get('name')}.`,
      `I would like to ${MEET.find(([k]) => k === meet)[2]}.`,
      `Date: ${get('date')}, ${get('time').toLowerCase()}`,
    ];
    if (meet === 'video') lines.push(`My time zone: ${Intl.DateTimeFormat().resolvedOptions().timeZone}`);
    else lines.push(`People: ${people}`);
    if (get('property')) lines.push(`I want to see: ${get('property')}`);
    lines.push('Please confirm the time.');
    sendWa(lines.join('\n'));
  };
  return (
    <form className="enquiry visit" onSubmit={onSubmit}>
      <fieldset className="choice">
        <legend>How shall we meet?</legend>
        {MEET.map(([k, name]) => (
          <label key={k}><input type="radio" name="meet" checked={meet === k} onChange={() => setMeet(k)} /><span>{name}</span></label>
        ))}
      </fieldset>
      <div className="field-pair">
        <label className="field"><span>Day</span><input name="date" type="date" required min={day(tomorrow)} /></label>
        {meet !== 'video' && (
          <div className="field">
            <span id="people">How many people?</span>
            <div className="counter" role="group" aria-labelledby="people">
              <button type="button" aria-label="Fewer people" disabled={people < 2} onClick={() => setPeople((n) => n - 1)}>−</button>
              <output aria-live="polite">{people}</output>
              <button type="button" aria-label="More people" disabled={people > 19} onClick={() => setPeople((n) => n + 1)}>+</button>
            </div>
          </div>
        )}
      </div>
      <fieldset className="choice choice-3">
        <legend>Time of day</legend>
        {TIMES.map((name, i) => (
          <label key={name}><input type="radio" name="time" value={name} defaultChecked={i === 0} /><span>{name}</span></label>
        ))}
      </fieldset>
      <label className="field"><span>Your name</span><input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={80} /></label>
      <label className="field">
        <span>What do you want to see? (optional)</span>
        <select name="property" defaultValue="">
          <option value="">Not sure yet</option>
          {LISTINGS.map((l) => <option key={l.id} value={l.title}>{l.title}</option>)}
        </select>
      </label>
      <button type="submit" className="btn btn-wa"><Icon name="chat" size={18} /> Send my booking on WhatsApp</button>
      <small>WhatsApp opens with your request ready to send. The visit is booked once we reply to confirm the time.</small>
    </form>
  );
}

export function Visit() {
  return (
    <>
      <PageHero title="Book a visit" ur="خود آ کر دیکھیں" img="gate" position="50% 42%" text="Pick a day, and see the gate, the roads and the lake for yourself." />
      <Section className="split contact">
        <Reveal from="left"><VisitForm /></Reveal>
        <Reveal from="right">
          <h2>Before you come</h2>
          <ul>
            <li>Wait for our WhatsApp reply before you set off.</li>
            <li>Bring your CNIC or passport in case the gate asks for it.</li>
            <li>Tell us the size and budget you have in mind, so we can plan what to show you.</li>
          </ul>
          <h3>The site</h3>
          <p className="contact-line"><Icon name="pin" size={16} /> {SITE_ADDRESS}</p>
          <h3>Our office</h3>
          <p className="contact-line"><Icon name="pin" size={16} /> {OFFICE}</p>
          <Phones />
        </Reveal>
      </Section>
      <Section tone="lake" title="See MGH from above"><SatelliteMap /></Section>
    </>
  );
}

const ABROAD_STEPS = [
  ['Choose', 'Pick a file or plot here and send it to us on WhatsApp.', 'villas'],
  ['Look', 'Book a video call. Ask us to show you the site and the papers.', 'street'],
  ['Verify', 'Check the file or plot number with the MGH office before you pay.', 'gate'],
  ['Sign', 'Travel to sign, or give someone you trust a power of attorney attested at your Pakistani embassy or consulate.', 'sunset'],
];
const PAPERS = [
  ['CNIC, NICOP or POC', 'Your Pakistani identity card, front and back.'],
  ['Passport', 'A copy of the page with your photo.'],
  ['Power of attorney', 'Only if someone in Pakistan will sign for you. Ask your embassy or consulate for its rules and fees.'],
  ['Bank record', 'Pay through a bank and keep the receipt for every transfer.'],
];

export function Overseas() {
  return (
    <>
      <PageHero title="Buy from abroad" ur="بیرونِ ملک پاکستانیوں کے لیے" img="cove" text="For Pakistanis in the UK, UAE, USA and everywhere else who want a place by the lake back home.">
        <WaLink className="btn btn-wa" message="I live abroad and I am interested in MGH."><Icon name="chat" size={18} /> WhatsApp us</WaLink>
        <Link className="btn btn-glass" to="/overseas#call">Book a video call</Link>
      </PageHero>
      <Section title="Prices in your money"><AbroadPrices /></Section>
      <Section tone="sand" title="Four steps from anywhere">
        <ol className="guide">
          {ABROAD_STEPS.map(([name, d, img], i) => (
            <Reveal as="li" key={name} from={i % 2 ? 'right' : 'left'}><Img name={img} alt="" loading="lazy" /><div><h2>{name}</h2><p>{d}</p></div></Reveal>
          ))}
        </ol>
      </Section>
      <Section tone="lake" title="Papers to have ready" intro="Confirm the full list with the MGH office before you pay.">
        <dl className="papers">{PAPERS.map(([name, d]) => <div key={name}><dt>{name}</dt><dd>{d}</dd></div>)}</dl>
      </Section>
      <Section id="call" title="Book a video call" className="narrow"><VisitForm start="video" /></Section>
    </>
  );
}
