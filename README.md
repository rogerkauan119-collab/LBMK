# LABMAKER · IFES Campus Serra

> **Imaginar e Construir** — Plataforma web institucional e sistema de gestão do Laboratório Maker do Instituto Federal do Espírito Santo (Campus Serra · Bloco 8 · Térreo).

[![Deploy GitHub Pages](https://img.shields.io/badge/Online_24%2F7-GitHub_Pages-172EB9?style=for-the-badge)](https://rogerkauan119-collab.github.io/LBMK/)
[![React](https://img.shields.io/badge/React_18-TypeScript-0E1D7A?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite_6-Tailwind_CSS-FDBA5A?style=for-the-badge&logo=vite&logoColor=3A3A3A)](https://vitejs.dev/)

🌐 **Acesso Público (Online 24/7):** **[https://rogerkauan119-collab.github.io/LBMK/](https://rogerkauan119-collab.github.io/LBMK/)**

![Entrada do Bloco 8 — Núcleo de Inovação do IFES Campus Serra](public/images/campus/ifes-serra-bloco8.jpg)

---

## Sobre o Projeto

O portal do **LABMAKER · IFES Campus Serra** reúne em um único ambiente a divulgação institucional do laboratório e as ferramentas operacionais do dia a dia de ensino, pesquisa aplicada e extensão tecnológica:

- **Apresentação Institucional & Fotos Reais do Campus:** visão geral dos 3 eixos (Ensino, Pesquisa e Extensão), ciclo de prototipagem em 4 etapas e galeria com registros reais do Bloco 8, fachada do Campus Serra e oficinas práticas.
- **Matriz Técnica Interativa:** especificações detalhadas de **Impressão 3D FDM**, **Resina SLA**, **Corte a Laser CO₂**, **Fresagem de PCIs & Eletrônica** e **CNC & Scanner 3D** (materiais compatíveis, temperaturas, folgas, compensação de *kerf*, regras DRC, formatos de arquivo e segurança).
- **Normas de Uso, EPIs & FAQ Técnico:** diretrizes de segurança em bancada, política de insumos/arquivos, empréstimos e 8 perguntas frequentes técnicas e institucionais.
- **Equipamentos, Serviços & Agenda:** catálogo de máquinas com status em tempo real e visualização de disponibilidade.
- **Projetos, Tarefas & Guias Técnicos:** vitrine de projetos, quadro colaborativo Kanban e guias práticos passo a passo.
- **Área Autenticada (Aluno/Servidor & Admin):** agendamento de equipamentos e bancadas, solicitação de empréstimo de kits e reposição de materiais, central de notificações no topo direito, **Trilha MakerLab** e **Painel Administrativo** completo.

---

## Identidade Visual Oficial

O design segue integralmente o **Manual de Identidade Visual do LabMaker** (layout editorial moderno, tipografia técnica limpa e logo vetorial com animação sutil da engrenagem ao passar o mouse):

| Cor | Código HEX | Função no Layout |
| :--- | :--- | :--- |
| **Azul Profundo** | `#172EB9` | Cor principal, identidade institucional, cabeçalho e destaques primários |
| **Laranja Claro** | `#FDBA5A` | Ações em destaque, botões secundários, detalhes e logo em fundo escuro |
| **Verde-claro** | `#CEFFAD` | Badges de status ("Disponível", "Operacional") e suportes visuais suaves |
| **Cinza-claro** | `#E8E7E3` | Fundo neutro principal e equilíbrio visual das seções |
| **Cinza-escuro** | `#3A3A3A` | Tipografia principal e contraste legível |

- **Tipografia:** `Space Grotesk` (títulos e marca), `Inter` e `Rajdhani` (corpo de texto, subtítulos e blocos técnicos).

---

## Stack Tecnológica

- **Frontend:** React 18, TypeScript, Vite 6, Tailwind CSS 3, React Router v6, Framer Motion e Lucide Icons.
- **Backend Local (opcional):** Node.js, Express e TypeScript (`tsx`) com persistência SQLite (`server/labmaker.db`).
- **Modo Estático / GitHub Pages:** camada de cliente (`src/services/apiClient.ts`) com persistência local versionada (`localStorage`), permitindo uso completo e interativo diretamente no GitHub Pages sem depender de servidor externo.

---

## Estrutura do Projeto

```text
├── public/
│   └── images/campus/        # Fotos reais otimizadas do IFES Campus Serra e LabMaker
├── server/                   # API Express + seed SQLite para execução full-stack local
├── src/
│   ├── components/
│   │   ├── layout/           # Header (duas faixas fixas), Footer
│   │   └── ui/               # LabMakerLogo (SVG animado), ToastContainer
│   ├── context/              # AppContext (autenticação, dados, notificações e toasts)
│   ├── pages/                # Home, Equipamentos, Projetos, Localização, Equipe, Aluno, Admin, Acesso, Quest
│   ├── services/             # apiClient.ts (estado e dados oficiais) e soundFX.ts
│   └── types/                # Tipagens TypeScript centralizadas
├── tailwind.config.js        # Tokens oficiais de cores, fontes e sombras
└── vite.config.ts            # Build configurado com base '/LBMK/' e suporte SPA (404.html)
```

---

## Como Executar Localmente

### Pré-requisitos
- **Node.js 20+** e **npm**

```bash
# 1. Clonar o repositório
git clone https://github.com/rogerkauan119-collab/LBMK.git
cd LBMK

# 2. Instalar dependências
npm install

# 3. Rodar apenas o frontend (Vite em http://localhost:5173)
npm run dev:client

# Ou rodar frontend + backend Express/SQLite simultaneamente
npm run dev
```

### Build de Produção e Preview

```bash
npm run build
npm run preview
```

---

## Deploy no GitHub Pages

O build de produção (`vite build`) gera a pasta `dist/` já configurada com `base: '/LBMK/'`, `dist/404.html` (para rotas SPA) e `dist/.nojekyll`. Para publicar uma nova versão na branch `gh-pages`:

```powershell
npm run build
git add -A
git commit -m "chore: atualizar build de producao"
git push origin main

$tree = git rev-parse HEAD:dist
$commit = git commit-tree $tree -m "Deploy to gh-pages"
git push -f origin "${commit}:refs/heads/gh-pages"
```

---

## Contas de Demonstração (Perfis de Acesso)

Na página **Acesso (`/acesso`)**, é possível entrar com 1 clique ou utilizar as credenciais de demonstração abaixo:

| Perfil | Usuário | E-mail | Senha | Permissões |
| :--- | :--- | :--- | :--- | :--- |
| **Visitante** | Visitante Demo | `visitante@ifes.edu.br` | `visitante123` | Navegação pública completa: Home, Matriz Técnica, Equipamentos, Serviços, Projetos, Guias, Equipe e Localização |
| **Aluno / Servidor** | Lucas Almeida | `aluno@ifes.edu.br` | `aluno123` | Tudo do visitante + Agendamento de equipamentos/laboratório, Empréstimos, Reposição de materiais, Notificações, Kanban e Trilha MakerLab |
| **Administrador** | Profa. Rosiane Rocha | `admin@ifes.edu.br` | `admin123` | Tudo do aluno + Painel Administrativo (`/admin`) com gestão de máquinas, agenda, estoque, moderação e conteúdo |

---

## Localização & Contato

- **Local:** Bloco 8 · Térreo (Núcleo de Inovação) — **IFES Campus Serra**
- **Endereço:** Rodovia ES-010, Km 6,5 — Manguinhos, Serra - ES, CEP 29173-087
- **E-mail:** [labmaker.serra@ifes.edu.br](mailto:labmaker.serra@ifes.edu.br)
- **Portal do Campus:** [serra.ifes.edu.br](https://serra.ifes.edu.br)
