import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Circle, FileText, Play, Diamond, Layers, X, ArrowRight, ArrowLeft, CornerDownRight, Search } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { SECTORS, TICKER_ITEMS, PHASES } from '../data/journeyData';
import { getNextSteps, getPrevSteps } from '../data/flowGraph';
import { TAB_HASH, parseHash } from '../utils/hashRoute';

const ICONS = { circle: Circle, 'file-text': FileText, play: Play, diamond: Diamond, layers: Layers };

const KIND_LABEL = {
  circle: { pt: 'Início / Fim de processo', en: 'Start / End of process' },
  diamond: { pt: 'Ponto de decisão', en: 'Decision point' },
  layers: { pt: 'Opção / modalidade', en: 'Option / modality' },
  'file-text': { pt: 'Documento', en: 'Document' },
  play: { pt: 'Etapa de processo', en: 'Process step' },
};

const UI = {
  back: { pt: 'Voltar', en: 'Back' },
  close: { pt: 'Fechar', en: 'Close' },
  cameFrom: { pt: 'Vem de:', en: 'Comes from:' },
  nextAlternatives: { pt: 'Próximos passos — alternativas', en: 'Next steps — alternatives' },
  nextStep: { pt: 'Próximo passo', en: 'Next step' },
  endOfFlow: { pt: 'Fim do fluxo.', en: 'End of flow.' },
  searchPlaceholder: { pt: 'Buscar etapa por nome, setor ou ID…', en: 'Search step by name, sector or ID…' },
  searchNoResults: { pt: 'Nenhuma etapa encontrada.', en: 'No step found.' },
};

// Flat id -> { node, phase } lookup built once from PHASES, used by the modal
// to resolve whichever node the user navigates to via the flow graph.
const NODE_INDEX = {};
PHASES.forEach((phase) => {
  phase.nodes.forEach((node) => {
    NODE_INDEX[node.id] = { node, phase };
  });
});

const revealProps = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

const SectorCard = ({ sector, lang }) => (
  <motion.div {...revealProps}>
    <div
      className="group relative h-full overflow-hidden rounded-2xl border p-6"
      style={{ borderColor: 'rgba(var(--ink-rgb), 0.16)', background: 'rgba(var(--surface-rgb), 0.85)' }}
    >
      <div className="absolute inset-x-0 top-0 h-1" style={{ background: sector.color }} />
      <div
        className="absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-30 blur-2xl transition-opacity duration-500 group-hover:opacity-70"
        style={{ background: sector.color }}
      />
      <div className="relative">
        <span
          className="inline-block h-3 w-3 rounded-full"
          style={{ background: sector.color, boxShadow: `${sector.color} 0px 0px 14px` }}
        />
        <h3 className="mt-5 font-display text-xl font-700 text-white">{sector.name[lang]}</h3>
        <p className="mt-2 font-mono text-[10px] uppercase tracking-widest" style={{ color: sector.color }}>
          {sector.hex}
        </p>
      </div>
    </div>
  </motion.div>
);

