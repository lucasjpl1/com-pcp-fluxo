import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Truck, Factory, FileCheck2, Info, ClipboardCheck, CheckCircle2 } from 'lucide-react';
import { PRODUCT, MODES, COMPONENTS } from '../data/bomData';
import { useLanguage } from '../contexts/LanguageContext';

// Reuses the same department color language as the Journey section:
// orange = client / third-party side, magenta = PCP / company calculation side.
const COLOR_TERCEIRO = 'rgb(255, 107, 0)';
const COLOR_EMPRESA = 'rgb(255, 0, 255)';

const UI = {
  kicker: { pt: '05 — Estrutura & Cálculo (BOM)', en: '05 — Structure & Costing (BOM)' },
  title: { pt: 'Simulador de Estrutura do Produto', en: 'Product Structure Simulator' },
  intro: {
    pt: 'Um exemplo de BOM (Bill of Materials) para simular, por modalidade de pedido, o que o terceiro envia e o que a empresa calcula com margem de perda — do jeito que sairia no PCP.',
    en: 'An example BOM (Bill of Materials) to simulate, per order modality, what the third party sends and what the company calculates with a loss margin — the way PCP would run it.',
  },
  disclaimer: {
    pt: 'Exemplo ilustrativo — produto, insumos e quantidades fictícios, apenas para demonstrar o fluxo de cálculo. Nenhum dado real de cliente ou fornecedor.',
    en: 'Illustrative example — fictional product, inputs and quantities, used only to demonstrate the calculation flow. No real client or supplier data.',
  },
  batchLabel: { pt: 'Lote de produção', en: 'Production batch' },
  units: { pt: 'unidades', en: 'units' },
  modeLabel: { pt: 'Modalidade do pedido', en: 'Order modality' },
  colComponent: { pt: 'Componente', en: 'Component' },
  colOrigin: { pt: 'Origem', en: 'Source' },
  colPerUnit: { pt: 'Qtd / unidade', en: 'Qty / unit' },
  colLoss: { pt: 'Perda', en: 'Loss' },
  colNeeded: { pt: 'Necessário no lote', en: 'Needed for batch' },
  originThirdParty: { pt: 'Enviado pelo Terceiro', en: 'Sent by Third Party' },
  originCompany: { pt: 'Calculado pela Empresa', en: 'Calculated by Company' },
  summary: (thirdParty, company) => ({
    pt: `${thirdParty} item(ns) enviados pelo terceiro · ${company} item(ns) calculados pela empresa`,
    en: `${thirdParty} item(s) sent by the third party · ${company} item(s) calculated by the company`,
  }),
  docKicker: { pt: 'MODELO DE EXEMPLO — CORPO DE E-MAIL', en: 'EXAMPLE TEMPLATE — EMAIL BODY' },
  docTitle: { pt: 'Confirmação de Materiais com o Cliente', en: 'Materials Confirmation with the Client' },
  docFieldTo: { pt: 'Para', en: 'To' },
  docFieldFrom: { pt: 'De', en: 'From' },
  docFieldSubject: { pt: 'Assunto', en: 'Subject' },
  docToValue: { pt: 'contato@clienteexemplo.com.br', en: 'contact@exampleclient.com' },
  docFromValue: { pt: 'comercial@nossaempresa.com.br', en: 'sales@ourcompany.com' },
  docSubject: (product) => ({
    pt: `Confirmação de Materiais — ${product}`,
    en: `Materials Confirmation — ${product}`,
  }),
  docGreeting: { pt: 'Prezado(a) Cliente,', en: 'Dear Client,' },
  docIntro: (product, batch, modeLabel) => ({
    pt: `Em referência ao pedido do produto ${product}, informamos que o PCP concluiu o cálculo de necessidades para um lote de ${batch} unidades, na modalidade ${modeLabel}.`,
    en: `Regarding the order for ${product}, we inform you that PCP has completed the requirements calculation for a batch of ${batch} units, under the ${modeLabel} modality.`,
  }),
  docListIntro: {
    pt: 'Para darmos continuidade à produção, solicitamos o envio dos seguintes materiais, já com a margem de perda de fabricação aplicada:',
    en: 'To proceed with production, we kindly ask that the following materials be sent, already including the manufacturing loss margin:',
  },
  docNoItems: {
    pt: 'Nesta modalidade (Full Service), todos os insumos são adquiridos e calculados diretamente por nossa empresa — não há necessidade de envio de material por parte do cliente para este pedido.',
    en: 'Under this modality (Full Service), all inputs are sourced and calculated directly by our company — no material needs to be sent by the client for this order.',
  },
  docClosing: {
    pt: 'Solicitamos a confirmação destas quantidades por este mesmo e-mail em até 3 dias úteis. Esta aprovação formal é obrigatória para a emissão da Ordem de Produção — sem ela, o fluxo permanece congelado.',
    en: 'Please confirm these quantities by replying to this email within 3 business days. This formal approval is required before the Production Order can be issued — without it, the flow remains frozen.',
  },
  docSignoff: { pt: 'Atenciosamente,', en: 'Best regards,' },
  docSignatureName: { pt: 'Equipe Comercial', en: 'Sales Team' },
  docSignatureRole: { pt: 'Fluxo Comercial & PCP', en: 'Commercial & PCP Flow' },

  formKicker: { pt: 'MODELO DE EXEMPLO — FORMULÁRIO DE CONFIRMAÇÃO ONLINE', en: 'EXAMPLE TEMPLATE — ONLINE CONFIRMATION FORM' },
  formTitle: { pt: 'Confirmação Online do Pedido', en: 'Online Order Confirmation' },
  formIntro: {
    pt: 'Um exemplo de página de captura onde o cliente revisa e assina digitalmente os quantitativos calculados, como alternativa à aprovação por e-mail.',
    en: 'An example capture page where the client reviews and digitally signs the calculated quantities, as an alternative to email approval.',
  },
  formSummaryProduct: { pt: 'Produto', en: 'Product' },
  formSummaryBatch: { pt: 'Lote', en: 'Batch' },
  formSummaryMode: { pt: 'Modalidade', en: 'Modality' },
  formItemsTitle: { pt: 'Itens e quantidades do pedido', en: 'Order items and quantities' },
  formAgreeLabel: {
    pt: 'Confirmo que revisei os itens acima e concordo com as quantidades informadas, incluindo a margem de perda de fabricação aplicada.',
    en: 'I confirm that I reviewed the items above and agree with the quantities informed, including the applied manufacturing loss margin.',
  },
  formNameLabel: { pt: 'Nome completo', en: 'Full name' },
  formNamePlaceholder: { pt: 'Ex.: Maria Silva', en: 'e.g. Maria Silva' },
  formRoleLabel: { pt: 'Cargo / Empresa', en: 'Role / Company' },
  formRolePlaceholder: { pt: 'Ex.: Compradora — Cliente Exemplo Ltda.', en: 'e.g. Buyer — Example Client Ltd.' },
  formSubmit: { pt: 'Confirmar e Assinar Pedido', en: 'Confirm and Sign Order' },
  formRequiredHint: { pt: 'Preencha o nome e marque a confirmação para assinar.', en: 'Fill in your name and check the confirmation box to sign.' },
  formSuccessTitle: { pt: 'Pedido confirmado digitalmente', en: 'Order digitally confirmed' },
  formSuccessBody: (name, role, when) => ({
    pt: `Assinado por ${name}${role ? ` (${role})` : ''} em ${when}. Esta confirmação equivale à aprovação formal exigida para a emissão da Ordem de Produção (Fase 5).`,
    en: `Signed by ${name}${role ? ` (${role})` : ''} on ${when}. This confirmation is equivalent to the formal approval required for the Production Order to be issued (Phase 5).`,
  }),
  formProtocol: { pt: 'Protocolo', en: 'Protocol' },
  formNewConfirmation: { pt: 'Registrar nova confirmação', en: 'Register new confirmation' },
  formDisclaimer: {
    pt: 'Formulário de demonstração — nenhum dado é enviado ou armazenado; a "assinatura" existe apenas nesta página, como exemplo do fluxo de aprovação.',
    en: 'Demo form — no data is sent or stored; the "signature" only exists on this page, as an example of the approval flow.',
  },
};

