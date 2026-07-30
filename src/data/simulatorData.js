const VENDAS = { color: 'rgb(0, 255, 102)', label: { pt: 'Vendas', en: 'Sales' } };
const PCP = { color: 'rgb(255, 0, 255)', label: { pt: 'PCP', en: 'PCP' } };
const CLIENTE = { color: 'rgb(255, 107, 0)', label: { pt: 'Cliente', en: 'Client' } };
const EXPEDICAO = { color: 'rgb(176, 38, 255)', label: { pt: 'Expedição', en: 'Shipping' } };

export const QUESTIONS = [
  {
    dept: CLIENTE,
    question: {
      pt: 'O cliente informa que vai fornecer as embalagens primárias e o Princípio Ativo. A fábrica entra apenas com mão de obra, excipientes e embalagem de embarque. Como classificar esse pedido no ERP?',
      en: 'The client informs they will supply the primary packaging and the Active Ingredient. The factory only contributes labor, excipients and shipping packaging. How should this order be classified in the ERP?',
    },
    options: [
      {
        text: { pt: 'Full Service', en: 'Full Service' }, correct: false,
        explanation: { pt: 'Full Service é quando a fábrica compra todos os insumos. Aqui o cliente já entrou com itens críticos.', en: 'Full Service is when the factory buys all materials. Here the client already contributed critical items.' },
      },
      {
        text: { pt: 'Parcial', en: 'Partial' }, correct: true,
        explanation: { pt: 'O cliente forneceu parte dos insumos — isso exige rastreabilidade extra desses itens até a produção.', en: 'The client supplied part of the materials — this requires extra traceability of those items through production.' },
      },
      {
        text: { pt: 'Industrialização', en: 'Industrialization' }, correct: false,
        explanation: { pt: 'Industrialização é quando o cliente fornece TODOS os insumos, incluindo os excipientes.', en: 'Industrialization is when the client supplies ALL materials, including excipients.' },
      },
    ],
  },
  {
    dept: PCP,
    question: {
      pt: 'PCP verificou a BOM do pedido e falta matéria-prima em estoque. Qual é o próximo passo correto?',
      en: "PCP checked the order's BOM and there's raw material missing from stock. What's the correct next step?",
    },
    options: [
      {
        text: { pt: 'Aciona compras via cartão no sistema PIPE', en: 'Trigger a purchase card in the PIPE system' }, correct: true,
        explanation: { pt: 'É assim que o processo formaliza e rastreia a necessidade de compra.', en: "This is how the process formalizes and tracks the purchase need." },
      },
      {
        text: { pt: 'Aguarda o próximo ciclo de reposição', en: 'Wait for the next restocking cycle' }, correct: false,
        explanation: { pt: 'Sem ação imediata, o prazo contratual do pedido fica em risco.', en: "Without immediate action, the order's contractual deadline is at risk." },
      },
      {
        text: { pt: 'Gera a Ordem de Produção mesmo assim', en: 'Generate the Production Order anyway' }, correct: false,
        explanation: { pt: 'Sem a matéria-prima em mãos, a OP não deveria ser gerada ainda.', en: "Without the raw material in hand, the PO shouldn't be generated yet." },
      },
    ],
  },
  {
    dept: PCP,
    question: {
      pt: 'PCP calculou os volumes reais de MP, embalagens e produto acabado. Qual o próximo passo antes de seguir para produção?',
      en: 'PCP calculated the real volumes of raw materials, packaging and finished product. What comes next before moving to production?',
    },
    options: [
      {
        text: { pt: 'Enviar os volumes para Vendas obter aprovação formal do cliente por e-mail', en: "Send the volumes to Sales to get the client's formal approval by email" }, correct: true,
        explanation: { pt: 'Sem essa aprovação registrada, o fluxo não deve avançar para produção.', en: 'Without that recorded approval, the flow should not move to production.' },
      },
      {
        text: { pt: 'Seguir direto para produção', en: 'Go straight to production' }, correct: false,
        explanation: { pt: 'Produzir sem aprovação formal gera risco de retrabalho e divergência de quantidade.', en: 'Producing without formal approval creates a risk of rework and quantity discrepancies.' },
      },
    ],
  },
  {
    dept: VENDAS,
    question: {
      pt: 'O cliente reprovou a quantidade calculada pelo PCP. O que fazer?',
      en: "The client rejected the quantity calculated by PCP. What should be done?",
    },
    options: [
      {
        text: { pt: 'Realinhar e resubmeter para nova aprovação', en: 'Realign and resubmit for a new approval' }, correct: true,
        explanation: { pt: 'O fluxo pausa até uma resposta formal do cliente — não há como avançar sem ela.', en: "The flow pauses until a formal response from the client — there's no way to proceed without it." },
      },
      {
        text: { pt: 'Seguir com a produção mesmo assim', en: 'Proceed with production anyway' }, correct: false,
        explanation: { pt: 'Produzir sem aprovação contraria o processo e gera risco de retrabalho.', en: 'Producing without approval goes against the process and creates rework risk.' },
      },
    ],
  },
  {
    dept: EXPEDICAO,
    question: {
      pt: 'O cliente enviou os insumos em duas remessas separadas, em datas diferentes. Como isso deve ser tratado?',
      en: 'The client shipped the materials in two separate deliveries, on different dates. How should this be handled?',
    },
    options: [
      {
        text: { pt: 'Como envio integral', en: 'As a full shipment' }, correct: false,
        explanation: { pt: 'Mais de uma remessa caracteriza envio parcial, não integral.', en: 'More than one delivery makes it a partial, not full, shipment.' },
      },
      {
        text: { pt: 'Como envio parcial, com vínculo de NF por remessa', en: 'As a partial shipment, with an invoice linked per delivery' }, correct: true,
        explanation: { pt: 'Cada remessa parcial exige vínculo de NF e rastreabilidade própria até completar o total.', en: 'Each partial delivery requires its own invoice linkage and traceability until the total is complete.' },
      },
    ],
  },
  {
    dept: PCP,
    question: {
      pt: 'Na conferência das NFs, falta parte dos insumos combinados com o cliente. O que fazer?',
      en: "During invoice review, part of the materials agreed with the client is missing. What should be done?",
    },
    options: [
      {
        text: { pt: 'Notificar o PCP e aguardar o lote completo antes de liberar', en: 'Notify PCP and wait for the full batch before releasing' }, correct: true,
        explanation: { pt: 'Sem os insumos completos, o prazo contratual não deve ser iniciado.', en: 'Without the complete materials, the contractual deadline should not start.' },
      },
      {
        text: { pt: 'Iniciar a produção e o prazo contratual normalmente', en: 'Start production and the contractual deadline as normal' }, correct: false,
        explanation: { pt: 'Insumos incompletos exigem produção parcial controlada ou espera pelo lote completo — não seguir como se nada tivesse acontecido.', en: "Incomplete materials require controlled partial production or waiting for the full batch — not proceeding as if nothing happened." },
      },
    ],
  },
];