const NodeCard = ({ node, onSelect, connector, lang }) => {
  const Icon = ICONS[node.icon] || Play;
  return (
    <div className="relative">
      <button
        data-testid={`node-${node.id}`}
        onClick={() => onSelect(node.id)}
        className="group relative flex w-full flex-col items-start overflow-hidden rounded-xl border-l-4 p-4 text-left transition-colors duration-300"
        aria-label={`${node.dept[lang]} — ${node.title[lang]}`}
        style={{
          borderTopWidth: '1px', borderTopStyle: 'solid', borderTopColor: 'rgba(var(--ink-rgb), 0.16)',
          borderRightWidth: '1px', borderRightStyle: 'solid', borderRightColor: 'rgba(var(--ink-rgb), 0.16)',
          borderBottomWidth: '1px', borderBottomStyle: 'solid', borderBottomColor: 'rgba(var(--ink-rgb), 0.16)',
          borderLeftColor: node.color,
          borderRadius: node.pill ? '9999px' : '0.75rem',
          background: 'rgba(var(--surface-rgb), 0.9)',
          boxShadow: `0 8px 30px rgba(var(--scrim-rgb), 0.35), 0 0 0 1px ${node.color.replace('rgb', 'rgba').replace(')', ', 0.06)')}`,
        }}
      >
        <span
          className="absolute -right-6 -top-6 h-16 w-16 rounded-full opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-60"
          style={{ background: node.color }}
        />
        <div className="relative flex w-full items-center justify-between gap-2">
          <span className="flex items-center gap-2">
            <Icon className="h-3.5 w-3.5" style={{ color: node.color }} />
            <span className="font-mono text-[9px] uppercase tracking-widest text-white/40">{node.id}</span>
          </span>
        </div>
        <h4 className="relative mt-2 font-grotesk text-sm font-500 leading-snug text-white">{node.title[lang]}</h4>
        <span className="relative mt-3 font-mono text-[9px] uppercase tracking-widest" style={{ color: node.color }}>
          {node.dept[lang]}
        </span>
      </button>

      {/* Flow connector — visual cue that this step leads into the next card in reading order */}
      {connector && (
        <div
          className="pointer-events-none absolute z-10 hidden items-center justify-center rounded-full border md:flex"
          style={{
            width: '22px',
            height: '22px',
            right: '-11px',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'var(--page-bg)',
            borderColor: `${node.color}66`,
          }}
        >
          <ArrowRight className="h-3 w-3" style={{ color: node.color }} />
        </div>
      )}
    </div>
  );
};

const Phase = ({ phase, index, registerRef, onNodeSelect, lang }) => {
  const ref = useRef(null);

  useEffect(() => {
    registerRef(index, ref.current);
    return () => registerRef(index, null);
  }, [index, registerRef]);

  return (
    <div ref={ref} className="relative py-16 md:py-24" data-testid={`phase-${index + 1}`}>
      <motion.div {...revealProps}>
        <div className="flex items-baseline gap-4">
          <span
            className="font-display text-6xl font-900 leading-none tracking-tighter md:text-8xl"
            style={{ color: phase.color, opacity: 0.22 }}
          >
            {phase.number}
          </span>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-mega text-white/40">{phase.label[lang]}</p>
            <h3 className="font-grotesk text-2xl font-700 tracking-tight text-white md:text-4xl">{phase.title[lang]}</h3>
            <p className="mt-1 font-body text-sm text-white/50">{phase.subtitle[lang]}</p>
          </div>
        </div>
      </motion.div>

      <div
        className="pointer-events-none absolute left-[7px] top-40 bottom-8 hidden w-px md:block"
        style={{ background: `linear-gradient(${phase.color}, transparent)` }}
      />

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {phase.nodes.map((node, i) => (
          <NodeCard
            key={node.id}
            node={node}
            onSelect={onNodeSelect}
            connector={i < phase.nodes.length - 1}
            lang={lang}
          />
        ))}
      </div>
    </div>
  );
};

