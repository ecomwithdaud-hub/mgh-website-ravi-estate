import React from 'react';
import { DOCUMENTS, FACILITIES, GALLERY, LISTINGS, NEWS, OFFICE, PRECINCTS, REVIEWS, SITE, SITE_ADDRESS, STEPS, TEAM, TRUST_STATS, faqs, full, lacs, statusOf } from '../content.js';
import { t as say } from '../i18n/index.js';
import { Icon, Social } from '../icons.jsx';
import { Link } from '../router.jsx';
import { Tools } from '../tools.jsx';
import { Announce, A, Carousel, Clip, CountUp, Countdown, EnquiryForm, Faqs, FlipCard, Img, Num, PageHero, Phones, Picture, PlotCard, Reveal, Section, WaLink, useSite } from '../ui.jsx';
import { PrecinctMap, SatelliteMap, mapsUrl } from '../maps.jsx';
import { GtFront, Parts, REELS } from './Home.jsx';

const host = window.location.hostname;
const SHOW_SAMPLES = host === 'localhost' || (host.endsWith('.vercel.app') && host !== new URL(SITE).hostname);

const ofType = (t) => LISTINGS.filter((l) => l.type === t);

export function Prices() {
  return (
    <>
      <PageHero title="Prices" ur="قیمتیں" img="sunset" text="Land cost for GT Road land and Zamindar files. Development, transfer and other charges are separate." />
      <Section>
        <div className="price-board">
          {LISTINGS.filter((l) => l.price).map((l, i) => (
            <Reveal key={l.id} delay={i}>
              <FlipCard
                label={l.title}
                front={<div className="price-front"><span>{l.title}</span><b>{lacs(l.price)}</b><small>{full(l.price)}</small></div>}
                back={
                  <div className="price-back">
                    <h3>{l.title}</h3>
                    <p>{l.about}</p>
                    <Link className="btn" to={'/properties/' + l.id}>See details</Link>
                  </div>
                }
              />
            </Reveal>
          ))}
        </div>
      </Section>
      <Section tone="sand" id="payment" title="Payment plan" intro="For GT Road land and Zamindar files. The land has no instalments.">
        <ol className="plan">
          <li><h3>Now</h3><p>Pay the full land cost and get your file.</p></li>
          <li><h3>February 2027</h3><p>We announce the location. The balloting announcement follows soon after.</p></li>
          <li><h3>At possession</h3><p>Pay the development charges, once possession is announced.</p></li>
        </ol>
      </Section>
      <Announce />
      <Section tone="lake" title="How each price works">
        <dl className="papers">
          <div><dt>Lake View plots</dt><dd>Precincts 1 and 2 are sold out, so each plot belongs to an owner. We agree the price with that owner, and check which instalments are paid and which remain.</dd></div>
          <div><dt>GT Road land</dt><dd>You pay the full land cost with the affidavit file. Development charges are separate and are paid when possession is announced.</dd></div>
          <div><dt>Zamindar file</dt><dd>A 5 Marla file that can be adjusted in any MGH property, under a 10% quota.</dd></div>
          <div><dt>Commercial</dt><dd>Resale plots in Precinct 2, priced by each owner.</dd></div>
        </dl>
        <WaLink className="btn btn-wa" message="please share today's resale prices for Lake View and commercial plots at MGH.">Ask for resale prices</WaLink>
      </Section>
      <Section tone="sand" title="Work out the numbers"><Tools /></Section>
    </>
  );
}

