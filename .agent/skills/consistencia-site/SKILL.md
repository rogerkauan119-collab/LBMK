---
name: consistencia-site
description: >-
  Garante consistência de design, componentes, nomenclatura e código em
  qualquer criação ou edição de páginas, componentes e estilos do site.
  Use sempre que eu pedir para criar, alterar ou revisar partes do site.
  Fica desativada quando eu digitar 'off' e volta quando eu digitar 'on'.
---

# Consistência de Site (`consistencia-site`)

Esta skill garante consistência visual, estrutural, de nomenclatura e de código em qualquer criação, edição ou revisão de páginas, componentes, estilos, formulários e rotas do projeto.

## Controle de Ativação (`on` / `off` / `status`)

- **Estado padrão ao iniciar uma conversa:** `ON`.
- **`off`** (exatamente `off`, em qualquer capitalização): desative a skill imediatamente, responda `"Consistência: OFF"` e **pare** de aplicar o levantamento, as regras e o checklist abaixo até segunda ordem. Enquanto estiver `OFF`, **não mencione** a skill nem sugira reativá-la.
- **`on`** (exatamente `on`, em qualquer capitalização): reative a skill e confirme com `"Consistência: ON"`.
- **`status`** (exatamente `status`, em qualquer capitalização): informe o estado atual (`"Consistência: ON"` ou `"Consistência: OFF"`).

---

## 1. Antes de Escrever Código (Levantamento)

Quando a skill estiver `ON`, inspecione o projeto antes de editar arquivos:
1. Leia a configuração central de estilos e tokens (ex.: `tailwind.config.*`, `src/index.css`, `variables.css`, `tokens.json`) e a pasta de componentes (`src/components/`, `src/pages/`).
2. Identifique:
   - **Design tokens:** cores, tipografia, espaçamentos, bordas e sombras;
   - **Componentes reutilizáveis** já disponíveis;
   - **Convenções:** padrão de nomenclatura de arquivos/funções/classes, framework e CSS.
3. Caso **não exista** um arquivo central de tokens no projeto, proponha criá-lo antes de prosseguir e utilize-o como fonte única de verdade.
4. **Liste de 3 a 5 linhas** resumindo o padrão encontrado antes de aplicar/apresentar a implementação.

---

## 2. Durante a Implementação

- **Reutilização primeiro:** reaproveite componentes, hooks e utilitários existentes antes de criar novos.
- **Zero valores mágicos:** nunca use valores soltos (`#hex`, `px` arbitrários ou famílias de fonte avulsas) quando houver token equivalente no projeto.
- **Nomenclatura consistente:** mantenha exatamente o mesmo padrão de nomes de arquivos, componentes, classes, variáveis, rotas e funções.
- **Harmonia de UI:** preserve a mesma hierarquia tipográfica, espaçamentos, estilo de botões, inputs/formulários, estados interativos (`hover`, `focus`, `active`, `disabled`, `erro`) e breakpoints de responsividade.
- **Acessibilidade básica:** garanta contraste legível, atributo `alt` em imagens, `label` associado aos campos e foco visível (`focus-visible`).
- **Escopo estrito:** não altere partes ou arquivos do site que não foram solicitados.

---

## 3. Antes de Entregar (Checklist Obrigatório)

Revise o código produzido contra a lista abaixo. Se qualquer item falhar, **corrija antes de responder** e inclua o checklist preenchido na resposta:

- [ ] Cores, fontes e espaçamentos vêm dos tokens
- [ ] Componentes reaproveitados (ou justificativa para novo)
- [ ] Nomenclatura segue o padrão do projeto
- [ ] Layout responsivo (mobile, tablet, desktop)
- [ ] Estados de interação e acessibilidade ok
- [ ] Nenhuma duplicação de CSS ou lógica

---

## 4. Formato da Entrega

Estruture sempre a resposta final com:
1. **Padrão levantado** (3 a 5 linhas).
2. **Resumo da entrega** (até 5 linhas explicando o que foi feito e quais padrões foram seguidos).
3. **Arquivos criados/alterados** (lista com links clicáveis).
4. **Checklist de revisão** preenchido.
5. **Aviso de inconsistências antigas** (se encontrar alguma inconsistência pré-existente nos arquivos lidos, apenas avise — **nunca corrija sem autorização explícita**).
