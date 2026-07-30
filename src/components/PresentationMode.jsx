import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Users, Package, ShieldCheck, Link2, Calculator, Shuffle, Factory, AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';
import { SLIDES } from '../data/slidesData';
import { useLanguage } from '../contexts/LanguageContext';

const HINT = {
  pt: 'Use ← → ou as setas para navegar · Esc para sair',
  en: 'Use ← → or the arrow keys to navigate · Esc to exit',
};
const OF = { pt: 'de', en: 'of' };

const BULLET_ICONS = {
  layers: Layers,
  users: Users,
  package: Package,
  shield: ShieldCheck,
  link: Link2,
  calculator: Calculator,
  split: Shuffle,
  factory: Factory,
};

const fadeUp = (i = 0) => ({
  initial: { opacity: 0, x: -12 },
  animate: { opacity: 1, x: 0 },
  transition: { delay: 0.15 + i * 0.08 },
});

// dept colors are 'rgb(r, g, b)' strings — turns them into a translucent
// rgba() of the same hue instead of appending an invalid hex-alpha suffix.
const withAlpha = (rgb, alpha) => rgb.replace('rgb(', 'rgba(').replace(')', `, ${alpha})`);

const DefaultBody = ({ slide, lang, color }) => (
  <ul className="space-y-4">
    {slide.bullets.map((bullet, i) => {
      const Icon = BULLET_ICONS[bullet.icon] || null;
      return (
        <motion.li key={i} {...fadeUp(i)} className="flex items-start gap-3 font-body text-lg text-white/85">
          {Icon ? (
            <span
              className="flex items-center justify-center rounded-full flex-shrink-0"
              style={{ width: '28px', height: '28px', marginTop: '2px', background: withAlpha(color, 0.1), border: `1px solid ${withAlpha(color, 0.33)}` }}
            >
              <Icon className="h-3.5 w-3.5" style={{ color }} />
            </span>
          ) : (
            <span className="mt-2.5 h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ background: color }} />
          )}
          <span style={{ paddingTop: Icon ? '4px' : 0 }}>{bullet[lang]}</span>
        </motion.li>
      );
    })}
  </ul>
);

const StatGrid = ({ stats, big }) => (
  <div
    className="grid grid-cols-2 sm:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-white/10"
    style={{ background: 'rgba(var(--ink-rgb), 0.04)' }}
  >
    {stats.map(({ value, label }, i) => (
      <div key={i} className="px-5 py-6 backdrop-blur" style={{ background: 'rgba(var(--surface-rgb), 0.5)' }}>
        <div className={`font-display font-700 text-white ${big ? 'text-4xl md:text-5xl' : 'text-3xl'}`}>{value}</div>
        <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-white/55">{label}</div>
      </div>
    ))}
  </div>
);

const HeroBody = ({ slide, lang }) => (
  <div>
    <p className="font-body text-lg text-white/70 mb-8 max-w-xl">{slide.subtitle[lang]}</p>
    <StatGrid stats={slide.stats.map((s) => ({ value: s.value, label: s.label[lang] }))} />
    <p className="mt-8 font-mono text-xs uppercase tracking-widest text-white/40">{slide.credit[lang]}</p>
  </div>
);

const StatsBody = ({ slide, lang }) => (
  <div>
    <StatGrid stats={slide.stats.map((s) => ({ value: s.value, label: s.label[lang] }))} big />
    {slide.footnote && <p className="mt-8 font-body text-white/60">{slide.footnote[lang]}</p>}
  </div>
);

