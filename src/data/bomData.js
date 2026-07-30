// Example / fictional data only — used to demonstrate the BOM (Bill of Materials)
// calculation flow described in Phases 3 and 4 of the process (analysis, purchasing
// and needs simulation). No real client, supplier or product data.

export const PRODUCT = {
  pt: 'Creme Hidratante Corporal 200ml — Linha Exemplo',
  en: 'Body Moisturizing Cream 200ml — Example Line',
};

export const MODES = [
  {
    id: 'parcial',
    label: { pt: 'Parcial', en: 'Partial' },
    desc: {
      pt: 'Responsabilidade dividida: o terceiro (cliente) envia a embalagem primária, a empresa compra e calcula os insumos da fórmula.',
      en: 'Shared responsibility: the third party (client) sends the primary packaging, the company purchases and calculates the formula inputs.',
    },
  },
  {
    id: 'full',
    label: { pt: 'Full Service', en: 'Full Service' },
    desc: {
      pt: 'A empresa adquire e calcula 100% dos insumos — nada é enviado pelo terceiro.',
      en: 'The company sources and calculates 100% of the inputs — nothing is sent by the third party.',
    },
  },
  {
    id: 'total',
    label: { pt: 'Total (Industrialização)', en: 'Total (Industrialization)' },
    desc: {
      pt: 'O terceiro envia praticamente 100% dos insumos; a empresa entra apenas com mão de obra e embalagem secundária.',
      en: 'The third party sends nearly 100% of the inputs; the company only provides labor and secondary packaging.',
    },
  },
];

// qtyPerUnit — amount of this component consumed per single finished unit
// lossPct — production/setup loss margin applied on top of the theoretical need
// sourceByMode — who is responsible for supplying that component under each mode
export const COMPONENTS = [
  {
    id: 'ativo',
    name: { pt: 'Princípio Ativo (Complexo Hidratante)', en: 'Active Ingredient (Moisturizing Complex)' },
    unit: { pt: 'g', en: 'g' },
    qtyPerUnit: 6,
    lossPct: 3,
    sourceByMode: { parcial: 'empresa', full: 'empresa', total: 'terceiro' },
  },
  {
    id: 'base',
    name: { pt: 'Base Emulsionante (Creme Base)', en: 'Emulsifying Base (Cream Base)' },
    unit: { pt: 'g', en: 'g' },
    qtyPerUnit: 190,
    lossPct: 2,
    sourceByMode: { parcial: 'empresa', full: 'empresa', total: 'terceiro' },
  },
  {
    id: 'frasco',
    name: { pt: 'Frasco Airless 200ml', en: 'Airless Bottle 200ml' },
    unit: { pt: 'un', en: 'pc' },
    qtyPerUnit: 1,
    lossPct: 1,
    sourceByMode: { parcial: 'terceiro', full: 'empresa', total: 'terceiro' },
  },
  {
    id: 'tampa',
    name: { pt: 'Válvula Dosadora / Tampa', en: 'Dosing Valve / Cap' },
    unit: { pt: 'un', en: 'pc' },
    qtyPerUnit: 1,
    lossPct: 1,
    sourceByMode: { parcial: 'terceiro', full: 'empresa', total: 'terceiro' },
  },
  {
    id: 'rotulo',
    name: { pt: 'Rótulo Personalizado', en: 'Custom Label' },
    unit: { pt: 'un', en: 'pc' },
    qtyPerUnit: 1,
    lossPct: 2,
    sourceByMode: { parcial: 'terceiro', full: 'empresa', total: 'terceiro' },
  },
  {
    id: 'caixa',
    name: { pt: 'Caixa Master (24 un)', en: 'Master Box (24 units)' },
    unit: { pt: 'un', en: 'pc' },
    qtyPerUnit: 1 / 24,
    lossPct: 0.5,
    sourceByMode: { parcial: 'empresa', full: 'empresa', total: 'empresa' },
  },
];
