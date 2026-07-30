// Maps each node id to its possible next step(s). A single string means a straight
// path; an array of { id, label } means a decision/branch point with alternatives.
// Labels are { pt, en } pairs, picked by the caller for the active language.
export const NEXT_MAP = {
  start: 'fni',
  fni: 'vendas',
  vendas: 'formula',
  formula: 'pedido',
  pedido: 'tipo_ped',

  tipo_ped: [
    { id: 'b_fs', label: { pt: 'Full Service', en: 'Full Service' } },
    { id: 'b_par', label: { pt: 'Parcial', en: 'Partial' } },
    { id: 'b_ind', label: { pt: 'Industrialização', en: 'Industrialization' } },
  ],
  b_fs: 'fs_d',
  b_par: 'fs_d',
  b_ind: 'fs_d',
  fs_d: 'fs_a',

  fs_a: 'fs_c',
  fs_c: [
    { id: 'fs_m', label: { pt: 'Sim, há necessidade', en: 'Yes, needed' } },
    { id: 'fs_p', label: { pt: 'Não há necessidade', en: 'Not needed' } },
  ],
  fs_m: 'fs_sf',
  fs_sf: [
    { id: 'fs_g', label: { pt: 'Sim, já são usadas', en: 'Yes, already used' } },
    { id: 'fs_q', label: { pt: 'Não são usadas', en: 'Not used' } },
  ],
  fs_g: 'fs_v',
  fs_v: 'fs_q',
  fs_q: 'fs_p',
  fs_p: 'fs_r1',

  fs_r1: [
    { id: 'fs_o', label: { pt: 'Sim, corretamente', en: 'Yes, correctly' } },
    { id: 'fs_rv2', label: { pt: 'Não, com divergência', en: 'No, with a discrepancy' } },
  ],
  fs_rv2: 'fs_o',
  fs_o: 'pcp_calc',

  pcp_calc: 'simulador',
  simulador: 'info_vend',
  info_vend: 'aprov',
  aprov: 'dec_aprov',
  dec_aprov: [
    { id: 'dec_envio', label: { pt: 'Sim, aprovou', en: 'Yes, approved' } },
    { id: 'loop_com', label: { pt: 'Não, reprovou', en: 'No, rejected' } },
  ],
  loop_com: 'aprov',

  dec_envio: [
    { id: 'env_int', label: { pt: 'Envio integral', en: 'Full shipment' } },
    { id: 'env_par', label: { pt: 'Envio parcial', en: 'Partial shipment' } },
  ],
  env_int: 'vinc_nf',
  env_par: 'vinc_nf',
  vinc_nf: 'rastreab',
  rastreab: 'vinc_ped',
  vinc_ped: 'conf_nf',

  conf_nf: 'dec_div',
  dec_div: [
    { id: 'notif_pcp', label: { pt: 'Sim, há divergência', en: 'Yes, there is one' } },
    { id: 'aguarda_lote', label: { pt: 'Não, está tudo certo', en: 'No, all good' } },
  ],
  notif_pcp: 'dec_res',
  dec_res: [
    { id: 'prod_parcial', label: { pt: 'Seguir com produção parcial', en: 'Proceed with partial production' } },
    { id: 'encerrar', label: { pt: 'Encerrar o pedido', en: 'Close the order' } },
  ],
  prod_parcial: 'aguarda_lote',
  aguarda_lote: [
    { id: 'liberar', label: { pt: 'Sim, recebidos', en: 'Yes, received' } },
    { id: 'prod_parcial', label: { pt: 'Não, faltam insumos', en: 'No, missing materials' } },
  ],
  liberar: 'prazo',
  prazo: 'fim',
  encerrar: 'fim',
};

const normalize = (value) => {
  if (!value) return [];
  return typeof value === 'string' ? [{ id: value, label: null }] : value;
};

export const getNextSteps = (nodeId) => normalize(NEXT_MAP[nodeId]);

export const getPrevSteps = (nodeId) => {
  const prevs = [];
  Object.entries(NEXT_MAP).forEach(([fromId, value]) => {
    normalize(value).forEach(({ id }) => {
      if (id === nodeId) prevs.push(fromId);
    });
  });
  return prevs;
};
