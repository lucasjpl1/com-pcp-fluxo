import React, { useState, useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import { AnimatePresence, motion } from 'framer-motion';
import Hero from './components/Hero';
import JourneySection from './components/JourneySection';
import PresentationMode from './components/PresentationMode';
import MinigameMode from './components/MinigameMode';
import BomSimulator from './components/BomSimulator';
import Footer from './components/Footer';
import './App.css';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { Sun, Moon, Layers } from 'lucide-react';
import { TAB_HASH, HASH_TAB, parseHash } from './utils/hashRoute';

const NAV_ICON_PROPS = {
  xmlns: 'http://www.w3.org/2000/svg', width: 24, height: 24, viewBox: '0 0 24 24',
  fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round',
};

const NAV_ITEMS = [
  {
    mode: 'interactive',
    testId: 'journey',
    labelKey: 'mode.journey',
    icon: (
      <svg {...NAV_ICON_PROPS} className="lucide lucide-git-branch relative z-10 h-3.5 w-3.5" aria-hidden="true">
        <line x1="6" x2="6" y1="3" y2="15"></line><circle cx="18" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><path d="M18 9a9 9 0 0 1-9 9"></path>
      </svg>
    ),
  },
  {
    mode: 'presentation',
    testId: 'slides',
    labelKey: 'mode.slides',
    icon: (
      <svg {...NAV_ICON_PROPS} className="lucide lucide-presentation relative z-10 h-3.5 w-3.5" aria-hidden="true">
        <path d="M2 3h20"></path><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"></path><path d="m7 21 5-5 5 5"></path>
      </svg>
    ),
  },
  {
    mode: 'minigame',
    testId: 'game',
    labelKey: 'mode.simulator',
    icon: (
      <svg {...NAV_ICON_PROPS} className="lucide lucide-gamepad2 lucide-gamepad-2 relative z-10 h-3.5 w-3.5" aria-hidden="true">
        <line x1="6" x2="10" y1="11" y2="11"></line><line x1="8" x2="8" y1="9" y2="13"></line><line x1="15" x2="15.01" y1="12" y2="12"></line><line x1="18" x2="18.01" y1="10" y2="10"></line><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"></path>
      </svg>
    ),
  },
  {
    mode: 'bom',
    testId: 'bom',
    labelKey: 'mode.bom',
    icon: <Layers className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />,
  },
];

// Shared by desktop and mobile nav so both stay in sync (active state,
// aria-current, ids/testids) instead of drifting as two hand-maintained lists.
const NavButton = ({ item, active, onClick, variant, t }) => {
  const { mode, testId, labelKey, icon } = item;
  const idPrefix = variant === 'mobile' ? 'mode-mobile-btn' : 'mode-btn';
  const testPrefix = variant === 'mobile' ? 'mode-mobile' : 'mode';
  const className =
    variant === 'mobile'
      ? 'flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-500 transition-colors duration-300'
      : `relative flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-500 transition-colors duration-300`;
  const style =
    variant === 'mobile'
      ? { color: active ? 'var(--page-bg)' : 'rgba(var(--ink-rgb), 0.6)', background: active ? 'rgb(var(--ink-rgb))' : 'transparent' }
      : { color: active ? 'var(--page-bg)' : 'rgba(var(--ink-rgb), 0.6)' };

  return (
    <button
      id={`${idPrefix}-${mode}`}
      onClick={onClick}
      data-testid={`${testPrefix}-${testId}`}
      className={className}
      style={style}
      aria-current={active ? 'page' : undefined}
    >
      {variant !== 'mobile' && active && <span className="absolute inset-0 rounded-full bg-white" style={{ opacity: 1 }}></span>}
      {icon}
      <span className={variant === 'mobile' ? undefined : 'relative z-10'}>{t(labelKey)}</span>
    </button>
  );
};

function AppContent() {
  const [viewMode, setViewMode] = useState(() => HASH_TAB[parseHash().tabSlug] || 'interactive');
  const { lang, toggleLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  // Keep the URL's tab slug in sync with the active tab (e.g. #jornada, #bom)
  // so it can be bookmarked or shared. Only rewrites when the tab itself
  // changed — a node id already in the hash (#jornada/fs_c) is left alone,
  // since JourneySection owns that part of the route.
  useEffect(() => {
    const { tabSlug } = parseHash();
    if (tabSlug !== TAB_HASH[viewMode]) {
      window.location.hash = TAB_HASH[viewMode];
    }
  }, [viewMode]);

  // Back/forward navigation and pasted links change the hash without a
  // React state change — pick that up and switch tabs accordingly.
  useEffect(() => {
    const onHashChange = () => {
      const { tabSlug } = parseHash();
      const nextMode = HASH_TAB[tabSlug];
      if (nextMode) setViewMode((prev) => (prev === nextMode ? prev : nextMode));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  const modeVariants = {
    initial: { opacity: 0, y: 24, filter: 'blur(6px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
    exit: { opacity: 0, y: -16, filter: 'blur(6px)', transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <div className="relative min-h-screen selection:bg-white/30 selection:text-white" style={{ background: 'var(--page-bg)' }}>
      <div className="noise"></div>

      <div className="relative z-10 flex flex-col">
        <header className="fixed top-0 left-0 right-0 z-50 glass" data-testid="main-header">
          <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-3 md:px-10">
            <a href="#top" className="group flex items-center gap-2" data-testid="brand-logo">
              <span className="font-mono text-[10px] uppercase tracking-mega text-white/50">Fluxo</span>
              <span className="font-display text-sm font-700 tracking-tight text-white">COM · PCP</span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-black/40 p-1 md:flex" aria-label="mode switcher">
              {NAV_ITEMS.map((item) => (
                <NavButton
                  key={item.mode}
                  item={item}
                  active={viewMode === item.mode}
                  onClick={() => setViewMode(item.mode)}
                  variant="desktop"
                  t={t}
                />
              ))}
            </nav>

            <div className="flex items-center gap-2">
              {/* Theme Toggle */}
              <button
                id="theme-toggle-btn"
                onClick={toggleTheme}
                data-testid="theme-toggle"
                className="flex items-center justify-center rounded-full border border-white/15 h-8 w-8 text-white/80 transition-all duration-300 hover:border-white/40 hover:text-white hover:scale-105"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              </button>

              {/* Language Toggle */}
              <button
                id="lang-toggle-btn"
                onClick={toggleLang}
                data-testid="lang-toggle"
                className="flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-xs font-mono uppercase tracking-widest text-white/80 transition-all duration-300 hover:border-white/40 hover:text-white hover:scale-105"
                aria-label="Toggle language"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-languages h-3.5 w-3.5" aria-hidden="true"><path d="m5 8 6 6"></path><path d="m4 14 6-6 2-3"></path><path d="M2 5h12"></path><path d="M7 2h1"></path><path d="m22 22-5-10-5 10"></path><path d="M14 18h6"></path></svg>
                <span className={lang === 'pt' ? 'text-white font-bold' : 'text-white/40'}>PT</span>
                <span className="text-white/20">/</span>
                <span className={lang === 'en' ? 'text-white font-bold' : 'text-white/40'}>EN</span>
              </button>
            </div>
          </div>

          {/* Mobile Nav */}
          <nav className="flex items-center justify-center gap-1 border-t border-white/5 pb-2 pt-1 md:hidden" aria-label="mode switcher">
            {NAV_ITEMS.map((item) => (
              <NavButton
                key={item.mode}
                item={item}
                active={viewMode === item.mode}
                onClick={() => setViewMode(item.mode)}
                variant="mobile"
                t={t}
              />
            ))}
          </nav>
        </header>

        <main style={{ opacity: 1 }}>
          <Hero />
          <AnimatePresence mode="wait">
            {viewMode === 'interactive' && (
              <motion.div key="interactive" variants={modeVariants} initial="initial" animate="animate" exit="exit">
                <JourneySection />
              </motion.div>
            )}
            {viewMode === 'presentation' && (
              <motion.div key="presentation" variants={modeVariants} initial="initial" animate="animate" exit="exit">
                <PresentationMode />
              </motion.div>
            )}
            {viewMode === 'minigame' && (
              <motion.div key="minigame" variants={modeVariants} initial="initial" animate="animate" exit="exit">
                <MinigameMode />
              </motion.div>
            )}
            {viewMode === 'bom' && (
              <motion.div key="bom" variants={modeVariants} initial="initial" animate="animate" exit="exit">
                <BomSimulator />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
