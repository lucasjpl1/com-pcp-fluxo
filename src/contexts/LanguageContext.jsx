import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

// Full translation dictionary
const translations = {
  pt: {
    // Hero
    'hero.kicker': 'Documento Operacional Interno · 2026',
    'hero.title1': 'Comunicação',
    'hero.title2': 'Comercial & PCP',
    'hero.subtitle': 'Fluxograma completo — da negociação à liberação para produção.',
    'hero.steps': 'Etapas',
    'hero.connections': 'Conexões',
    'hero.phases': 'Fases',
    'hero.sectors': 'Setores',
    'hero.scroll': 'Role para explorar',
    'hero.by': 'Elaborado por',

    // Nav modes
    'mode.journey': 'Jornada',
    'mode.slides': 'Slides',
    'mode.simulator': 'Simulador',
    'mode.bom': 'Estrutura BOM',

    // Legend section
    'legend.kicker': '02 — Setores do Processo',
    'legend.title': 'Setores do Processo',
    'legend.subtitle': 'Cada etapa pertence a um setor responsável. Passe o mouse nos cartões.',

    // Journey section
    'journey.kicker': '03 — A Jornada do Pedido',
    'journey.title': 'A Jornada do Pedido',
    'journey.subtitle': '7 fases operacionais integradas. Clique em qualquer etapa para ver o contexto.',

    // Phase labels
    'phase.label': 'Fase',
    'phase1.title': 'Iniciação Comercial',
    'phase1.sub': 'Da negociação à fórmula',
    'phase2.title': 'Tipo de Pedido',
    'phase2.sub': 'Quem fornece os insumos?',
    'phase3.title': 'Análise & Compras PCP',
    'phase3.sub': 'BOM, estoque e cartão PIPE',
    'phase4.title': 'Recebimento & OP',
    'phase4.sub': 'Conferência de MPs e geração de OP',
    'phase5.title': 'Cálculo & Aprovação',
    'phase5.sub': 'Simulador PCP e aval do cliente',
    'phase6.title': 'Envio & Rastreabilidade',
    'phase6.sub': 'NFs, lotes e vínculo à OP',
    'phase7.title': 'Conferência & Liberação',
    'phase7.sub': 'Divergências, OP e prazo contratual',
    
    // Team
    'team.kicker': '04 — Equipe do Projeto',
    'team.title': 'Elaborado por',
    'team.subtitle': 'Os responsáveis pela criação e manutenção deste fluxo operacional.',

    // Presentation mode
    'pres.header': 'Modo Apresentação — Fluxo Estratégico',
    'pres.prev': 'Anterior',
    'pres.next': 'Próximo',
    'pres.slide1.title': 'Visão Geral do Processo',
    'pres.slide1.subtitle': 'Rastreabilidade e Prazos',
    'pres.slide1.content': 'O fluxo é composto por 7 fases operacionais integradas entre 5 departamentos principais: Comercial, PCP, Compras, Qualidade e Expedição. O objetivo central é garantir a rastreabilidade absoluta dos insumos e o cumprimento rigoroso dos prazos contratuais de entrega, variando conforme a modalidade do pedido.',
    'pres.slide1.d1': '7 Fases Operacionais',
    'pres.slide1.d2': '5 Departamentos Integrados',
    'pres.slide1.d3': '3 Modalidades de Pedido',
    'pres.slide2.title': 'Fase 1: Iniciação Comercial',
    'pres.slide2.subtitle': 'Entrada e Validação',
    'pres.slide2.content': 'A jornada começa quando Vendas recebe a FNI (Ficha de Nova Inclusão) do cliente. O departamento de P&D assume a responsabilidade de validar a fórmula e os testes de estabilidade. Somente com o Parecer Técnico Favorável, o pedido é formalizado e aprovado no sistema ERP.',
    'pres.slide2.d1': 'Recebimento da FNI',
    'pres.slide2.d2': 'Validação P&D',
    'pres.slide2.d3': 'Aprovação ERP',
    'pres.slide3.title': 'Fase 2: Classificação do Pedido',
    'pres.slide3.subtitle': 'Modalidades de Fornecimento',
    'pres.slide3.content': 'Os pedidos são classificados em três modalidades que definem o fluxo financeiro e logístico: Full Service (a empresa adquire 100% dos insumos), Parcial (responsabilidade dividida entre fábrica e cliente) ou Industrialização (o cliente envia 100% dos insumos e pagará apenas pelo envase/mão de obra).',
    'pres.slide3.d1': 'Full Service',
    'pres.slide3.d2': 'Parcial',
    'pres.slide3.d3': 'Industrialização',
    'pres.slide4.title': 'Fase 3: Análise PCP & Compras',
    'pres.slide4.subtitle': 'Planejamento e Execução',
    'pres.slide4.content': 'O PCP analisa a BOM (Bill of Materials) para calcular o Lead Time exato de produção. São gerados os cartões kanban no PIPE e as ordens de compra são disparadas. Para pedidos parciais, o cliente é notificado das datas limite de entrega dos seus insumos na fábrica.',
    'pres.slide4.d1': 'Análise da BOM',
    'pres.slide4.d2': 'Geração de Cartões',
    'pres.slide4.d3': 'Ordens de Compra',
    'pres.slide5.title': 'Fase 4: Cálculo e Validação',
    'pres.slide5.subtitle': 'Simulador de Necessidades',
    'pres.slide5.content': 'Fase crítica: O PCP utiliza o simulador de perdas para calcular as necessidades reais de componentes adicionais (margem de segurança). O Comercial deve obter a aprovação formal (por e-mail com força jurídica) destas quantidades com o cliente. Sem a aprovação oficial, o fluxo congela.',
    'pres.slide5.d1': 'Simulador de Perdas',
    'pres.slide5.d2': 'Aprovação Formal',
    'pres.slide5.d3': 'Congelamento de Fluxo',
    'pres.slide6.title': 'Fase 5: Recebimento & Qualidade',
    'pres.slide6.subtitle': 'Controle de Entrada',
    'pres.slide6.content': 'Insumos começam a chegar (fornecedores ou cliente). A qualidade realiza testes de amostragem. ATENÇÃO: NFs fracionadas enviadas pelo cliente pausam a contagem do SLA. A rastreabilidade por lote é registrada no ERP, garantindo o recall caso necessário no futuro.',
    'pres.slide6.d1': 'Testes de Amostragem',
    'pres.slide6.d2': 'NFs Fracionadas',
    'pres.slide6.d3': 'Rastreabilidade por Lote',
    'pres.slide7.title': 'Fase 6: Liberação para OP',
    'pres.slide7.subtitle': 'Start Contratual',
    'pres.slide7.content': 'Após o recebimento INTEGRAL e aprovação do Controle de Qualidade de 100% dos insumos daquele pedido, o PCP emite a OP (Ordem de Produção). É apenas neste segundo exato que o prazo contratual de entrega (ex: 30 dias úteis) se inicia perante o cliente.',
    'pres.slide7.d1': 'Recebimento Integral',
    'pres.slide7.d2': 'Emissão de OP',
    'pres.slide7.d3': 'Início do Prazo Contratual',

    // Simulator
    'sim.points': 'Pontos',
    'sim.correct': 'Análise Correta!',
    'sim.wrong': 'Falha Crítica!',
    'sim.next': 'Próxima Situação Operacional',
    'sim.finish': 'Emitir Relatório de Desempenho',
    'sim.done.title': 'Simulação Concluída',
    'sim.done.body': 'Aprovação técnica: {score} de {total} situações validadas.\nScore Geral: {points} pontos.',
    'sim.restart': 'Reiniciar Treinamento',

    // Sim questions
    'sim.q1.context': 'SITUAÇÃO 01 - ANÁLISE COMERCIAL',
    'sim.q1.question': "O cliente 'AlphaTech' enviou um pedido de 50.000 unidades do Produto X. No contrato, consta que a AlphaTech irá fornecer todas as embalagens primárias (frascos e tampas) e as matérias-primas críticas (Princípio Ativo). A nossa fábrica entrará apenas com a mão de obra, os excipientes secundários e a embalagem de embarque (caixas de papelão). Baseado nisso, como o PCP deve classificar este pedido no sistema ERP?",
    'sim.q1.o1.text': 'Pedido Full Service',
    'sim.q1.o1.reason': 'Incorreto. Em um pedido Full Service, a nossa fábrica seria responsável por cotar, comprar e estocar 100% dos insumos.',
    'sim.q1.o2.text': 'Pedido Parcial',
    'sim.q1.o2.reason': 'Exatamente! Como a responsabilidade de compras foi dividida (cliente envia parte, nós compramos o restante), trata-se de um Pedido Parcial. A gestão logística será dupla.',
    'sim.q1.o3.text': 'Industrialização Pura',
    'sim.q1.o3.reason': 'Incorreto. Na Industrialização, o cliente deve enviar 100% dos materiais. Nós compraríamos apenas a fita adesiva, se muito.',
    'sim.q2.context': 'SITUAÇÃO 02 - APROVAÇÃO DE NECESSIDADES',
    'sim.q2.question': 'O PCP analisou a BOM do Produto Y (Lote de 10.000 frascos). Ao rodar o Simulador de Necessidades, foi calculada uma perda projetada de setup de máquina de 5%, gerando uma necessidade total de 10.500 frascos. O Comercial enviou esse número ao cliente por WhatsApp e o cliente respondeu: "Beleza, manda bala!". Qual o próximo passo do PCP?',
    'sim.q2.o1.text': 'Liberar a Ordem de Produção imediatamente.',
    'sim.q2.o1.reason': 'Criticamente Errado! Não temos garantias legais de que o cliente aceitará o faturamento dessa margem de perda no final.',
    'sim.q2.o2.text': 'Aguardar o Comercial formalizar a aprovação via E-mail.',
    'sim.q2.o2.reason': 'Perfeito! A ISO 9001 e nossas normas de PCP exigem formalização documental. O WhatsApp não tem rastreabilidade suficiente para auditorias financeiras de quebra de estoque.',
    'sim.q2.o3.text': 'Ignorar os 5% e produzir apenas os 10.000 exatos.',
    'sim.q2.o3.reason': 'Incorreto. Se ignorarmos o setup, a ordem de produção sairá com 9.500 frascos reais, gerando quebra contratual (shortage) com o cliente.',
    'sim.q3.context': 'SITUAÇÃO 03 - LOGÍSTICA DE INSUMOS',
    'sim.q3.question': 'Para o Pedido Z (Prazo contratual de entrega: 20 dias úteis). O cliente ficou responsável por enviar 100.000 rótulos. Hoje (Dia 1), chegou um caminhão e, na conferência da doca, recebemos 50.000 rótulos. O cliente jura que os outros 50.000 chegam semana que vem. Podemos iniciar a contagem do SLA de entrega dos 20 dias úteis hoje?',
    'sim.q3.o1.text': 'Sim, e a fábrica deve começar a envasar as primeiras 50.000 unidades.',
    'sim.q3.o1.reason': 'Proibido! Não podemos dar start em OPs incompletas sem autorização de Produção Parcial. Risco altíssimo de setup duplo.',
    'sim.q3.o2.text': 'Não. O prazo só inicia quando os 100.000 rótulos derem entrada fiscal e passarem pelo CQ.',
    'sim.q3.o2.reason': 'Isso aí! Notas Fiscais fracionadas travam o cronograma (Hold Logístico). O prazo contratual só dispara após o Recebimento Integral e Laudo de Qualidade verde.',
  },

  en: {
    // Hero
    'hero.kicker': 'Internal Operational Document · 2026',
    'hero.title1': 'Communication',
    'hero.title2': 'Commercial & PCP',
    'hero.subtitle': 'Complete flowchart — from negotiation to production release.',
    'hero.steps': 'Steps',
    'hero.connections': 'Connections',
    'hero.phases': 'Phases',
    'hero.sectors': 'Sectors',
    'hero.scroll': 'Scroll to explore',
    'hero.by': 'Created by',

    // Nav modes
    'mode.journey': 'Journey',
    'mode.slides': 'Slides',
    'mode.simulator': 'Simulator',
    'mode.bom': 'BOM Structure',

    // Legend section
    'legend.kicker': '02 — Process Sectors',
    'legend.title': 'Process Sectors',
    'legend.subtitle': 'Each step belongs to a responsible sector. Hover over the cards.',

    // Journey section
    'journey.kicker': '03 — The Order Journey',
    'journey.title': 'The Order Journey',
    'journey.subtitle': '7 integrated operational phases. Click any step to see context.',

    // Phase labels
    'phase.label': 'Phase',
    'phase1.title': 'Commercial Initiation',
    'phase1.sub': 'From negotiation to formula',
    'phase2.title': 'Order Type',
    'phase2.sub': 'Who supplies the materials?',
    'phase3.title': 'PCP Analysis & Purchasing',
    'phase3.sub': 'BOM, inventory and PIPE card',
    'phase4.title': 'Receiving & Production Order',
    'phase4.sub': 'Raw material check and PO generation',
    'phase5.title': 'Calculation & Approval',
    'phase5.sub': 'PCP simulator and client sign-off',
    'phase6.title': 'Dispatch & Traceability',
    'phase6.sub': 'Invoices, batches and PO linkage',
    'phase7.title': 'Review & Release',
    'phase7.sub': 'Discrepancies, PO and contractual deadline',

    // Team
    'team.kicker': '04 — Project Team',
    'team.title': 'Created by',
    'team.subtitle': 'Those responsible for creating and maintaining this operational flow.',

    // Presentation mode
    'pres.header': 'Presentation Mode — Strategic Flow',
    'pres.prev': 'Previous',
    'pres.next': 'Next',
    'pres.slide1.title': 'Process Overview',
    'pres.slide1.subtitle': 'Traceability and Deadlines',
    'pres.slide1.content': 'The flow consists of 7 operational phases integrated across 5 main departments: Sales, PCP, Purchasing, Quality, and Dispatch. The central goal is to ensure absolute traceability of inputs and strict compliance with contractual delivery deadlines, varying according to the order modality.',
    'pres.slide1.d1': '7 Operational Phases',
    'pres.slide1.d2': '5 Integrated Departments',
    'pres.slide1.d3': '3 Order Modalities',
    'pres.slide2.title': 'Phase 1: Commercial Initiation',
    'pres.slide2.subtitle': 'Entry and Validation',
    'pres.slide2.content': 'The journey begins when Sales receives the FNI (New Inclusion Form) from the client. The R&D department takes responsibility for validating the formula and stability tests. Only with a Favorable Technical Opinion is the order formalized and approved in the ERP system.',
    'pres.slide2.d1': 'FNI Receipt',
    'pres.slide2.d2': 'R&D Validation',
    'pres.slide2.d3': 'ERP Approval',
    'pres.slide3.title': 'Phase 2: Order Classification',
    'pres.slide3.subtitle': 'Supply Modalities',
    'pres.slide3.content': 'Orders are classified into three modalities that define the financial and logistic flow: Full Service (company acquires 100% of inputs), Partial (shared responsibility between factory and client), or Industrialization (client sends 100% of inputs and pays only for filling/labor).',
    'pres.slide3.d1': 'Full Service',
    'pres.slide3.d2': 'Partial',
    'pres.slide3.d3': 'Industrialization',
    'pres.slide4.title': 'Phase 3: PCP Analysis & Purchasing',
    'pres.slide4.subtitle': 'Planning and Execution',
    'pres.slide4.content': 'PCP analyzes the BOM (Bill of Materials) to calculate the exact production Lead Time. Kanban cards are generated in PIPE and purchase orders are triggered. For partial orders, the client is notified of the deadline for delivering their materials to the factory.',
    'pres.slide4.d1': 'BOM Analysis',
    'pres.slide4.d2': 'Card Generation',
    'pres.slide4.d3': 'Purchase Orders',
    'pres.slide5.title': 'Phase 4: Calculation and Validation',
    'pres.slide5.subtitle': 'Needs Simulator',
    'pres.slide5.content': 'Critical phase: PCP uses the loss simulator to calculate actual needs for additional components (safety margin). Sales must obtain formal approval (by legally binding email) from the client. Without official approval, the flow freezes.',
    'pres.slide5.d1': 'Loss Simulator',
    'pres.slide5.d2': 'Formal Approval',
    'pres.slide5.d3': 'Flow Freeze',
    'pres.slide6.title': 'Phase 5: Receiving & Quality',
    'pres.slide6.subtitle': 'Incoming Control',
    'pres.slide6.content': 'Inputs begin arriving (from suppliers or client). Quality performs sampling tests. ATTENTION: Fractioned invoices sent by the client pause SLA counting. Batch traceability is recorded in the ERP, ensuring recall capability if needed in the future.',
    'pres.slide6.d1': 'Sampling Tests',
    'pres.slide6.d2': 'Fractioned Invoices',
    'pres.slide6.d3': 'Batch Traceability',
    'pres.slide7.title': 'Phase 6: Production Order Release',
    'pres.slide7.subtitle': 'Contractual Start',
    'pres.slide7.content': 'After COMPLETE receipt and Quality Control approval of 100% of inputs for that order, PCP issues the Production Order (OP). It is only at this exact moment that the contractual delivery deadline (e.g., 30 business days) begins for the client.',
    'pres.slide7.d1': 'Complete Receipt',
    'pres.slide7.d2': 'PO Issuance',
    'pres.slide7.d3': 'Contractual Start',

    // Simulator
    'sim.points': 'Points',
    'sim.correct': 'Correct Analysis!',
    'sim.wrong': 'Critical Failure!',
    'sim.next': 'Next Operational Situation',
    'sim.finish': 'Generate Performance Report',
    'sim.done.title': 'Simulation Complete',
    'sim.done.body': 'Technical approval: {score} of {total} situations validated.\nOverall Score: {points} points.',
    'sim.restart': 'Restart Training',

    // Sim questions
    'sim.q1.context': 'SITUATION 01 - COMMERCIAL ANALYSIS',
    'sim.q1.question': "Client 'AlphaTech' sent an order for 50,000 units of Product X. The contract states that AlphaTech will supply all primary packaging (bottles and caps) and critical raw materials (Active Ingredient). Our factory will only provide labor, secondary excipients, and shipping packaging (cardboard boxes). Based on this, how should PCP classify this order in the ERP system?",
    'sim.q1.o1.text': 'Full Service Order',
    'sim.q1.o1.reason': 'Incorrect. In a Full Service order, our factory would be responsible for quoting, purchasing, and stocking 100% of the inputs.',
    'sim.q1.o2.text': 'Partial Order',
    'sim.q1.o2.reason': 'Exactly! Since purchasing responsibility was divided (client sends part, we buy the rest), this is a Partial Order. Logistics management will be dual.',
    'sim.q1.o3.text': 'Pure Industrialization',
    'sim.q1.o3.reason': 'Incorrect. In Industrialization, the client must send 100% of materials. We would buy only adhesive tape, at most.',
    'sim.q2.context': 'SITUATION 02 - NEEDS APPROVAL',
    'sim.q2.question': 'PCP analyzed the BOM for Product Y (Batch of 10,000 bottles). Running the Needs Simulator, a projected machine setup loss of 5% was calculated, generating a total need of 10,500 bottles. Sales sent this number to the client via WhatsApp and the client replied: "Sure, go ahead!". What is PCP\'s next step?',
    'sim.q2.o1.text': 'Release the Production Order immediately.',
    'sim.q2.o1.reason': 'Critically Wrong! We have no legal guarantee that the client will accept billing for this loss margin at the end.',
    'sim.q2.o2.text': 'Wait for Sales to formalize approval via Email.',
    'sim.q2.o2.reason': 'Perfect! ISO 9001 and our PCP standards require documentary formalization. WhatsApp lacks sufficient traceability for financial audits of stock shortages.',
    'sim.q2.o3.text': 'Ignore the 5% and produce exactly 10,000.',
    'sim.q2.o3.reason': 'Incorrect. If we ignore the setup, the production order will yield only 9,500 actual bottles, generating a contractual breach (shortage) with the client.',
    'sim.q3.context': 'SITUATION 03 - INPUT LOGISTICS',
    'sim.q3.question': 'For Order Z (Contractual delivery deadline: 20 business days). The client was responsible for sending 100,000 labels. Today (Day 1), a truck arrived and at the dock we received 50,000 labels. The client swears the other 50,000 will arrive next week. Can we start counting the 20-day SLA today?',
    'sim.q3.o1.text': 'Yes, and the factory should start filling the first 50,000 units.',
    'sim.q3.o1.reason': 'Forbidden! We cannot start incomplete POs without authorization for Partial Production. Very high risk of double setup.',
    'sim.q3.o2.text': 'No. The deadline only starts when all 100,000 labels enter fiscal receipt and pass QC.',
    'sim.q3.o2.reason': 'Exactly! Fractioned invoices freeze the schedule (Logistics Hold). The contractual deadline only triggers after Complete Receipt and green Quality Clearance.',
  }
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState('pt');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => {
    setLang(prev => prev === 'pt' ? 'en' : 'pt');
  };

  // t(key) → lookup in dictionary
  // t(ptText, enText) → legacy inline mode
  const t = (keyOrPt, enText) => {
    if (enText !== undefined) {
      // Legacy inline usage: t('texto pt', 'texto en')
      return lang === 'pt' ? keyOrPt : enText;
    }
    // Key-based lookup
    return translations[lang]?.[keyOrPt] ?? translations['pt']?.[keyOrPt] ?? keyOrPt;
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
