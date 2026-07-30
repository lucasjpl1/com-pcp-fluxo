const VENDAS = { color: 'rgb(0, 255, 102)', label: { pt: 'Vendas', en: 'Sales' } };
const PED = { color: 'rgb(0, 240, 255)', label: { pt: 'P&D', en: 'R&D' } };
const PCP = { color: 'rgb(255, 0, 255)', label: { pt: 'PCP', en: 'PCP' } };
const CLIENTE = { color: 'rgb(255, 107, 0)', label: { pt: 'Cliente', en: 'Client' } };
const EXPEDICAO = { color: 'rgb(176, 38, 255)', label: { pt: 'Expedição', en: 'Shipping' } };

export const SLIDES = [
  {
    dept: VENDAS,
    layout: 'hero',
    title: { pt: 'Comunicação\nComercial & PCP', en: 'Communication\nCommercial & PCP' },
    subtitle: {
      pt: 'Fluxograma completo do processo — da negociação à liberação para produção.',
      en: 'Complete process flowchart — from negotiation to production release.',
    },
    stats: [
      { value: '55', label: { pt: 'Etapas', en: 'Steps' } },
      { value: '53', label: { pt: 'Conexões', en: 'Connections' } },
      { value: '7', label: { pt: 'Fases', en: 'Phases' } },
      { value: '5', label: { pt: 'Setores', en: 'Sectors' } },
    ],
    credit: { pt: 'Elaborado por Lucas Jesus & Natália Rocha · 2026', en: 'Created by Lucas Jesus & Natália Rocha · 2026' },
  },
  {
    dept: PED,
    layout: 'default',
    title: { pt: 'Visão Geral', en: 'Overview' },
    bullets: [
      { icon: 'layers', pt: '7 fases operacionais integradas', en: '7 integrated operational phases' },
      { icon: 'users', pt: '5 departamentos: Vendas, P&D, PCP, Cliente, Expedição', en: '5 departments: Sales, R&D, PCP, Client, Shipping' },
      { icon: 'package', pt: '3 modalidades: Full Service, Parcial e Industrialização', en: '3 modalities: Full Service, Partial and Industrialization' },
      { icon: 'shield', pt: 'Rastreabilidade total dos insumos e prazo contratual preciso', en: 'Full material traceability and precise contractual deadlines' },
    ],
  },
  {
    dept: PCP,
    layout: 'cards',
    title: { pt: 'Legenda de Setores', en: 'Sector Legend' },
    cards: [
      { color: VENDAS.color, title: { pt: 'Vendas', en: 'Sales' }, desc: { pt: 'Inicia o ciclo comercial e acompanha o cliente', en: 'Starts the commercial cycle and follows the client' } },
      { color: PED.color, title: { pt: 'P&D', en: 'R&D' }, desc: { pt: 'Cria e valida a fórmula', en: 'Creates and validates the formula' } },
      { color: PCP.color, title: { pt: 'PCP', en: 'PCP' }, desc: { pt: 'Planeja, calcula e controla a produção', en: 'Plans, calculates and controls production' } },
      { color: CLIENTE.color, title: { pt: 'Cliente', en: 'Client' }, desc: { pt: 'Aprovações, envio de insumos e decisões', en: 'Approvals, material shipments and decisions' } },
      { color: EXPEDICAO.color, title: { pt: 'Expedição', en: 'Shipping' }, desc: { pt: 'Vínculo de NFs e controle de remessa', en: 'Invoice linkage and shipment control' } },
    ],
  },
  {
    dept: VENDAS,
    layout: 'timeline',
    title: { pt: 'Fase 1 — Iniciação Comercial', en: 'Phase 1 — Commercial Initiation' },
    steps: [
      { pt: 'FNI: formaliza a demanda', en: 'NIF: formalizes the demand' },
      { pt: 'Vendas recebe o briefing e aciona P&D', en: 'Sales receives the briefing and triggers R&D' },
      { pt: 'P&D cria ou adapta a fórmula', en: 'R&D creates or adapts the formula' },
      { pt: 'Pedido formalizado com quantidade em unidades', en: 'Order formalized with quantity in units' },
    ],
  },
  {
    dept: CLIENTE,
    layout: 'cards',
    title: { pt: 'Modalidades — Comparativo', en: 'Modalities — Comparison' },
    cards: [
      { color: CLIENTE.color, icon: 'shield', title: { pt: 'Full Service', en: 'Full Service' }, desc: { pt: 'Maior controle, prazo padrão', en: 'More control, standard deadline' } },
      { color: CLIENTE.color, icon: 'split', title: { pt: 'Parcial', en: 'Partial' }, desc: { pt: 'Responsabilidade dividida, requer rastreabilidade', en: 'Shared responsibility, requires traceability' } },
      { color: CLIENTE.color, icon: 'factory', title: { pt: 'Industrialização', en: 'Industrialization' }, desc: { pt: 'Prazo condicionado ao recebimento integral', en: 'Deadline conditioned on full receipt' } },
    ],
  },
  {
    dept: PCP,
    layout: 'timeline',
    title: { pt: 'Fase 3 — Análise PCP', en: 'Phase 3 — PCP Analysis' },
    steps: [
      { pt: 'PCP analisa a BOM e a necessidade de insumos', en: 'PCP analyzes the BOM and material needs' },
      { pt: 'Verifica disponibilidade em estoque', en: 'Checks stock availability' },
      { pt: 'Aciona compras via cartão no sistema PIPE', en: 'Triggers a purchase card in the PIPE system' },
      { pt: 'Usa o Simulador PCP para cálculo preciso', en: 'Uses the PCP Simulator for precise calculation' },
    ],
  },
  {
    dept: PCP,
    layout: 'default',
    title: { pt: 'Simulador PCP', en: 'PCP Simulator' },
    bullets: [
      { icon: 'link', pt: 'Acesso direto pela aba Simulador', en: 'Direct access via the Simulator tab' },
      { icon: 'calculator', pt: 'Calcula MP, embalagens e produto acabado', en: 'Calculates raw materials, packaging and finished product' },
      { icon: 'link', pt: 'Integrado ao fluxo de aprovação de quantidades', en: 'Integrated into the quantity-approval flow' },
      { icon: 'shield', pt: 'Evita retrabalho por divergência de quantidade', en: 'Avoids rework from quantity discrepancies' },
    ],
  },
  {
    dept: VENDAS,
    layout: 'timeline',
    title: { pt: 'Fase 4 — Aprovação do Cliente', en: 'Phase 4 — Client Approval' },
    steps: [
      { pt: 'PCP envia volumes (MP, Embalagens, PA) ao Vendas', en: 'PCP sends volumes (raw materials, packaging, finished goods) to Sales' },
      { pt: 'Comercial obtém aprovação formal por e-mail', en: 'Sales obtains formal approval by email' },
      { pt: 'Se não aprovar: realinha e resubmete', en: 'If not approved: realign and resubmit' },
      { pt: 'Só com aprovação registrada o fluxo avança', en: 'The flow only proceeds with recorded approval' },
    ],
  },
  {
    dept: EXPEDICAO,
    layout: 'timeline',
    title: { pt: 'Fase 5 — Recebimento & OP', en: 'Phase 5 — Receiving & PO' },
    steps: [
      { pt: 'Confere se as MPs chegaram corretamente', en: 'Checks whether the raw materials arrived correctly' },
      { pt: 'Divergência: reavalia junto a compras', en: 'Discrepancy: reassesses with purchasing' },
      { pt: 'PCP gera a Ordem de Produção (OP)', en: 'PCP generates the Production Order (PO)' },
      { pt: 'Produção só inicia com a OP validada', en: 'Production only starts with a validated PO' },
    ],
  },
  {
    dept: CLIENTE,
    layout: 'timeline',
    title: { pt: 'Fase 6 — Envio & Rastreabilidade', en: 'Phase 6 — Shipment & Traceability' },
    steps: [
      { pt: 'Define envio integral ou parcial', en: 'Defines full or partial shipment' },
      { pt: 'Vinculação das NFs à OP', en: 'Links invoices to the PO' },
      { pt: 'Rastreabilidade de lotes registrada', en: 'Batch traceability recorded' },
      { pt: 'Pedido vinculado às notas fiscais', en: 'Order linked to the invoices' },
    ],
  },
  {
    dept: PCP,
    layout: 'timeline',
    title: { pt: 'Fase 7 — Conferência & Liberação', en: 'Phase 7 — Review & Release' },
    steps: [
      { pt: 'Confere as NFs recebidas', en: 'Checks the received invoices' },
      { pt: 'Divergência: notifica o PCP', en: 'Discrepancy: notifies PCP' },
      { pt: 'Produção parcial ou aguarda o lote completo', en: 'Partial production or waits for the full batch' },
      { pt: 'Libera os insumos e inicia o prazo contratual', en: 'Releases materials and starts the contractual deadline' },
    ],
  },
  {
    dept: PED,
    layout: 'stats',
    title: { pt: 'Indicadores do Processo', en: 'Process Indicators' },
    stats: [
      { value: '55', label: { pt: 'Etapas mapeadas', en: 'Mapped steps' } },
      { value: '53', label: { pt: 'Conexões', en: 'Connections' } },
      { value: '7', label: { pt: 'Fases', en: 'Phases' } },
      { value: '5', label: { pt: 'Departamentos', en: 'Departments' } },
    ],
    footnote: {
      pt: 'Rastreabilidade ponta a ponta, do FNI ao prazo contratual.',
      en: 'End-to-end traceability, from the NIF to the contractual deadline.',
    },
  },
  {
    dept: EXPEDICAO,
    layout: 'risks',
    title: { pt: 'Riscos & Mitigações', en: 'Risks & Mitigations' },
    pairs: [
      { risk: { pt: 'Divergência de estoque', en: 'Stock discrepancy' }, fix: { pt: 'Cartão PIPE aciona compras', en: 'PIPE card triggers purchasing' } },
      { risk: { pt: 'Reprovação do cliente', en: 'Client rejection' }, fix: { pt: 'Realinhamento e resubmissão', en: 'Realignment and resubmission' } },
      { risk: { pt: 'Divergência nas NFs', en: 'Invoice discrepancy' }, fix: { pt: 'Notificação imediata ao PCP', en: 'Immediate notification to PCP' } },
      { risk: { pt: 'Insumos incompletos', en: 'Incomplete materials' }, fix: { pt: 'Produção parcial controlada', en: 'Controlled partial production' } },
    ],
  },
  {
    dept: PCP,
    layout: 'credits',
    title: { pt: 'Elaborado por', en: 'Created by' },
    people: [
      { name: 'Lucas Jesus', role: { pt: 'Analista de Implementação de Sistemas', en: 'Systems Implementation Analyst' } },
      { name: 'Natália Rocha', role: { pt: 'Analista de PCP', en: 'PCP Analyst' } },
    ],
    docLine: {
      pt: 'Documento para uso interno — Comunicação Comercial & PCP — 2026',
      en: 'For internal use — Commercial Communication & PCP — 2026',
    },
  },
  {
    dept: CLIENTE,
    layout: 'thanks',
    title: { pt: 'Obrigado', en: 'Thank You' },
    subtitle: {
      pt: 'Fluxograma completo — da negociação à liberação para produção.',
      en: 'Complete flowchart — from negotiation to production release.',
    },
    footnote: { pt: 'Dúvidas: procure o time de Comercial & PCP', en: 'Questions: reach out to the Commercial & PCP team' },
  },
];
