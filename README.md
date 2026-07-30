# COM · PCP — Comunicação Comercial & PCP

Apresentação interativa do fluxo operacional entre os times Comercial e PCP (Planejamento e Controle de Produção): da negociação com o cliente até a liberação da ordem de produção.

O projeto reúne, num único lugar, quatro formas de percorrer o mesmo processo:

- **Jornada** — fluxograma interativo com as 7 fases operacionais e os setores responsáveis por cada etapa.
- **Slides** — modo apresentação, navegável por teclado, com a visão estratégica de cada fase.
- **Simulador** — treinamento com situações reais de PCP para testar a tomada de decisão.
- **Estrutura BOM** — simulador de necessidade de insumos por modalidade de pedido (Full Service, Parcial, Industrialização).

Disponível em português e inglês, com temas claro e escuro.

## Stack

- [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) para as transições e animações
- [Lenis](https://github.com/darkroomengineering/lenis) para o scroll suave
- [Lucide](https://lucide.dev/) para os ícones

## Rodando localmente

Pré-requisitos: Node.js 18+.

```bash
npm install
npm run dev
```

A aplicação sobe em `http://localhost:5173`.

Outros comandos disponíveis:

```bash
npm run build     # build de produção em dist/
npm run preview   # serve o build de produção localmente
npm run lint      # lint com oxlint
```

## Estrutura

```
src/
  components/   # UI dos 4 modos, header/footer, efeitos visuais
  contexts/      # idioma (PT/EN) e tema (claro/escuro)
  data/          # conteúdo do fluxo, das fases, dos slides e das perguntas do simulador
  utils/         # roteamento por hash (deep links por modo/etapa)
```

Cada modo é navegável e compartilhável via URL (`#jornada`, `#slides`, `#simulador`, `#bom`), inclusive com deep link direto para uma etapa específica da jornada.

## Autoria

Desenvolvido por [Lucas Jesus](https://github.com/lucasjpl1) e Natália Rocha.