const CardsBody = ({ slide, lang }) => (
  <div
    className="grid gap-4"
    style={{ gridTemplateColumns: `repeat(${Math.min(slide.cards.length, 3)}, minmax(0, 1fr))` }}
  >
    {slide.cards.map((card, i) => {
      const Icon = BULLET_ICONS[card.icon] || null;
      return (
        <motion.div
          key={i}
          {...fadeUp(i)}
          className="rounded-2xl border overflow-hidden"
          style={{ borderColor: withAlpha(card.color, 0.25), background: 'rgba(var(--ink-rgb), 0.03)' }}
        >
          <div className="h-1" style={{ background: card.color }} />
          <div style={{ padding: '1.25rem' }}>
            {Icon && (
              <span
                className="mb-3 flex items-center justify-center rounded-xl"
                style={{ width: '34px', height: '34px', background: withAlpha(card.color, 0.1), border: `1px solid ${withAlpha(card.color, 0.33)}` }}
              >
                <Icon className="h-4 w-4" style={{ color: card.color }} />
              </span>
            )}
            <h3 className="font-display text-lg font-700 text-white" style={{ marginBottom: '0.375rem' }}>{card.title[lang]}</h3>
            <p className="font-body text-sm text-white/60 leading-relaxed">{card.desc[lang]}</p>
          </div>
        </motion.div>
      );
    })}
  </div>
);

const TimelineBody = ({ slide, lang, color }) => (
  <div className="relative">
    {slide.steps.map((step, i) => (
      <motion.div key={i} {...fadeUp(i)} className="relative flex gap-4" style={{ paddingBottom: i < slide.steps.length - 1 ? '1.75rem' : 0 }}>
        {i < slide.steps.length - 1 && (
          <span
            className="absolute"
            style={{ left: '15px', top: '32px', bottom: '-4px', width: '1px', background: withAlpha(color, 0.25) }}
          />
        )}
        <span
          className="relative flex items-center justify-center rounded-full font-mono text-xs font-700 flex-shrink-0"
          style={{ width: '32px', height: '32px', color, background: withAlpha(color, 0.1), border: `1px solid ${withAlpha(color, 0.4)}` }}
        >
          {String(i + 1).padStart(2, '0')}
        </span>
        <p className="font-body text-lg text-white/85" style={{ paddingTop: '5px' }}>{step[lang]}</p>
      </motion.div>
    ))}
  </div>
);

const RisksBody = ({ slide, lang }) => (
  <div className="space-y-3">
    {slide.pairs.map((pair, i) => (
      <motion.div
        key={i}
        {...fadeUp(i)}
        className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl border"
        style={{ borderColor: 'rgba(var(--ink-rgb), 0.08)', background: 'rgba(var(--ink-rgb), 0.03)', padding: '0.9rem 1.1rem' }}
      >
        <span className="flex items-center gap-2 flex-shrink-0" style={{ width: '220px' }}>
          <AlertTriangle className="h-4 w-4 flex-shrink-0" style={{ color: 'rgb(255,107,0)' }} />
          <span className="font-body text-sm text-white/80">{pair.risk[lang]}</span>
        </span>
        <ArrowRight className="hidden sm:block h-4 w-4 flex-shrink-0" style={{ color: 'rgba(var(--ink-rgb), 0.3)' }} />
        <span className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 flex-shrink-0" style={{ color: 'rgb(0,255,102)' }} />
          <span className="font-body text-sm text-white/80">{pair.fix[lang]}</span>
        </span>
      </motion.div>
    ))}
  </div>
);

const CreditsBody = ({ slide, lang, color }) => (
  <div>
    <div className="grid gap-4 sm:grid-cols-2">
      {slide.people.map((person, i) => (
        <motion.div
          key={i}
          {...fadeUp(i)}
          className="rounded-2xl border"
          style={{ borderColor: 'rgba(var(--ink-rgb), 0.1)', background: 'rgba(var(--ink-rgb), 0.03)', padding: '1.25rem' }}
        >
          <span
            className="mb-3 inline-flex items-center justify-center rounded-full font-display font-700"
            style={{ width: '40px', height: '40px', color, background: withAlpha(color, 0.1), border: `1px solid ${withAlpha(color, 0.33)}` }}
          >
            {person.name.charAt(0)}
          </span>
          <h3 className="font-display text-lg font-700 text-white">{person.name}</h3>
          <p className="font-body text-sm text-white/55">{person.role[lang]}</p>
        </motion.div>
      ))}
    </div>
    <p className="mt-6 font-mono text-[10px] uppercase tracking-widest text-white/40">{slide.docLine[lang]}</p>
  </div>
);

const ThanksBody = ({ slide, lang }) => (
  <div>
    <p className="font-body text-xl text-white/75 mb-3 max-w-xl">{slide.subtitle[lang]}</p>
    {slide.footnote && <p className="font-mono text-xs uppercase tracking-widest text-white/40">{slide.footnote[lang]}</p>}
  </div>
);

