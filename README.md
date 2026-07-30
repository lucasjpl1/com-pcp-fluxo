# COM · PCP — Comunicação Comercial & PCP

Apresentação interativa do fluxo operacional entre os times Comercial e PCP (Planejamento e Controle de Produção): da negociação com o cliente até a liberação da ordem de produção.

## Contexto

Em operações de fabricação sob encomenda, o pedido passa por várias mãos antes de virar ordem de produção — Vendas negocia, P&D valida a fórmula, PCP analisa a BOM e organiza compras, Qualidade confere o que chega, Expedição rastreia lotes e notas fiscais. Cada etapa tem suas próprias regras (o que caracteriza um pedido Full Service, Parcial ou de Industrialização; quando o prazo contratual efetivamente começa a contar; por que uma aprovação de quantidade precisa ir por e-mail e não por WhatsApp), e boa parte do atrito entre Comercial e PCP nasce simplesmente de cada lado não enxergar o processo do outro.

Este projeto nasceu para resolver isso: um documento operacional interno que qualquer pessoa da equipe consegue abrir e entender o fluxo inteiro, sem depender de alguém explicar de novo a cada pedido novo. Em vez de um PDF estático, virou uma aplicação com quatro formas de explorar o mesmo conteúdo, cada uma servindo um momento diferente:

- **Jornada** — o fluxograma completo, com as 7 fases operacionais e os setores responsáveis por cada etapa, para quem quer entender o processo do início ao fim.
- **Slides** — um modo de apresentação, para reuniões e alinhamentos rápidos.
- **Simulador** — situações reais de PCP para treinar a tomada de decisão diante de casos ambíguos.
- **Estrutura BOM** — uma simulação de necessidade de insumos por modalidade de pedido, mostrando como a origem de cada material muda o cálculo.

Disponível em português e inglês, com temas claro e escuro.

## Stack

- [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) para as transições e animações
- [Lenis](https://github.com/darkroomengineering/lenis) para o scroll suave
- [Lucide](https://lucide.dev/) para os ícones

## Autoria

Desenvolvido por [Lucas Jesus](https://github.com/lucasjpl1) e Natália Rocha.

## Licença

Distribuído sob a licença MIT. Veja [LICENSE](LICENSE) para mais detalhes.
