import React from 'react';
import { t } from './i18n/index.js';
import { Link } from './router.jsx';
import { Img, reduced } from './ui.jsx';

// One MGH photo in three lights: the evening and night versions are recoloured, and the note says so.
// Real photos from the same spot can replace them: save each at 640, 1200 and full width in
// public/assets, list them in src/images.js, name them here and remove the note.
const STAGES = [
  ['villas', 'Bright, open living'],
  ['villas-evening', 'Come home to golden evenings'],
  ['villas-night', 'A home that feels secure after dark'],
];

const ramp = (p, from, to) => Math.min(1, Math.max(0, (p - from) / (to - from)));

export function Sunset() {
  const root = React.useRef(null);
  React.useEffect(() => {
    const el = root.current;
    const [, evening, night] = el.querySelectorAll('img');
    const words = el.querySelectorAll('.sunset-words');
    let frame = 0;
    const draw = () => {
      frame = 0;
      // Without motion the stages are plain stacked pictures, laid out in the CSS
      const still = reduced();
      const p = ramp(-el.getBoundingClientRect().top, 0, el.offsetHeight - window.innerHeight);
      const dusk = ramp(p, 0.18, 0.44);
      const dark = ramp(p, 0.58, 0.84);
      const put = (node, v) => (node.style.opacity = still ? '' : v);
      put(evening, dusk);
      put(night, dark);
      // Each line is gone before the next one comes in
      put(words[0], 1 - ramp(dusk, 0.1, 0.5));
      put(words[1], ramp(dusk, 0.5, 0.9) * (1 - ramp(dark, 0.1, 0.5)));
      put(words[2], ramp(dark, 0.5, 0.9));
    };
    const ask = () => (frame ||= requestAnimationFrame(draw));
    const listen = (on) => {
      window[on ? 'addEventListener' : 'removeEventListener']('scroll', ask, { passive: true });
      ask(); // settle on the first or last stage when leaving
    };
    const near = new IntersectionObserver(([e]) => listen(e.isIntersecting));
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    near.observe(el);
    motion.addEventListener('change', ask);
    window.addEventListener('resize', ask);
    return () => {
      near.disconnect();
      motion.removeEventListener('change', ask);
      window.removeEventListener('resize', ask);
      window.removeEventListener('scroll', ask);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <section ref={root} className="sunset" aria-label={t('One home, from day to night')}>
      <div className="sunset-view">
        {STAGES.map(([img, words]) => (
          <figure key={img}>
            <Img name={img} alt="" loading="lazy" sizes="max(100vw, 178vh)" />
            <figcaption className="sunset-words">{words}</figcaption>
          </figure>
        ))}
        <Link className="btn" to="/contact">Book a Visit</Link>
        <small className="sunset-note">Evening and night are artist’s impressions of this photo.</small>
      </div>
    </section>
  );
}