export function Precincts() {
  return (
    <>
      <PageHero title="Six precincts" ur="دو جھیل پر، چار جی ٹی روڈ پر" img="villas" text="Only Precincts 1 and 2 are on Mangla Lake. Precincts 3 to 6 are on the GT Road." />
      <Section title="One project, three parts" intro="MGH is not only on the lake. Know which part you are buying."><Parts /></Section>
      <GtFront />
      <Announce />
      <Section tone="sand" title="Tap a precinct" intro="A sketch to help you choose. It does not show true positions or boundaries."><PrecinctMap /></Section>
      <Section title="What each one offers">
        <div className="precinct-cards">
          {PRECINCTS.map((p, i) => (
            <Reveal key={p.n} delay={i % 3}>
              <FlipCard
                label={p.title}
                front={
                  <div className="tile">
                    <Img name={p.img} alt="" loading="lazy" />
                    <span><b>{p.title}</b>{say(p.area)}. {say(statusOf(p))}</span>
                  </div>
                }
                back={
                  <div className="price-back">
                    <h3>{p.title}</h3>
                    <p>{p.line}</p>
                    {p.pic && <small>{say('Picture: {0}', say(p.pic))}</small>}
                    <WaLink className="btn btn-wa" message={`please send me details of ${p.title} at MGH.`}>{say('Ask about {0}', say(p.title))}</WaLink>
                  </div>
                }
              />
            </Reveal>
          ))}
        </div>
        <p><small>Pictures of Precincts 2 to 6 are artist’s impressions, not finished buildings.</small></p>
      </Section>
      <Section tone="lake" className="split">
        <Reveal from="left" className="arch arch-wide"><Img name={'street'} alt="Road through the villas at MGH" loading="lazy" /></Reveal>
        <Reveal from="right">
          <h2>Want a plot at Lake View?</h2>
          <p>Precincts 1 and 2 are sold out. Tell us your size, and we will ask the owners who are reselling.</p>
          <div className="actions">
            <Link className="btn" to="/properties/residential-plot-precinct-2">See Lake View plots</Link>
            <Link className="btn btn-glass" to="/visit">Book a site visit</Link>
          </div>
        </Reveal>
      </Section>
    </>
  );
}

const Split = ({ flip, media, children }) => (
  <div className={`split ${flip ? 'split-flip' : ''}`}>
    <Reveal from={flip ? 'right' : 'left'}>{media}</Reveal>
    <Reveal from={flip ? 'left' : 'right'}>{children}</Reveal>
  </div>
);

export function Commercial() {
  return (
    <>
      <PageHero title="Commercial at MGH" ur="کاروبار کے لیے جگہ" img="night" text="Some 4 Marla and 8 Marla plots are available in Precinct 2 at Lake View, ready for possession. There is no commercial in Precinct 1." />
      <Section title="Commercial plots" intro="Bring your own builder, open a franchise or run your own business. Every plot is resale, so the price is agreed with its owner.">
        <div className="plots">{ofType('Commercial').map((l, i) => <PlotCard key={l.id} l={l} i={i} />)}</div>
      </Section>
      <Section tone="sand" title="What is planned" intro="These are plans, and they can change." className="splits">
        <Split media={<Picture name="mallview" alt="MGH Mall vision" />}>
          <h3>MGH Mall</h3><p>A planned mall for shopping brands.</p>
          <WaLink message="please send me details of MGH Mall.">Ask about MGH Mall</WaLink>
        </Split>
        <Split flip media={<Picture name="sh1" alt="Commercial building vision" />}>
          <h3>High Street Commercial</h3><p>Planned shops and offices along a high street.</p>
          <WaLink message="please send me details of High Street Commercial at MGH.">Ask about High Street</WaLink>
        </Split>
        <Split media={<Picture name="boats" alt="Lakeside in the evening, from our video" />}>
          <h3>Business Bay</h3><p>A planned business address.</p>
          <WaLink message="please send me details of Business Bay at MGH.">Ask about Business Bay</WaLink>
        </Split>
      </Section>
      <Section tone="lake" title="Build with us on the GT Road" intro="Commercial in the GT Road precincts comes next. We will invite investors, brands and franchises to build there.">
        <WaLink className="btn btn-wa" message="I am interested in the coming commercial on the GT Road at MGH.">Register your interest</WaLink>
      </Section>
    </>
  );
}