const SlideBody = ({ slide, lang }) => {
  const color = slide.dept.color;
  switch (slide.layout) {
    case 'hero': return <HeroBody slide={slide} lang={lang} />;
    case 'stats': return <StatsBody slide={slide} lang={lang} />;
    case 'cards': return <CardsBody slide={slide} lang={lang} />;
    case 'timeline': return <TimelineBody slide={slide} lang={lang} color={color} />;
    case 'risks': return <RisksBody slide={slide} lang={lang} />;
    case 'credits': return <CreditsBody slide={slide} lang={lang} color={color} />;
    case 'thanks': return <ThanksBody slide={slide} lang={lang} />;
    default: return <DefaultBody slide={slide} lang={lang} color={color} />;
  }
};

const PresentationMode = () => {
  const { lang } = useLanguage();
  const [current, setCurrent] = useState(0);
  const slide = SLIDES[current];
  const total = SLIDES.length;

  const goTo = (index) => setCurrent(Math.max(0, Math.min(total - 1, index)));
  const next = () => goTo(current + 1);
  const prev = () => goTo(current - 1);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') goTo(current + 1);
      if (e.key === 'ArrowLeft') goTo(current - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [current]);

  return (
    <div className="relative flex flex-col items-center justify-center px-4 py-20" style={{ zIndex: 10, minHeight: '90vh', background: 'var(--page-bg)' }}>
      <div className="w-full max-w-5xl z-10">
        {/* Progress dots */}
        <div className="flex items-center gap-1.5 mb-8" role="group" aria-label="Slide navigation">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Slide ${i + 1}`}
              aria-current={i === current ? 'true' : undefined}
              className="h-1.5 rounded-full transition-all duration-500"
              style={{
                width: i === current ? '28px' : '10px',
                background: i === current ? slide.dept.color : 'rgba(var(--ink-rgb), 0.15)',
              }}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative border overflow-hidden"
            style={{ borderColor: 'rgba(var(--ink-rgb), 0.1)', background: 'rgba(var(--surface-rgb), 0.72)', borderRadius: '1.5rem', minHeight: '420px' }}
          >
            <div className="absolute inset-x-0 top-0 h-1" style={{ background: slide.dept.color }} />
            <div
              className="absolute top-4 right-6 font-display font-900 leading-none select-none pointer-events-none"
              style={{ fontSize: '220px', color: slide.dept.color, opacity: 0.08 }}
            >
              {String(current + 1).padStart(2, '0')}
            </div>

            <div className="relative p-10">
              <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: slide.dept.color }}>
                {slide.dept.label[lang]} · {String(current).padStart(2, '0')} / {total - 1}
              </p>

              <h2
                className="font-display text-4xl md:text-5xl font-900 text-white mb-10 tracking-tight"
                style={{ lineHeight: 1.05, whiteSpace: 'pre-line' }}
              >
                {slide.title[lang]}
              </h2>

              <SlideBody slide={slide} lang={lang} />
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-between items-center mt-10 px-2">
          <button
            id="prev-slide-btn"
            onClick={prev}
            disabled={current === 0}
            className="px-6 py-3 rounded-full border border-white/15 bg-white/5 text-xs font-mono uppercase tracking-widest text-white/70 transition-all hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
          >
            ‹ {lang === 'pt' ? 'Anterior' : 'Prev'}
          </button>

          <div className="text-center">
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/35">
              {HINT[lang]}
            </p>
            <p className="font-mono text-sm text-white/60 mt-1">
              {String(current + 1).padStart(2, '0')} {OF[lang]} {total}
            </p>
          </div>

          <button
            id="next-slide-btn"
            onClick={next}
            disabled={current === total - 1}
            className="px-6 py-3 rounded-full text-xs font-mono uppercase tracking-widest text-black transition-all hover:scale-105 disabled:opacity-30 disabled:cursor-not-allowed"
            style={{ background: slide.dept.color }}
          >
            {lang === 'pt' ? 'Próximo' : 'Next'} ›
          </button>
        </div>
      </div>
    </div>
  );
};

export default PresentationMode;
