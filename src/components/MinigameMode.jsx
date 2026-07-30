import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Play, Check, X } from 'lucide-react';
import { QUESTIONS } from '../data/simulatorData';
import { useLanguage } from '../contexts/LanguageContext';

const UI = {
  kicker: { pt: '04 — Simulador do Fluxo', en: '04 — Flow Simulator' },
  title: { pt: 'Simulador do Fluxo', en: 'Flow Simulator' },
  intro: (total) => ({
    pt: `Teste seu conhecimento do processo: ${total} perguntas, cada uma com uma resposta correta.`,
    en: `Test your knowledge of the process: ${total} questions, each with one correct answer.`,
  }),
  cardIntro: (total) => ({
    pt: `${total} perguntas sobre o fluxo Comercial & PCP. Responda e veja se acertou, com a explicação de cada etapa.`,
    en: `${total} questions about the Commercial & PCP flow. Answer and see if you got it right, with an explanation for each step.`,
  }),
  start: { pt: 'Iniciar Teste', en: 'Start Test' },
  scoreLabel: { pt: 'Acertos', en: 'Score' },
  question: { pt: 'Pergunta', en: 'Question' },
  correct: { pt: 'Correto', en: 'Correct' },
  incorrect: { pt: 'Incorreto', en: 'Incorrect' },
  nextQuestion: { pt: 'Próxima pergunta', en: 'Next question' },
  seeResult: { pt: 'Ver resultado', en: 'See result' },
  passedTitle: { pt: 'Você domina o fluxo', en: 'You know the flow well' },
  failedTitle: { pt: 'Vale revisar o fluxo', en: 'Worth reviewing the flow' },
  gotRight: (score, total) => ({
    pt: [`Você acertou `, score, ` de ${total} perguntas.`],
    en: [`You got `, score, ` out of ${total} questions right.`],
  }),
  passedNote: { pt: 'Bom domínio das regras de classificação, aprovação e liberação do processo.', en: 'Good grasp of the process’ classification, approval and release rules.' },
  failedNote: { pt: 'Reveja a aba Jornada para entender melhor as fases onde errou.', en: 'Revisit the Journey tab to better understand the phases you missed.' },
  restart: { pt: 'Refazer Teste', en: 'Retake Test' },
};