export function Lifestyle() {
  return (
    <>
      <PageHero title="Life beside the lake" ur="جھیل کنارے زندگی" img="boats" text="Homes, parks, community centres and a wide road network in the hills around Mangla Lake." />
      <Section title="Things to do and use" intro="Ask which facilities are open today and which are planned.">
        <ul className="facilities">
          {FACILITIES.map(([t, icon], i) => <Reveal as="li" from="zoom" key={t} delay={i % 6}><Icon name={icon} size={30} />{t}</Reveal>)}
        </ul>
        <WaLink message="which MGH facilities are open today?">Ask about facilities</WaLink>
      </Section>
      <Section tone="lake" title="Planned homes" ur="خوابوں کا گھر" className="splits">
        <Split media={<Picture name="apt" alt="Apartment vision" />}>
          <h3>Luxury apartments</h3><p>Modern amenities and wide views.</p>
          <Link className="btn" to="/properties/luxury-apartments">See apartments</Link>
        </Split>
        <Split flip media={<Picture name="farm" alt="Farmhouse vision" />}>
          <h3>MGH farmhouses</h3><p>Quiet settings for rest, among green landscapes.</p>
          <Link className="btn" to="/properties/mgh-farmhouses">See farmhouses</Link>
        </Split>
        <Split media={<Picture name="p4b" alt="Modern houses vision" />}>
          <h3>Smart homes</h3><p>Planned homes with AI and remote-control features, in Precinct 3.</p>
          <Link className="btn" to="/precincts">See the precincts</Link>
        </Split>
      </Section>
    </>
  );
}

export function Gallery() {
  const { openImages } = useSite();
  const groups = ['All', ...new Set(GALLERY.map((g) => g[2]))];
  const [group, setGroup] = React.useState('All');
  const shown = GALLERY.filter((g) => group === 'All' || g[2] === group);
  return (
    <>
      <PageHero title="Gallery" ur="تصویروں میں" img="cove" text="Tap any picture to enlarge it." />
      <Section>
        <div className="search-tabs gallery-tabs" role="group" aria-label="Picture type">
          {groups.map((g) => <button key={g} type="button" aria-pressed={g === group} onClick={() => setGroup(g)}>{g}</button>)}
        </div>
        <div className="gal" key={group}>
          {shown.map(([name, alt], i) => (
            <button type="button" key={name} style={{ '--i': i }} aria-label={say('Enlarge: {0}', say(alt))} onClick={() => openImages(shown, i)}>
              <Img name={name} alt={alt} loading="lazy" /><span>{alt}</span>
            </button>
          ))}
        </div>
      </Section>
      <Section tone="lake" title="Watch the film">
        <div className="film">
          <video src="/assets/video.mp4" controls playsInline preload="none" poster={A('clip-lake')} />
          <div className="reels">{REELS.slice(1).map(([src, poster, t]) => <div className="reel" key={t}><Clip src={src} poster={poster} /><span>{t}</span></div>)}</div>
        </div>
      </Section>
    </>
  );
}

