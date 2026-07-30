import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const ROLE_LUCAS = { pt: 'Analista de Implementação de Sistemas', en: 'Systems Implementation Analyst' };
const ROLE_NATALIA = { pt: 'Analista de PCP', en: 'PCP Analyst' };
const DOC_LINE = {
  pt: 'Documento para uso interno — Comunicação Comercial & PCP — 2026',
  en: 'For internal use — Commercial Communication & PCP — 2026',
};

const Footer = () => {
  const { t, lang } = useLanguage();
  return (
    <footer className="relative border-t border-white/10 px-5 py-20 md:px-10 md:py-28" data-testid="footer">
      <div className="mx-auto max-w-[1400px]">
        <div className="" style={{ opacity: 1, transform: 'none' }}>
          <p className="font-mono text-[11px] uppercase tracking-mega text-white/40">{t('team.title')}</p>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/40 p-7 backdrop-blur" data-testid="creator-lucas">
              <h3 className="font-display text-2xl font-700 text-white">Lucas Jesus</h3>
              <p className="mt-1 font-body text-sm text-white/50">{ROLE_LUCAS[lang]}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href="https://linkedin.com/in/lucasjesuspires" target="_blank" rel="noopener noreferrer" data-testid="link-lucas-linkedin" className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-mono text-xs uppercase tracking-widest text-white/75 transition-all duration-300 hover:border-white/50 hover:text-white hover:-translate-y-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin h-3.5 w-3.5" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>LinkedIn
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right h-3 w-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg>
                </a>
                <a href="https://github.com/lucasjpl1" target="_blank" rel="noopener noreferrer" data-testid="link-lucas-github" className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-mono text-xs uppercase tracking-widest text-white/75 transition-all duration-300 hover:border-white/50 hover:text-white hover:-translate-y-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github h-3.5 w-3.5" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>GitHub
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right h-3 w-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg>
                </a>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/40 p-7 backdrop-blur" data-testid="creator-natália">
              <h3 className="font-display text-2xl font-700 text-white">Natália Rocha</h3>
              <p className="mt-1 font-body text-sm text-white/50">{ROLE_NATALIA[lang]}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href="https://www.linkedin.com/in/nat%C3%A1lia-martins-da-rocha-215796163/" target="_blank" rel="noopener noreferrer" data-testid="link-natália-linkedin" className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-mono text-xs uppercase tracking-widest text-white/75 transition-all duration-300 hover:border-white/50 hover:text-white hover:-translate-y-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin h-3.5 w-3.5" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>LinkedIn
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right h-3 w-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-14 border-t border-white/5 pt-8">
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/35">{DOC_LINE[lang]}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