const MinigameMode = () => {
  const { lang } = useLanguage();
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const total = QUESTIONS.length;
  const question = QUESTIONS[current];

  const selectOption = (option) => {
    if (selected) return;
    setSelected(option);
    if (option.correct) setScore((s) => s + 1);
  };

  const advance = () => {
    setSelected(null);
    if (current < total - 1) {
      setCurrent((c) => c + 1);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setStarted(false);
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  const passed = score >= Math.ceil(total * 0.6);

  return (
    <div className="relative flex flex-col items-center justify-center px-4 py-20" style={{ zIndex: 10, minHeight: '90vh', background: 'var(--page-bg)' }}>
      <div className="w-full max-w-3xl z-10">
        <p className="font-mono text-[11px] uppercase tracking-mega text-white/40 mb-3">{UI.kicker[lang]}</p>
        <h2 className="font-display text-4xl md:text-5xl font-900 text-white tracking-tight mb-4">{UI.title[lang]}</h2>
        <p className="font-body text-white/55 mb-10">
          {UI.intro(total)[lang]}
        </p>

        <AnimatePresence mode="wait">
          {!started ? (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="border p-14 text-center"
              style={{ background: 'rgba(var(--surface-rgb), 0.72)', borderRadius: '1.5rem', borderColor: 'rgba(var(--ink-rgb), 0.1)' }}
            >
              <div
                className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border"
                style={{ borderColor: 'rgba(255,0,255,0.4)', background: 'rgba(255,0,255,0.08)' }}
              >
                <Zap className="h-7 w-7" style={{ color: 'rgb(255,0,255)' }} />
              </div>
              <p className="font-body text-lg text-white/75 mb-10 max-w-md mx-auto">
                {UI.cardIntro(total)[lang]}
              </p>
              <button
                id="start-sim-btn"
                onClick={() => setStarted(true)}
                className="inline-flex items-center gap-2 rounded-full px-8 py-4 font-mono text-sm uppercase tracking-widest text-white transition-transform hover:scale-105"
                style={{ background: 'linear-gradient(90deg, rgb(255,0,255), rgb(0,240,255))' }}
              >
                <Play className="h-4 w-4" /> {UI.start[lang]}
              </button>
            </motion.div>
          ) : !finished ? (
            <motion.div
              key={`question-${current}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex gap-1.5 flex-1" style={{ marginRight: '1.5rem' }}>
                  {QUESTIONS.map((_, i) => (
                    <div
                      key={i}
                      className="h-1 flex-1 rounded-full transition-all duration-500"
                      style={{ background: i <= current ? question.dept.color : 'rgba(var(--ink-rgb), 0.12)' }}
                    />
                  ))}
                </div>
                <span className="font-mono text-xs uppercase tracking-widest text-white/50 flex-shrink-0">
                  {UI.scoreLabel[lang]}: <span className="text-white" style={{ fontWeight: 700 }}>{score}</span>/{total}
                </span>
              </div>

              <div
                className="border p-10 md:p-12"
                style={{ borderColor: `${question.dept.color}55`, background: 'rgba(var(--surface-rgb), 0.72)', borderRadius: '1.5rem' }}
              >
                <p
                  className="font-mono text-xs uppercase tracking-widest mb-4"
                  style={{ color: question.dept.color }}
                >
                  {UI.question[lang]} {current + 1}/{total} · {question.dept.label[lang]}
                </p>
                <h3 className="font-display text-2xl md:text-3xl font-700 text-white mb-8 leading-snug">
                  {question.question[lang]}
                </h3>

                <div className="space-y-3">
                  {question.options.map((opt, i) => {
                    const isSelected = selected === opt;
                    const showResult = !!selected;
                    const borderColor = !showResult
                      ? 'rgba(var(--ink-rgb), 0.1)'
                      : opt.correct
                        ? 'rgb(0,255,102)'
                        : isSelected
                          ? 'rgb(255,60,60)'
                          : 'rgba(var(--ink-rgb), 0.08)';
                    const bg = !showResult
                      ? 'rgba(var(--ink-rgb), 0.03)'
                      : opt.correct
                        ? 'rgba(0,255,102,0.1)'
                        : isSelected
                          ? 'rgba(255,60,60,0.1)'
                          : 'rgba(var(--ink-rgb), 0.02)';
                    return (
                      <button
                        key={i}
                        onClick={() => selectOption(opt)}
                        disabled={showResult}
                        className="w-full text-left px-6 py-4 rounded-2xl border font-body text-base flex items-center justify-between gap-4 transition-all duration-300"
                        style={{
                          borderColor,
                          background: bg,
                          color: showResult && !opt.correct && !isSelected ? 'rgba(var(--ink-rgb), 0.35)' : 'rgba(var(--ink-rgb), 0.9)',
                        }}
                      >
                        <span>{opt.text[lang]}</span>
                        {showResult && opt.correct && <Check className="h-5 w-5 flex-shrink-0" style={{ color: 'rgb(0,255,102)' }} />}
                        {showResult && !opt.correct && isSelected && <X className="h-5 w-5 flex-shrink-0" style={{ color: 'rgb(255,60,60)' }} />}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {selected && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div
                        className="mt-6 rounded-xl border p-4"
                        style={{
                          borderColor: selected.correct ? 'rgba(0,255,102,0.3)' : 'rgba(255,60,60,0.3)',
                          background: selected.correct ? 'rgba(0,255,102,0.05)' : 'rgba(255,60,60,0.05)',
                        }}
                      >
                        <p
                          className="font-mono text-xs uppercase tracking-widest"
                          style={{ marginBottom: '0.5rem', color: selected.correct ? 'rgb(0,255,102)' : 'rgb(255,60,60)' }}
                        >
                          {selected.correct ? UI.correct[lang] : UI.incorrect[lang]}
                        </p>
                        <p className="font-body text-white/70 leading-relaxed">{selected.explanation[lang]}</p>
                      </div>
                      <button
                        id="next-question-btn"
                        onClick={advance}
                        className="mt-6 rounded-full px-7 py-3 font-mono text-xs uppercase tracking-widest text-black transition-transform hover:scale-105"
                        style={{ background: question.dept.color }}
                      >
                        {current < total - 1 ? UI.nextQuestion[lang] : UI.seeResult[lang]}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="border p-14 text-center"
              style={{ background: 'rgba(var(--surface-rgb), 0.72)', borderRadius: '1.5rem', borderColor: 'rgba(var(--ink-rgb), 0.1)' }}
            >
              <div
                className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border"
                style={{
                  borderColor: passed ? 'rgba(0,255,102,0.4)' : 'rgba(255,107,0,0.4)',
                  background: passed ? 'rgba(0,255,102,0.08)' : 'rgba(255,107,0,0.08)',
                }}
              >
                {passed ? (
                  <Check className="h-7 w-7" style={{ color: 'rgb(0,255,102)' }} />
                ) : (
                  <X className="h-7 w-7" style={{ color: 'rgb(255,107,0)' }} />
                )}
              </div>
              <h3 className="font-display text-3xl font-900 text-white mb-4 tracking-tight">
                {passed ? UI.passedTitle[lang] : UI.failedTitle[lang]}
              </h3>
              <p className="font-body text-white/60" style={{ marginBottom: '0.5rem' }}>
                {UI.gotRight(score, total)[lang][0]}<strong className="text-white text-2xl">{UI.gotRight(score, total)[lang][1]}</strong>{UI.gotRight(score, total)[lang][2]}
              </p>
              <p className="font-body text-white/45 text-sm mb-10 max-w-md mx-auto">
                {passed ? UI.passedNote[lang] : UI.failedNote[lang]}
              </p>
              <button
                id="restart-sim-btn"
                onClick={restart}
                className="px-8 py-4 rounded-full border border-white/15 bg-white/5 font-mono text-xs uppercase tracking-widest text-white/80 transition-all hover:bg-white/10"
              >
                {UI.restart[lang]}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default MinigameMode;
