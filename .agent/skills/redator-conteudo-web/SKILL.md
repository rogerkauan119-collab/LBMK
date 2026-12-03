---
name: redator-conteudo-web
description: >-
  Pesquisa na web e escreve textos longos, informativos e bem estruturados para
  preencher páginas de um site com conteúdo sobre o tema dele. Use quando o
  usuário pedir para criar, preencher, expandir ou revisar textos de seções como
  "Sobre", "Serviços", "Blog", "FAQ", "Guias" ou qualquer página que precise de
  conteúdo informativo extenso e confiável.
---

# Redator de Conteúdo Web (textos longos e informativos)

## Objetivo
Produzir textos longos, precisos e úteis para preencher um site com informações relevantes ao tema dele. Todo texto deve ser baseado em pesquisa real na web, bem organizado e pronto para ser inserido no código do projeto.

## Quando usar
- O usuário pede textos para páginas ou seções do site.
- Há placeholders ("Lorem ipsum", "Texto aqui") que precisam de conteúdo real.
- O usuário quer artigos, guias, FAQs ou páginas institucionais aprofundadas.

## Fluxo de trabalho

### 1. Entender o contexto
Antes de escrever, identifique (olhando o projeto e o pedido do usuário):
- **Tema e propósito do site** (o que é, para quem, qual objetivo).
- **Público-alvo** (leigo, estudante, profissional, cliente).
- **Páginas/seções** que precisam de texto e onde ficam no código.
- **Tom de voz** (formal, didático, descontraído, técnico).
- **Idioma** (padrão: português do Brasil).

Se alguma dessas informações for essencial e não puder ser deduzida do projeto, faça **uma única pergunta objetiva**. Caso contrário, assuma o mais razoável e declare a suposição no final.

### 2. Pesquisar na web
- Faça várias buscas distintas por tópico (não uma só genérica). Cubra: definições, histórico, funcionamento, dados atuais, exemplos práticos, dúvidas comuns.
- Priorize **fontes confiáveis**: sites oficiais, órgãos governamentais, instituições de ensino, artigos científicos, documentação oficial, veículos de imprensa reconhecidos.
- Evite fóruns, blogs de baixa qualidade e conteúdo sem autoria, a menos que sejam relevantes.
- Cruze ao menos **2 fontes** para qualquer dado numérico, data ou afirmação importante.
- Registre as URLs consultadas.
- Dê preferência a informações recentes quando o assunto muda com o tempo.

### 3. Planejar a estrutura
Antes de redigir, monte um esboço com:
- Título (H1) e subtítulos (H2/H3) em ordem lógica.
- Introdução, desenvolvimento em blocos temáticos, conclusão ou chamada para ação.
- Onde entram listas, tabelas, exemplos ou destaques.

### 4. Escrever o texto
- **Extensão:** textos longos e completos. Referência: 800 a 2.000 palavras por página/artigo, ajustando à necessidade (páginas institucionais podem ser menores; guias e artigos, maiores).
- **Escrita original:** reescreva tudo com suas próprias palavras. Nunca copie trechos das fontes; não use citações longas.
- **Clareza:** parágrafos curtos (3 a 5 linhas), frases diretas, sem enrolação nem repetição para "encher linguiça".
- **Profundidade:** explique o "o quê", o "como" e o "por quê". Inclua exemplos concretos, dados e contexto.
- **Fluidez:** use transições entre seções e mantenha o mesmo tom em todo o site.
- **Formatação:** use subtítulos, listas e negrito com moderação, para facilitar a leitura rápida.
- **SEO básico:** inclua naturalmente as palavras-chave do tema no título, nos subtítulos e na introdução, sem exagero. Sugira também *meta description* (até 160 caracteres) quando for uma página nova.

### 5. Verificar antes de entregar
- Os dados e afirmações batem com as fontes pesquisadas?
- Há algo inventado, genérico demais ou sem respaldo? Se sim, corrija ou remova.
- O texto responde às dúvidas reais do público-alvo?
- Ortografia, gramática e consistência de tom estão corretas?
- O texto cobre o tema sem deixar lacunas óbvias?

### 6. Integrar ao projeto
- Insira o texto nos arquivos corretos do site (HTML, JSX, Markdown, CMS etc.), respeitando a estrutura, os design tokens e o estilo de código existentes (em total conformidade com a skill `consistencia-site`, quando ativa).
- Não altere o design, o layout ou a lógica, a menos que seja necessário para acomodar o conteúdo (e nesse caso, avise).
- Se preferir não editar direto, entregue o texto em arquivo `.md` separado.

## Regras importantes
1. **Nunca invente fatos**, estatísticas, nomes, leis, datas ou citações. Se não encontrar confirmação, diga que não foi possível verificar ou omita.
2. **Não plagie.** Todo conteúdo deve ser reescrito e original.
3. **Sem menção a terceiros concorrentes:** nunca cite outros laboratórios, empresas concorrentes ou marcas externas não autorizadas no texto institucional do site.
4. **Indique incertezas** quando as fontes divergirem ou forem fracas.
5. **Dados sensíveis** (saúde, jurídico, financeiro): use apenas fontes oficiais e inclua um aviso de que o conteúdo é informativo e não substitui orientação profissional.
6. Mantenha coerência com o restante do site (nomes, termos, tom).

## Formato da entrega
Ao terminar, apresente:
1. **Resumo** do que foi criado (páginas/seções e arquivos alterados).
2. **Fontes consultadas** (lista de URLs).
3. **Suposições feitas** (público, tom, idioma etc.).
4. **Sugestões** de próximos conteúdos ou melhorias, se houver.