const fmt = (n, lang) => n.toLocaleString(lang === 'pt' ? 'pt-BR' : 'en-US', { maximumFractionDigits: 2 });

const BomSimulator = () => {
  const { lang } = useLanguage();
  const [batch, setBatch] = useState(5000);
  const [modeId, setModeId] = useState('parcial');
  const mode = MODES.find((m) => m.id === modeId);

  const rows = useMemo(() => {
    const safeBatch = Number.isFinite(batch) && batch > 0 ? batch : 0;
    return COMPONENTS.map((c) => {
      const source = c.sourceByMode[modeId];
      const theoretical = safeBatch * c.qtyPerUnit;
      const needed = Math.ceil(theoretical * (1 + c.lossPct / 100));
      return { ...c, source, needed };
    });
  }, [batch, modeId]);

  const thirdPartyRows = rows.filter((r) => r.source === 'terceiro');
  const thirdPartyCount = thirdPartyRows.length;
  const companyCount = rows.length - thirdPartyCount;

  const [agreed, setAgreed] = useState(false);
  const [signerName, setSignerName] = useState('');
  const [signerRole, setSignerRole] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  // Changing the batch or modality invalidates any previous local "signature" —
  // it was given for a different set of quantities.
  useEffect(() => {
    setConfirmation(null);
    setAgreed(false);
  }, [batch, modeId]);

  const canSubmit = agreed && signerName.trim().length > 0;

  const handleSign = () => {
    if (!canSubmit) return;
    const now = new Date();
    setConfirmation({
      name: signerName.trim(),
      role: signerRole.trim(),
      when: now.toLocaleString(lang === 'pt' ? 'pt-BR' : 'en-US'),
      protocol: `BOM-${modeId.slice(0, 3).toUpperCase()}-${now.getTime().toString().slice(-6)}`,
    });
  };

  const handleReset = () => {
    setConfirmation(null);
    setAgreed(false);
    setSignerName('');
    setSignerRole('');
  };

  return (
    <div className="relative px-5 py-24 md:px-10" style={{ zIndex: 10, background: 'var(--page-bg)' }} data-testid="bom-section">
      <div className="mx-auto max-w-5xl">
        <p className="font-mono text-[11px] uppercase tracking-mega text-white/40 mb-3">{UI.kicker[lang]}</p>
        <h2 className="font-display text-4xl md:text-5xl font-900 text-white tracking-tight mb-4">{UI.title[lang]}</h2>
        <p className="font-body text-white/55 mb-6 max-w-2xl">{UI.intro[lang]}</p>

        <div
          className="flex items-start gap-3 rounded-xl border px-4 py-3 mb-10"
          style={{ borderColor: 'rgba(255, 240, 0, 0.25)', background: 'rgba(255, 240, 0, 0.06)' }}
        >
          <Info className="h-4 w-4 flex-shrink-0" style={{ color: 'rgb(255, 220, 0)', marginTop: '2px' }} />
          <p className="font-body text-sm" style={{ color: 'rgba(255, 220, 0, 0.9)' }}>{UI.disclaimer[lang]}</p>
        </div>

        {/* Controls */}
        <div
          className="rounded-2xl border p-7 mb-8"
          style={{ borderColor: 'rgba(var(--ink-rgb), 0.1)', background: 'rgba(var(--surface-rgb), 0.72)' }}
        >
          <p className="font-display text-xl font-700 text-white mb-6">{PRODUCT[lang]}</p>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="bom-batch-input" className="font-mono text-[10px] uppercase tracking-widest text-white/45 mb-2 block">
                {UI.batchLabel[lang]}
              </label>
              <div className="flex items-center gap-3">
                <input
                  id="bom-batch-input"
                  type="number"
                  min="0"
                  step="100"
                  value={batch}
                  onChange={(e) => setBatch(parseFloat(e.target.value))}
                  className="font-mono text-lg text-white"
                  style={{
                    background: 'rgba(var(--ink-rgb), 0.05)',
                    border: '1px solid rgba(var(--ink-rgb), 0.15)',
                    borderRadius: '0.75rem',
                    padding: '0.6rem 0.9rem',
                    width: '140px',
                  }}
                />
                <span className="font-mono text-xs uppercase tracking-widest text-white/40">{UI.units[lang]}</span>
              </div>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/45 mb-2">{UI.modeLabel[lang]}</p>
              <div className="flex flex-wrap gap-2">
                {MODES.map((m) => {
                  const active = m.id === modeId;
                  return (
                    <button
                      key={m.id}
                      id={`bom-mode-btn-${m.id}`}
                      onClick={() => setModeId(m.id)}
                      aria-pressed={active}
                      className="rounded-full border font-mono text-xs uppercase tracking-widest transition-all duration-300"
                      style={{
                        padding: '0.5rem 1rem',
                        borderColor: active ? 'rgb(0,240,255)' : 'rgba(var(--ink-rgb), 0.15)',
                        background: active ? 'rgba(0,240,255,0.12)' : 'rgba(var(--ink-rgb), 0.03)',
                        color: active ? 'rgb(0,240,255)' : 'rgba(var(--ink-rgb), 0.6)',
                      }}
                    >
                      {m.label[lang]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <p className="font-body text-sm text-white/50 mt-6" style={{ borderTop: '1px solid rgba(var(--ink-rgb), 0.08)', paddingTop: '1rem' }}>
            {mode.desc[lang]}
          </p>
        </div>

        {/* BOM Table — the two fade strips below hint that it scrolls
            horizontally on narrow screens, since minWidth forces overflow there. */}
        <div className="relative mb-4">
          <div
            className="rounded-2xl border"
            style={{ borderColor: 'rgba(var(--ink-rgb), 0.1)', background: 'rgba(var(--surface-rgb), 0.72)', overflowX: 'auto' }}
          >
            <div style={{ minWidth: '640px' }}>
            <div
              className="font-mono text-[10px] uppercase tracking-widest text-white/40"
              style={{
                display: 'grid',
                gridTemplateColumns: '2fr 1.4fr 1fr 0.7fr 1.2fr',
                gap: '0.75rem',
                padding: '1rem 1.5rem',
                borderBottom: '1px solid rgba(var(--ink-rgb), 0.08)',
              }}
            >
              <span>{UI.colComponent[lang]}</span>
              <span>{UI.colOrigin[lang]}</span>
              <span>{UI.colPerUnit[lang]}</span>
              <span>{UI.colLoss[lang]}</span>
              <span className="text-right">{UI.colNeeded[lang]}</span>
            </div>

            {rows.map((r, i) => {
              const isTerceiro = r.source === 'terceiro';
              const color = isTerceiro ? COLOR_TERCEIRO : COLOR_EMPRESA;
              const Icon = isTerceiro ? Truck : Factory;
              return (
                <motion.div
                  key={r.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="font-body text-sm text-white/85"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '2fr 1.4fr 1fr 0.7fr 1.2fr',
                    gap: '0.75rem',
                    alignItems: 'center',
                    padding: '0.9rem 1.5rem',
                    borderBottom: i < rows.length - 1 ? '1px solid rgba(var(--ink-rgb), 0.05)' : 'none',
                  }}
                >
                  <span>{r.name[lang]}</span>
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full font-mono text-[10px] uppercase tracking-widest"
                    style={{
                      width: 'fit-content',
                      padding: '0.3rem 0.65rem',
                      color,
                      background: `${color.replace('rgb', 'rgba').replace(')', ', 0.1)')}`,
                      border: `1px solid ${color.replace('rgb', 'rgba').replace(')', ', 0.3)')}`,
                    }}
                  >
                    <Icon className="h-3 w-3" />
                    {isTerceiro ? UI.originThirdParty[lang] : UI.originCompany[lang]}
                  </span>
                  <span className="text-white/60">{fmt(r.qtyPerUnit, lang)} {r.unit[lang]}</span>
                  <span className="text-white/60">{r.lossPct}%</span>
                  <span className="text-right font-mono text-white" style={{ fontWeight: 700 }}>
                    {fmt(r.needed, lang)} {r.unit[lang]}
                  </span>
                </motion.div>
              );
            })}
            </div>
          </div>
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-8 rounded-l-2xl md:hidden"
            style={{ background: 'linear-gradient(to right, rgba(var(--surface-rgb), 0.95), transparent)' }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-8 rounded-r-2xl md:hidden"
            style={{ background: 'linear-gradient(to left, rgba(var(--surface-rgb), 0.95), transparent)' }}
            aria-hidden="true"
          />
        </div>

        <p className="font-mono text-xs text-white/40 mb-10">
          {UI.summary(thirdPartyCount, companyCount)[lang]}
        </p>

        {/* Confirmation document mock — styled as a real email body */}
        <div
          className="rounded-2xl border p-8 md:p-10"
          style={{ borderColor: 'rgba(0,240,255,0.25)', background: 'rgba(var(--surface-rgb), 0.85)' }}
          data-testid="bom-confirmation-doc"
        >
          <div className="flex items-center gap-2 mb-5">
            <FileCheck2 className="h-4 w-4" style={{ color: 'rgb(0,240,255)' }} />
            <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: 'rgb(0,240,255)' }}>
              {UI.docKicker[lang]}
            </span>
          </div>

          <h3 className="font-display text-2xl font-700 text-white mb-6">{UI.docTitle[lang]}</h3>

          {/* Email header block */}
          <div
            className="rounded-xl border"
            style={{ borderColor: 'rgba(var(--ink-rgb), 0.1)', background: 'rgba(var(--ink-rgb), 0.03)', padding: '1rem 1.25rem' }}
          >
            {[
              [UI.docFieldTo[lang], UI.docToValue[lang]],
              [UI.docFieldFrom[lang], UI.docFromValue[lang]],
              [UI.docFieldSubject[lang], UI.docSubject(PRODUCT[lang])[lang]],
            ].map(([field, value]) => (
              <div key={field} className="flex items-baseline gap-2 font-mono text-xs" style={{ padding: '0.2rem 0' }}>
                <span className="text-white/40" style={{ minWidth: '70px' }}>{field}:</span>
                <span className="text-white/80">{value}</span>
              </div>
            ))}
          </div>

          {/* Email body */}
          <div className="font-body text-sm text-white/80" style={{ marginTop: '1.75rem', lineHeight: 1.7 }}>
            <p>{UI.docGreeting[lang]}</p>
            <p style={{ marginTop: '1rem' }}>{UI.docIntro(PRODUCT[lang], `${fmt(batch, lang)} ${UI.units[lang]}`, mode.label[lang])[lang]}</p>

            {thirdPartyRows.length > 0 ? (
              <>
                <p style={{ marginTop: '1rem' }}>{UI.docListIntro[lang]}</p>
                <div
                  className="rounded-xl border"
                  style={{ borderColor: 'rgba(var(--ink-rgb), 0.1)', background: 'rgba(var(--ink-rgb), 0.03)', padding: '0.5rem 1.25rem', marginTop: '1rem' }}
                >
                  {thirdPartyRows.map((r) => (
                    <div
                      key={r.id}
                      className="flex items-center justify-between font-body text-sm text-white/85"
                      style={{ padding: '0.6rem 0', borderBottom: '1px solid rgba(var(--ink-rgb), 0.06)' }}
                    >
                      <span>• {r.name[lang]}</span>
                      <span className="font-mono text-white" style={{ fontWeight: 700 }}>{fmt(r.needed, lang)} {r.unit[lang]}</span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <p
                className="rounded-xl border"
                style={{ borderColor: 'rgba(var(--ink-rgb), 0.1)', background: 'rgba(var(--ink-rgb), 0.03)', padding: '0.9rem 1.25rem', marginTop: '1rem' }}
              >
                {UI.docNoItems[lang]}
              </p>
            )}

            <p style={{ marginTop: '1.25rem' }}>{UI.docClosing[lang]}</p>

            <p style={{ marginTop: '1.5rem' }}>{UI.docSignoff[lang]}</p>
            <p className="font-700 text-white" style={{ marginTop: '0.15rem' }}>{UI.docSignatureName[lang]}</p>
            <p className="text-white/50 text-xs">{UI.docSignatureRole[lang]}</p>
          </div>
        </div>

        {/* Online confirmation form mock — client-side only demo, nothing is submitted anywhere */}
        <div
          className="rounded-2xl border p-8 md:p-10"
          style={{ borderColor: 'rgba(0,255,102,0.25)', background: 'rgba(var(--surface-rgb), 0.85)', marginTop: '2rem' }}
          data-testid="bom-confirmation-form"
        >
          <div className="flex items-center gap-2 mb-5">
            <ClipboardCheck className="h-4 w-4" style={{ color: 'rgb(0,255,102)' }} />
            <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: 'rgb(0,255,102)' }}>
              {UI.formKicker[lang]}
            </span>
          </div>

          <h3 className="font-display text-2xl font-700 text-white mb-2">{UI.formTitle[lang]}</h3>
          <p className="font-body text-sm text-white/55 mb-6 max-w-2xl">{UI.formIntro[lang]}</p>

          <div className="grid gap-4 sm:grid-cols-3 mb-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/40 mb-1">{UI.formSummaryProduct[lang]}</p>
              <p className="font-body text-sm text-white/85">{PRODUCT[lang]}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/40 mb-1">{UI.formSummaryBatch[lang]}</p>
              <p className="font-body text-sm text-white/85">{fmt(batch, lang)} {UI.units[lang]}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/40 mb-1">{UI.formSummaryMode[lang]}</p>
              <p className="font-body text-sm text-white/85">{mode.label[lang]}</p>
            </div>
          </div>

          <div style={{ borderTop: '1px solid rgba(var(--ink-rgb), 0.08)', paddingTop: '1.25rem' }}>
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/40 mb-3">{UI.formItemsTitle[lang]}</p>
            <div className="rounded-xl border" style={{ borderColor: 'rgba(var(--ink-rgb), 0.1)', background: 'rgba(var(--ink-rgb), 0.03)', padding: '0.25rem 1.25rem' }}>
              {rows.map((r) => (
                <div
                  key={r.id}
                  className="flex items-center justify-between font-body text-sm text-white/80"
                  style={{ padding: '0.55rem 0', borderBottom: '1px solid rgba(var(--ink-rgb), 0.06)' }}
                >
                  <span>{r.name[lang]}</span>
                  <span className="font-mono text-white/90">{fmt(r.needed, lang)} {r.unit[lang]}</span>
                </div>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {!confirmation ? (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{ marginTop: '1.75rem' }}
              >
                <label className="flex items-start gap-3" style={{ cursor: 'pointer' }} htmlFor="bom-agree-checkbox">
                  <input
                    id="bom-agree-checkbox"
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    style={{ marginTop: '3px', width: '16px', height: '16px', flexShrink: 0, accentColor: 'rgb(0,255,102)' }}
                  />
                  <span className="font-body text-sm text-white/75">{UI.formAgreeLabel[lang]}</span>
                </label>

                <div className="grid gap-4 sm:grid-cols-2" style={{ marginTop: '1.25rem' }}>
                  <div>
                    <label htmlFor="bom-signer-name" className="font-mono text-[10px] uppercase tracking-widest text-white/45 mb-2 block">
                      {UI.formNameLabel[lang]}
                    </label>
                    <input
                      id="bom-signer-name"
                      type="text"
                      value={signerName}
                      onChange={(e) => setSignerName(e.target.value)}
                      placeholder={UI.formNamePlaceholder[lang]}
                      className="font-body text-sm text-white"
                      style={{
                        width: '100%',
                        background: 'rgba(var(--ink-rgb), 0.05)',
                        border: '1px solid rgba(var(--ink-rgb), 0.15)',
                        borderRadius: '0.75rem',
                        padding: '0.65rem 0.9rem',
                      }}
                    />
                  </div>
                  <div>
                    <label htmlFor="bom-signer-role" className="font-mono text-[10px] uppercase tracking-widest text-white/45 mb-2 block">
                      {UI.formRoleLabel[lang]}
                    </label>
                    <input
                      id="bom-signer-role"
                      type="text"
                      value={signerRole}
                      onChange={(e) => setSignerRole(e.target.value)}
                      placeholder={UI.formRolePlaceholder[lang]}
                      className="font-body text-sm text-white"
                      style={{
                        width: '100%',
                        background: 'rgba(var(--ink-rgb), 0.05)',
                        border: '1px solid rgba(var(--ink-rgb), 0.15)',
                        borderRadius: '0.75rem',
                        padding: '0.65rem 0.9rem',
                      }}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4" style={{ marginTop: '1.5rem' }}>
                  <button
                    id="bom-sign-btn"
                    onClick={handleSign}
                    disabled={!canSubmit}
                    className="inline-flex items-center gap-2 rounded-full px-7 py-3 font-mono text-xs uppercase tracking-widest transition-transform"
                    style={{
                      background: canSubmit ? 'rgb(0,255,102)' : 'rgba(var(--ink-rgb), 0.1)',
                      color: canSubmit ? 'rgb(5,5,8)' : 'rgba(var(--ink-rgb), 0.35)',
                      cursor: canSubmit ? 'pointer' : 'not-allowed',
                    }}
                  >
                    <ClipboardCheck className="h-4 w-4" /> {UI.formSubmit[lang]}
                  </button>
                  {!canSubmit && (
                    <span className="font-mono text-[10px] uppercase tracking-widest text-white/35">{UI.formRequiredHint[lang]}</span>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-xl border"
                style={{ borderColor: 'rgba(0,255,102,0.3)', background: 'rgba(0,255,102,0.06)', padding: '1.5rem', marginTop: '1.75rem' }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle2 className="h-5 w-5" style={{ color: 'rgb(0,255,102)' }} />
                  <span className="font-display text-lg font-700 text-white">{UI.formSuccessTitle[lang]}</span>
                </div>
                <p className="font-body text-sm text-white/75 leading-relaxed">
                  {UI.formSuccessBody(confirmation.name, confirmation.role, confirmation.when)[lang]}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-white/40" style={{ marginTop: '0.75rem' }}>
                  {UI.formProtocol[lang]}: {confirmation.protocol}
                </p>
                <button
                  id="bom-reset-signature-btn"
                  onClick={handleReset}
                  className="font-mono text-[10px] uppercase tracking-widest text-white/50 transition-colors hover:text-white"
                  style={{ marginTop: '1.25rem', textDecoration: 'underline' }}
                >
                  {UI.formNewConfirmation[lang]}
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="font-body text-xs text-white/40" style={{ marginTop: '1.75rem', borderTop: '1px solid rgba(var(--ink-rgb), 0.08)', paddingTop: '1rem' }}>
            {UI.formDisclaimer[lang]}
          </p>
        </div>
      </div>
    </div>
  );
};

export default BomSimulator;
