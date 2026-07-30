import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { SplitText } from './ReactBits';
import SideRays from './SideRays';

const Hero = () => {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center px-5 pt-28 md:px-10 overflow-hidden"
      data-testid="hero-section"
    >
      {/* SideRays WebGL Background — tuned down for light theme, where the same
          intensity/opacity that reads as a moody glow on near-black reads as a
          blown-out, overexposed wash on a light page. */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <SideRays
          speed={1.8}
          rayColor1="#FF00FF"
          rayColor2="#00F0FF"
          intensity={isLight ? 1.1 : 1.8}
          spread={2.2}
          origin="top-right"
          tilt={-10}
          saturation={isLight ? 1.1 : 1.6}
          blend={0.6}
          falloff={1.8}
          opacity={isLight ? 0.28 : 0.65}
        />
      </div>

      {/* Content */}
      <div className="relative z-[2] mx-auto w-full max-w-[1400px]">
        <p
          className="mb-6 font-mono text-[11px] uppercase tracking-mega text-white/60"
          data-testid="hero-kicker"
        >
          {t('hero.kicker')}
        </p>

        <h1 className="font-display font-900 tracking-tighter text-white overflow-visible">
          {/* Line 1 — large display */}
          <span
            className="block"
            style={{ fontSize: 'clamp(1.7rem, 8.5vw, 8.5rem)', lineHeight: 0.9 }}
          >
            <SplitText text={t('hero.title1')} delay={30} />
          </span>
          {/* Line 2 — gradient, slightly smaller so it fits.
              Rendered as one plain text node (no per-letter transforms): background-clip:text
              silently fails to paint when its text content is split into transformed child
              spans, since each transformed span gets promoted to its own compositing layer. */}
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: 'clamp(2rem, 6.5vw, 6rem)',
              lineHeight: 1.0,
              background: 'linear-gradient(92deg, rgb(255, 0, 255), rgb(0, 240, 255))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            {t('hero.title2')}
          </motion.span>
        </h1>

        <div className="mt-8 max-w-2xl">
          <span className="font-mono text-sm text-white/70 md:text-base">
            {t('hero.subtitle')}
          </span>
        </div>

        <div
          className="mt-14 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 sm:grid-cols-4"
          style={{ background: 'rgba(var(--ink-rgb), 0.04)' }}
          data-testid="hero-stats"
        >
          {[
            { value: '55', label: t('hero.steps') },
            { value: '53', label: t('hero.connections') },
            { value: '7', label: t('hero.phases') },
            { value: '5', label: t('hero.sectors') },
          ].map(({ value, label }) => (
            <div
              key={label}
              className="px-5 py-6 backdrop-blur"
              style={{ background: 'rgba(var(--surface-rgb), 0.45)' }}
            >
              <div className="font-display text-3xl font-700 text-white md:text-4xl">{value}</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-white/55">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-[2] mx-auto mt-16 flex w-full max-w-[1400px] items-center justify-between">
        <div className="flex items-center gap-3 text-white/45">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-bounce"
            aria-hidden="true"
          >
            <path d="M12 5v14" />
            <path d="m19 12-7 7-7-7" />
          </svg>
          <span className="font-mono text-[10px] uppercase tracking-widest">
            {t('hero.scroll')}
          </span>
        </div>
        <div className="hidden text-right sm:block">
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/35">
            {t('hero.by')}
          </p>
          <p className="font-grotesk text-sm text-white/70">Lucas Jesus · Natália Rocha</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