export function Location() {
  return (
    <>
      <PageHero title="How to reach us" ur="راستہ" img="entrance" text={SITE_ADDRESS}>
        <a className="btn" href={mapsUrl} target="_blank" rel="noopener">Open in Google Maps</a>
        <WaLink className="btn btn-glass" message="please send me the MGH site location.">Send me directions</WaLink>
      </PageHero>
      <Section tone="sand" title="See Lake View from above" intro="Precincts 1 and 2 on Mangla Lake. Zoom in to follow the roads and the shoreline."><SatelliteMap /></Section>
      <Section>
        <div className="split places">
          <div><h2>Lake View</h2><p>Precincts 1 and 2, on Mangla Lake.</p><p>{SITE_ADDRESS}</p></div>
          <div><h2>GT Road</h2><p>Precincts 3, 4, 5 and 6. The land covers Moza Bakrala and Moza Lehri, near Al-Qadir University and Mian Jee Hotel. It is not on the lake.</p><WaLink message="please send me the location of the GT Road land at MGH.">Ask for the GT Road location</WaLink></div>
        </div>
        <h2>Distance to Lake View</h2>
        <ol className="route">
          <Reveal as="li"><CountUp value={200} suffix=" km" /><span>from Lahore</span></Reveal>
          <Reveal as="li" delay={1}><CountUp value={100} suffix=" km" /><span>from Islamabad</span></Reveal>
          <Reveal as="li" delay={2}><CountUp value={35} suffix=" min" /><span>to Islamabad, projected once the Kharian–Islamabad Motorway opens</span></Reveal>
        </ol>
      </Section>
      <Section tone="lake" title="The route by GT Road">
        <Picture name="map" alt="Location map of Lake View and the GT Road land at MGH" className="map-pic" />
      </Section>
    </>
  );
}

const READY = [
  ['Transfer early', 'Open files do not enter the balloting. The file must be in your own name first.'],
  ['Know the last day', 'A file can be transferred up to the day before the balloting. Do not leave it that late.'],
  ['Ask the fee', 'Ask for the current transfer fee, and get it in writing.'],
  ['Plan the rest', 'Development charges are separate, and are paid when possession is announced.'],
];

export function News() {
  return (
    <>
      <PageHero title="February 2027" ur="قرعہ اندازی فروری 2027 میں متوقع ہے" img="aerial" text="GT Road plot locations are expected, with the balloting announcement a few days later. These dates can change." />
      <Section className="split">
        <Reveal from="left" className="poster"><Picture name="poster" alt="Ravi Estate announcement for 5 Marla, 10 Marla and 1 Kanal, February 2027" /></Reveal>
        <Reveal from="right">
          <Countdown />
          <p>Leave a message on WhatsApp and we will tell you when it is announced.</p>
          <WaLink className="btn btn-wa" message="please update me about the GT Road balloting.">Tell me when it is announced</WaLink>
        </Reveal>
      </Section>
      {NEWS.length > 0 && (
        <Section title="Latest news" className="narrow">
          {NEWS.map((n) => <article key={n.title + n.date} className="post"><small><bdi dir="ltr">{n.date}</bdi></small><h3>{n.title}</h3><p>{n.text}</p></article>)}
        </Section>
      )}
      <Section tone="lake" title="Be ready for the balloting">
        <ol className="steps">
          {READY.map(([name, d], i) => <Reveal as="li" key={name} delay={i}><h3>{name}</h3><p>{d}</p></Reveal>)}
        </ol>
      </Section>
      <Section tone="sand" title="GT Road land">
        <div className="plots">{LISTINGS.filter((l) => l.type === 'GT Road land').map((l, i) => <PlotCard key={l.id} l={l} i={i} />)}</div>
      </Section>
    </>
  );
}

export function Guide() {
  return (
    <>
      <PageHero title="How to buy" ur="خریدنے کا طریقہ" img="hillside" text="Four steps, and what to check before you pay." />
      <Section>
        <ol className="guide">
          {STEPS.map(([t, d, img], i) => (
            <Reveal as="li" key={t} from={i % 2 ? 'right' : 'left'}><Img name={img} alt="" loading="lazy" /><div><h2>{t}</h2><p>{d}</p></div></Reveal>
          ))}
        </ol>
      </Section>
      <Section tone="sand" title="Before you buy" className="narrow"><Faqs items={faqs()} /></Section>
      <Section title="Ready to ask?" className="narrow"><EnquiryForm /></Section>
    </>
  );
}