const NodeDetailModal = ({ activeId, history, onNavigate, onBack, onClose, lang }) => {
  const dialogRef = useRef(null);

  // Move focus into the dialog whenever it opens or the user navigates to a
  // different node inside it; returning focus to the trigger on close is
  // handled by the parent's closeModal (it knows which element opened it).
  // Focused synchronously (no rAF/timeout) — the panel is already in the DOM
  // and focusable even mid enter-animation, and deferring risks never firing
  // if the tab is backgrounded when the modal opens.
  useEffect(() => {
    if (!activeId) return;
    dialogRef.current?.querySelector('button')?.focus();
  }, [activeId]);

  const trapTabKey = (e) => {
    if (e.key !== 'Tab' || !dialogRef.current) return;
    const focusable = dialogRef.current.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  if (!activeId) return null;
  const entry = NODE_INDEX[activeId];
  if (!entry) return null;
  const { node, phase } = entry;
  const Icon = ICONS[node.icon] || Play;
  const nextSteps = getNextSteps(activeId);
  const prevSteps = getPrevSteps(activeId);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ padding: '1.25rem' }}
      onClick={onClose}
    >
      <div className="absolute inset-0 backdrop-blur-sm" style={{ background: 'rgba(0,0,0,0.7)' }} />
      <motion.div
        key={activeId}
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="node-detail-title"
        onKeyDown={trapTabKey}
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.98 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg overflow-hidden rounded-2xl border p-7"
        style={{ borderColor: `${node.color}55`, background: 'rgba(var(--surface-rgb), 0.97)', maxHeight: '85vh', overflowY: 'auto' }}
      >
        <div className="absolute inset-x-0 top-0 h-1" style={{ background: node.color }} />

        <button
          onClick={onClose}
          aria-label={UI.close[lang]}
          className="absolute right-4 text-white/40 transition-colors hover:text-white"
          style={{ top: '1.25rem' }}
        >
          <X className="h-4 w-4" />
        </button>

        {history.length > 0 && (
          <button
            onClick={onBack}
            className="mb-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-white/60 transition-colors hover:text-white"
            style={{ borderColor: 'rgba(var(--ink-rgb), 0.15)' }}
          >
            <ArrowLeft className="h-3 w-3" /> {UI.back[lang]}
          </button>
        )}

        <div className="flex items-center gap-2" style={{ marginBottom: '1rem' }}>
          <Icon className="h-4 w-4" style={{ color: node.color }} />
          <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">{node.id}</span>
        </div>

        <h4 id="node-detail-title" className="font-display text-2xl font-700 text-white" style={{ marginBottom: '0.5rem' }}>{node.title[lang]}</h4>
        <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: node.color }}>
          {node.dept[lang]} · {(KIND_LABEL[node.icon] || KIND_LABEL.play)[lang]}
        </p>

        <p className="font-body text-sm text-white/75 leading-relaxed mb-6">{node.desc[lang]}</p>

        <div className="rounded-xl border p-4 mb-6" style={{ borderColor: 'rgba(var(--ink-rgb), 0.15)', background: 'rgba(var(--ink-rgb), 0.05)' }}>
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/40 mb-1">{phase.label[lang]}</p>
          <p className="font-grotesk text-sm text-white/75">{phase.title[lang]}</p>
          <p className="mt-1 font-body text-xs text-white/45">{phase.subtitle[lang]}</p>
        </div>

        {prevSteps.length > 0 && (
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/35 mb-6">
            {UI.cameFrom[lang]} {prevSteps.map((id) => NODE_INDEX[id]?.node.title[lang]).filter(Boolean).join(', ')}
          </p>
        )}

        {nextSteps.length > 0 ? (
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/40 mb-3">
              {nextSteps.length > 1 ? UI.nextAlternatives[lang] : UI.nextStep[lang]}
            </p>
            <div className="space-y-2">
              {nextSteps.map(({ id, label }) => {
                const target = NODE_INDEX[id]?.node;
                if (!target) return null;
                return (
                  <button
                    key={id}
                    onClick={() => onNavigate(id)}
                    className="w-full flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-200 hover:-translate-y-0.5"
                    style={{ borderColor: 'rgba(var(--ink-rgb), 0.15)', background: 'rgba(var(--ink-rgb), 0.05)' }}
                  >
                    <span>
                      {label && (
                        <span className="block font-mono text-[9px] uppercase tracking-widest text-white/40" style={{ marginBottom: '0.125rem' }}>
                          {label[lang]}
                        </span>
                      )}
                      <span className="font-grotesk text-sm text-white">{target.title[lang]}</span>
                    </span>
                    <CornerDownRight className="h-4 w-4 flex-shrink-0" style={{ color: target.color }} />
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/35">{UI.endOfFlow[lang]}</p>
        )}
      </motion.div>
    </motion.div>
  );
};

const JourneySection = () => {
  const { t, lang } = useLanguage();
  const [activePhase, setActivePhase] = useState(0);
  const phase = PHASES[activePhase];
  const phaseRefs = useRef([]);
  const [activeId, setActiveId] = useState(null);
  const [history, setHistory] = useState([]);
  const lastTriggerRef = useRef(null);

  const openNode = (id) => {
    lastTriggerRef.current = document.activeElement;
    setHistory([]);
    setActiveId(id);
  };
  const navigateTo = (id) => {
    setHistory((h) => [...h, activeId]);
    setActiveId(id);
  };
  const goBack = () => {
    setHistory((h) => {
      if (h.length === 0) return h;
      const next = h.slice(0, -1);
      setActiveId(h[h.length - 1]);
      return next;
    });
  };
  const closeModal = () => {
    setActiveId(null);
    setHistory([]);
    if (lastTriggerRef.current instanceof HTMLElement) {
      lastTriggerRef.current.focus();
    }
    lastTriggerRef.current = null;
  };

  useEffect(() => {
    if (!activeId) return;
    const onKey = (e) => e.key === 'Escape' && closeModal();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeId]);

  // Deep links: #jornada/<id> opens that node's modal directly, and works both
  // on first load and when the hash changes later (pasted link, back/forward).
  useEffect(() => {
    const syncFromHash = () => {
      const { tabSlug, subId } = parseHash();
      if (tabSlug !== TAB_HASH.interactive) return;
      if (subId && NODE_INDEX[subId]) {
        setActiveId((prev) => (prev === subId ? prev : subId));
        setHistory([]);
      } else if (!subId) {
        setActiveId((prev) => (prev === null ? prev : null));
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  // Mirror the currently open node back into the URL so it can be bookmarked,
  // shared, or picked up again after a reload.
  useEffect(() => {
    const { tabSlug } = parseHash();
    if (tabSlug !== TAB_HASH.interactive) return;
    const desired = activeId ? `${TAB_HASH.interactive}/${activeId}` : TAB_HASH.interactive;
    if (window.location.hash.replace(/^#\/?/, '') !== desired) {
      window.location.hash = desired;
    }
  }, [activeId]);

  const [query, setQuery] = useState('');
  const [showResults, setShowResults] = useState(false);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return Object.values(NODE_INDEX)
      .filter(({ node }) =>
        node.id.toLowerCase().includes(q) ||
        node.title.pt.toLowerCase().includes(q) ||
        node.title.en.toLowerCase().includes(q) ||
        node.dept.pt.toLowerCase().includes(q) ||
        node.dept.en.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [query]);

  const selectSearchResult = (id) => {
    openNode(id);
    setQuery('');
    setShowResults(false);
  };

  const registerRef = (index, el) => {
    phaseRefs.current[index] = el;
  };

  useEffect(() => {
    let ticking = false;

    const computeActive = () => {
      ticking = false;
      const threshold = window.innerHeight * 0.35;
      let current = 0;
      phaseRefs.current.forEach((el, idx) => {
        if (!el) return;
        if (el.getBoundingClientRect().top <= threshold) current = idx;
      });
      setActivePhase(current);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(computeActive);
    };

    computeActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <section className="relative px-5 py-24 md:px-10 md:py-32" data-testid="legend-section">
        <div className="mx-auto max-w-[1400px]">
          <motion.div {...revealProps}>
            <p className="font-mono text-[11px] uppercase tracking-mega text-white/40">{t('legend.kicker')}</p>
            <h2 className="mt-3 max-w-2xl font-grotesk text-3xl font-700 tracking-tight text-white md:text-5xl">
              {t('legend.title')}
            </h2>
            <p className="mt-4 max-w-xl font-body text-sm text-white/55 md:text-base">{t('legend.subtitle')}</p>
          </motion.div>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {SECTORS.map((sector) => (
              <SectorCard key={sector.key} sector={sector} lang={lang} />
            ))}
          </div>
        </div>
      </section>

      <div className="relative overflow-hidden border-y border-white/10 py-6" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-8 whitespace-nowrap">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span key={idx} className="font-display text-2xl font-700 tracking-tight text-white/12 md:text-4xl">
              {item[lang]} <span className="text-white/25">/</span>
            </span>
          ))}
        </div>
      </div>

      <section className="relative px-5 py-20 md:px-10 md:py-28" data-testid="journey-section">
        <div className="mx-auto max-w-[1400px]">
          <motion.div {...revealProps}>
            <p className="font-mono text-[11px] uppercase tracking-mega text-white/40">{t('journey.kicker')}</p>
            <h2 className="mt-3 max-w-3xl font-grotesk text-3xl font-700 tracking-tight text-white md:text-5xl">
              {t('journey.title')}
            </h2>
            <p className="mt-4 max-w-xl font-body text-sm text-white/55 md:text-base">{t('journey.subtitle')}</p>

            <div className="relative mt-8 max-w-md" data-testid="journey-search">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute h-4 w-4"
                  style={{ left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(var(--ink-rgb), 0.35)' }}
                />
                <input
                  id="journey-search-input"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onFocus={() => setShowResults(true)}
                  onBlur={() => setTimeout(() => setShowResults(false), 150)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      setQuery('');
                      setShowResults(false);
                      e.currentTarget.blur();
                    }
                    if (e.key === 'Enter' && searchResults[0]) {
                      selectSearchResult(searchResults[0].node.id);
                      e.currentTarget.blur();
                    }
                  }}
                  placeholder={UI.searchPlaceholder[lang]}
                  aria-label={UI.searchPlaceholder[lang]}
                  className="w-full font-body text-sm text-white"
                  style={{
                    background: 'rgba(var(--ink-rgb), 0.05)',
                    border: '1px solid rgba(var(--ink-rgb), 0.15)',
                    borderRadius: '0.75rem',
                    padding: '0.7rem 1rem 0.7rem 2.5rem',
                  }}
                />
              </div>

              {showResults && query.trim() && (
                <div
                  className="absolute w-full overflow-hidden rounded-xl border"
                  style={{
                    top: 'calc(100% + 0.5rem)',
                    borderColor: 'rgba(var(--ink-rgb), 0.12)',
                    background: 'rgba(var(--surface-rgb), 0.98)',
                    boxShadow: '0 12px 30px rgba(var(--scrim-rgb), 0.35)',
                    zIndex: 30,
                  }}
                >
                  {searchResults.length > 0 ? (
                    searchResults.map(({ node, phase }) => (
                      <button
                        key={node.id}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => selectSearchResult(node.id)}
                        className="flex w-full items-center justify-between gap-3 text-left transition-colors"
                        style={{ padding: '0.7rem 1rem', borderBottom: '1px solid rgba(var(--ink-rgb), 0.06)' }}
                      >
                        <span>
                          <span className="block font-grotesk text-sm text-white">{node.title[lang]}</span>
                          <span className="font-mono text-[9px] uppercase tracking-widest text-white/40">
                            {node.id} · {phase.label[lang]}
                          </span>
                        </span>
                        <span className="font-mono text-[9px] uppercase tracking-widest flex-shrink-0" style={{ color: node.color }}>
                          {node.dept[lang]}
                        </span>
                      </button>
                    ))
                  ) : (
                    <p className="font-body text-sm text-white/45" style={{ padding: '0.9rem 1rem' }}>
                      {UI.searchNoResults[lang]}
                    </p>
                  )}
                </div>
              )}
            </div>
          </motion.div>

          {PHASES.map((p, idx) => (
            <Phase key={p.number} phase={p} index={idx} registerRef={registerRef} onNodeSelect={openNode} lang={lang} />
          ))}
        </div>
      </section>

      {createPortal(
        <div
          className="pointer-events-none fixed bottom-6 left-1/2 z-40 -translate-x-1/2 md:left-8 md:translate-x-0"
          data-testid="phase-indicator"
        >
          <div
            className="glass flex items-center gap-3 rounded-full px-4 py-2"
            style={{ boxShadow: `${phase.color} 0px 0px 22px -8px` }}
          >
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: phase.color, boxShadow: `${phase.color} 0px 0px 10px` }} />
            <span className="font-mono text-[10px] uppercase tracking-widest text-white/60">{phase.number}</span>
            <span className="max-w-[46vw] truncate font-grotesk text-xs font-500 text-white md:max-w-none">
              {phase.title[lang]}
            </span>
          </div>
        </div>,
        document.body
      )}

      {createPortal(
        <AnimatePresence mode="wait">
          {activeId && (
            <NodeDetailModal
              activeId={activeId}
              history={history}
              onNavigate={navigateTo}
              onBack={goBack}
              onClose={closeModal}
              lang={lang}
            />
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
};

export default JourneySection;