function SampleTrust() {
  return (
    <Section className="samples" title="What buyers say">
      <p className="sample-note">Sample section. It shows on test links only, and is hidden on the live website until the real details are added.</p>
      <Carousel label="Sample reviews">
        {REVIEWS.map(([name, city, text], i) => <figure key={i} className="review"><blockquote>{text}</blockquote><figcaption>{name}, {city}</figcaption></figure>)}
      </Carousel>
      <div className="numbers">{TRUST_STATS.map(([n, t]) => <p key={t}><b className="count">{n}</b> {t}</p>)}</div>
      <h3>Documents</h3>
      <ul>{DOCUMENTS.map((d) => <li key={d}>{d}: scan to be added</li>)}</ul>
    </Section>
  );
}

function Person({ p }) {
  const initials = p.name.replace(/^(Mr|Mrs|Ms|Dr)\.? /, '').split(' ').map((w) => w[0]).slice(0, 2).join('');
  return (
    <div className="person">
      <div className="person-pic">{p.photo ? <Img name={p.photo} alt={p.name} loading="lazy" /> : <span aria-hidden="true">{initials}</span>}</div>
      <b>{p.name}</b>
      {p.title}
      {p.phone && <a className="contact-line" href={'tel:+92' + p.phone}><Icon name="phone" size={16} /> <Num n={p.phone} /></a>}
    </div>
  );
}

export function About() {
  return (
    <>
      <PageHero title="Ravi Estate" ur="آپ کے اعتماد کا ساتھی" img="gate" position="50% 42%" text="We deal in all kinds of properties, from our office in DHA Phase 8, Lahore." />
      <Section className="split">
        <Reveal from="left"><Person p={TEAM[0]} /></Reveal>
        <Reveal from="right">
          <h2>Talk to us directly</h2>
          <p>Call or WhatsApp us about any plot, land or commercial space at MGH Pakistan. MGH stands for Mangla Greens Housing.</p>
          <Phones />
          <p className="contact-line"><Icon name="pin" size={16} /> {OFFICE}</p>
          <div className="actions"><WaLink className="btn btn-wa" message="I would like to speak about MGH.">WhatsApp us</WaLink><Social /></div>
        </Reveal>
      </Section>
      {TEAM.length > 1 && (
        <Section tone="sand" title="Our team" ur="ہماری ٹیم">
          <div className="team">
            {TEAM.slice(1).map((p, i) => <Reveal key={p.name} delay={i % 4}><Person p={p} /></Reveal>)}
          </div>
        </Section>
      )}
      {SHOW_SAMPLES && <SampleTrust />}
      <Section tone="lake" title="What we can help you with">
        <div className="helps">
          {[['Lake View plots', 'street', '/properties/residential-plot-precinct-2'], ['GT Road land', 'p4b', '/prices'], ['Commercial', 'mallview', '/commercial'], ['Open land', 'hillside', '/properties/open-land']].map(([t, img, to], i) => (
            <Reveal key={t} delay={i} from="zoom"><Link to={to} className="tile"><Img name={img} alt="" loading="lazy" /><span><b>{t}</b></span></Link></Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}

export function Contact() {
  return (
    <>
      <PageHero title="Contact us" ur="ہم سے رابطہ کریں" img="lake" text="Call, WhatsApp or visit our office in Lahore." />
      <Section className="split contact">
        <Reveal from="left"><h2>Send a message</h2><EnquiryForm /></Reveal>
        <Reveal from="right">
          <h2>Call or WhatsApp</h2>
          <Phones />
          <p className="contact-line"><Icon name="pin" size={16} /> {OFFICE}</p>
          <h3>Follow us</h3>
          <Social names />
          <h3>The site</h3>
          <p>{SITE_ADDRESS}</p>
          <a className="btn" href={mapsUrl} target="_blank" rel="noopener">Open in Google Maps</a>
        </Reveal>
      </Section>
    </>
  );
}

export function NotFound() {
  return (
    <Section className="narrow not-found" title="We could not find that page">
      <div className="actions"><Link className="btn" to="/">Go to the home page</Link><Link className="btn btn-line" to="/properties">See properties</Link></div>
    </Section>
  );
}
