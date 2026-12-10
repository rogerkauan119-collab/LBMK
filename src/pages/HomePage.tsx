import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Building2,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Printer,
  Cog,
  Droplet,
  Flame,
  Zap,
  ChevronDown,
  MapPin,
  Clock,
  Mail,
  Camera,
  Target,
  Wrench,
  Layers,
  BookOpen,
  Microscope,
  Compass,
  Box,
  ShieldCheck,
  FileCode2,
  PackageCheck,
  AlertTriangle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface AboutImageSlot {
  id: string;
  tag: string;
  title: string;
  caption: string;
  defaultUrl: string;
  spanClass: string;
}

interface TechnicalAreaSpec {
  id: string;
  label: string;
  title: string;
  summary: string;
  materials: string[];
  parameters: { label: string; value: string }[];
  formats: string[];
  applications: string[];
  safetyNote: string;
}

const CAMPUS_IMG = (file: string) => `${import.meta.env.BASE_URL}images/campus/${file}`;

const DEFAULT_ABOUT_SLOTS: AboutImageSlot[] = [
  {
    id: 'slot-1',
    tag: 'Bloco 8 · Núcleo de Inovação',
    title: 'Sede do LabMaker no IFES Campus Serra',
    caption:
      'Localizado no térreo do Bloco 8 (Núcleo de Inovação), reunindo manufatura aditiva, corte a laser, eletrônica e prototipagem rápida.',
    defaultUrl: CAMPUS_IMG('ifes-serra-bloco8.jpg'),
    spanClass: 'sm:col-span-2 h-60 sm:h-64',
  },
  {
    id: 'slot-2',
    tag: 'Modelagem CAD & 3D',
    title: 'Oficinas Práticas no Campus Serra',
    caption: 'Aulas e oficinas de modelagem tridimensional, fatiamento e fabricação digital.',
    defaultUrl: CAMPUS_IMG('labmaker-oficina-02.jpg'),
    spanClass: 'h-48 sm:h-52',
  },
  {
    id: 'slot-3',
    tag: 'Extensão & Formação',
    title: 'Capacitação em Cultura Maker e IoT',
    caption: 'Formação prática de professores, estudantes e comunidade em prototipagem e embarcados.',
    defaultUrl: CAMPUS_IMG('labmaker-capacitacao.jpg'),
    spanClass: 'h-48 sm:h-52',
  },
  {
    id: 'slot-4',
    tag: 'IFES Campus Serra',
    title: 'Ambiente Multiusuário e Inovação Aberta',
    caption:
      'Integração entre cursos técnicos, graduação, iniciação científica e projetos de extensão no Campus Serra.',
    defaultUrl: CAMPUS_IMG('ifes-serra-fachada.jpg'),
    spanClass: 'sm:col-span-2 h-52 sm:h-56',
  },
];

const PROTOTYPING_WORKFLOW = [
  {
    step: '01',
    title: 'Concepção & Modelagem Digital',
    desc: 'Desenvolvimento do modelo tridimensional (CAD 3D), vetorização 2D ou projeto esquemático de circuito impresso (EDA).',
  },
  {
    step: '02',
    title: 'Preparação CAM & Fatiamento',
    desc: 'Definição de parâmetros de material, geração de código de máquina (G-Code), trilhas de isolamento ou camadas de corte.',
  },
  {
    step: '03',
    title: 'Fabricação Assistida',
    desc: 'Operação supervisionada em impressoras 3D, fresadora de PCI, cortadora a laser ou router CNC seguindo protocolos de segurança.',
  },
  {
    step: '04',
    title: 'Montagem, Testes & Iteração',
    desc: 'Acabamento mecânico, integração eletrônica em bancada, aferição metrológica e validação prática do protótipo.',
  },
];

const TECHNICAL_AREAS: TechnicalAreaSpec[] = [
  {
    id: 'fdm',
    label: 'Impressão 3D FDM',
    title: 'Manufatura Aditiva por Deposição de Filamento (FDM)',
    summary:
      'Processo termoplástico camada por camada indicado para protótipos funcionais, suportes estruturais, carenagens, peças didáticas e dispositivos de fixação.',
    materials: [
      'PLA (190–215 °C · protótipos conceituais, maquetes e peças de alta estabilidade dimensional)',
      'PETG (225–245 °C · peças mecânicas, resistência química, impacto e uso externo moderado)',
      'ABS (230–250 °C · resistência térmica até ~100 °C em câmara fechada com mesa a 95–110 °C)',
      'TPU (210–230 °C · componentes flexíveis, amortecedores, vedações e garras robóticas)',
    ],
    parameters: [
      { label: 'Altura de camada', value: '0,10 mm a 0,32 mm' },
      { label: 'Folga de encaixe', value: '0,4 mm a 0,6 mm' },
      { label: 'Preenchimento padrão', value: '15% a 40% (giroide / cúbico)' },
      { label: 'Espessura mínima de parede', value: '1,2 mm (3 perímetros)' },
    ],
    formats: ['.STL', '.3MF', '.OBJ', '.STEP (conversão CAD)'],
    applications: [
      'Estruturas de robótica móvel e drones educacionais',
      'Gabinetes customizados para eletrônica e sensores IoT',
      'Materiais didáticos táteis e tecnologias assistivas',
    ],
    safetyNote:
      'Acompanhe sempre a aderência das primeiras camadas antes de sair da estação e aguarde o resfriamento da mesa antes de remover a peça.',
  },
  {
    id: 'sla',
    label: 'Resina SLA',
    title: 'Estereolitografia de Alta Resolução (SLA / MSLA)',
    summary:
      'Fotopolimerização de resina líquida por fonte UV para peças que exigem acabamento liso, microgeometrias, engrenagens finas ou modelos anatômicos e odontológicos/didáticos.',
    materials: [
      'Resina Standard (modelos visuais de alta definição superficial e protótipos estéticos)',
      'Resina Tipo ABS / Engenharia (maior tenacidade para encaixes mecânicos delicados)',
      'Resina Lavável em Água ou Técnica (conforme disponibilidade da bancada)',
    ],
    parameters: [
      { label: 'Resolução vertical', value: '0,025 mm a 0,05 mm' },
      { label: 'Inclinação recomendada', value: '30° a 45° com suportes' },
      { label: 'Pós-processamento', value: 'Lavagem IPA + Cura UV' },
      { label: 'Furos de drenagem', value: 'Obrigatórios em peças ocas' },
    ],
    formats: ['.STL', '.OBJ', '.3MF'],
    applications: [
      'Microengrenagens, conectores de precisão e peças fluídicas',
      'Modelos didáticos de alta fidelidade geométrica',
      'Moldes mestres para fundição em silicone ou baixa tiragem',
    ],
    safetyNote:
      'Uso obrigatório de luvas nitrílicas e óculos de proteção ao manusear resina não curada e álcool isopropílico. Nunca descarte resíduos em pia comum.',
  },
  {
    id: 'laser',
    label: 'Corte a Laser CO₂',
    title: 'Corte Vetorial e Gravação a Laser CO₂',
    summary:
      'Processamento térmico sem contato mecânico com altíssima repetibilidade para chapas planas, encaixes tipo finger-joint, painéis frontais de equipamentos e sinalização técnica.',
    materials: [
      'MDF cru ou revestido (3 mm a 6 mm · estruturas, maquetes e caixas com encaixe)',
      'Acrílico PMMA cast ou extrudado (2 mm a 8 mm · painéis técnicos, visores e suportes)',
      'Papelão Paraná, papel cartão técnico, EVA e couro natural vegetal',
    ],
    parameters: [
      { label: 'Compensação de kerf', value: '0,10 mm a 0,30 mm' },
      { label: 'Separação por cores', value: 'Corte / Vinco / Gravação' },
      { label: 'Unidade do desenho', value: 'Milímetros (escala 1:1)' },
      { label: 'Infraestrutura ativa', value: 'Exaustor + Chiller obrigatórios' },
    ],
    formats: ['.DXF', '.SVG', '.PDF vetorial (sem textos abertos)'],
    applications: [
      'Chassis de robôs, suportes ópticos e bancadas experimentais',
      'Gabinetes modulares para projetos de automação e instrumentação',
      'Placas de identificação e peças didáticas de montagem rápida',
    ],
    safetyNote:
      'PROIBIDO cortar PVC, vinil, policarbonato espesso ou materiais clorados: liberam gás cloro (ácido clorídrico), tóxico e corrosivo para a óptica da máquina. Nunca deixe o laser sem supervisão visual.',
  },
  {
    id: 'pci',
    label: 'Fresagem de PCI',
    title: 'Prototipagem Rápida de Circuitos Impressos (PCI) & Eletrônica',
    summary:
      'Usinagem por isolamento de cobre (isolation routing) em placas de fenolite ou FR-4, permitindo validar circuitos analógicos, digitais e embarcados no mesmo dia sem corroentes químicos.',
    materials: [
      'Fenolite cobreado face simples (protótipos rápidos de baixo custo)',
      'Fibra de vidro FR-4 face simples ou dupla face (projetos finais e maior rigidez)',
      'Insumos de soldagem PTH/SMD, pasta de solda, fluxo e cabeamento de bancada',
    ],
    parameters: [
      { label: 'Largura mínima de trilha', value: '≥ 0,40 mm (ideal 0,60 mm)' },
      { label: 'Isolamento mínimo (DRC)', value: '≥ 0,35 mm entre trilhas' },
      { label: 'Furação padrão PTH', value: '0,8 mm a 1,2 mm' },
      { label: 'Nivelamento de placa', value: 'Autoleveling (mapa de altura)' },
    ],
    formats: ['Gerber (.GBR)', 'Excellon (.DRL)', 'Projetos KiCad (.kicad_pcb)'],
    applications: [
      'Shields customizados para ESP32, Arduino e microcontroladores ARM',
      'Placas de condicionamento de sinais, fontes e drivers de potência',
      'Integração final de hardware em TCCs e iniciação científica',
    ],
    safetyNote:
      'A fibra de vidro (FR-4) gera pó abrasivo fino: utilize aspiração dedicada durante a fresagem e óculos de proteção na troca de fresas e soldagem.',
  },
  {
    id: 'cnc',
    label: 'CNC & Scanner 3D',
    title: 'Usinagem CNC Subtrativa, Engenharia Reversa & Metrologia',
    summary:
      'Combinação de digitalização tridimensional óptica e usinagem assistida por computador para reconstrução de peças, moldes, gabaritos e validação dimensional.',
    materials: [
      'Madeira maciça, compensado naval e MDF de alta densidade',
      'Polímeros de engenharia (PEAD, nylon, acetal/POM, acrílico)',
      'Metais não ferrosos macios em passes leves (mediante avaliação técnica)',
    ],
    parameters: [
      { label: 'Estratégia CAM', value: 'Desbaste + Acabamento 2.5D/3D' },
      { label: 'Fixação de peça', value: 'Grampos mecânicos ou fita dupla face' },
      { label: 'Malha Scanner 3D', value: 'Exportação limpa em .OBJ / .STL' },
      { label: 'Aferição', value: 'Paquímetro digital e gabaritos' },
    ],
    formats: ['.STEP', '.IGES', '.DXF', '.STL', '.OBJ'],
    applications: [
      'Engenharia reversa de componentes mecânicos danificados',
      'Fabricação de gabaritos de montagem e peças estruturais robustas',
      'Inspeção dimensional de protótipos antes da produção final',
    ],
    safetyNote:
      'Verifique a fixação da matéria-prima, o sentido de rotação da fresa e os limites de curso (zero-peça) antes de acionar o spindle. Calçado fechado e óculos são obrigatórios.',
  },
];

const GOVERNANCE_CARDS = [
  {
    icon: ShieldCheck,
    badge: 'Segurança & EPIs',
    title: 'Protocolo Obrigatório em Bancada',
    items: [
      'Uso obrigatório de calçado fechado e cabelos longos presos em todas as áreas com máquinas.',
      'Óculos de proteção na fresagem CNC, corte, acabamento mecânico e soldagem eletrônica.',
      'Proibição rigorosa de materiais clorados (PVC/vinil) na cortadora a laser CO₂.',
      'Operação de equipamentos sempre vinculada a agendamento prévio e orientação técnica.',
    ],
  },
  {
    icon: FileCode2,
    badge: 'Arquivos & Insumos',
    title: 'Preparação de Projetos e Materiais',
    items: [
      'Traga o arquivo digital revisado (.STL, .3MF, .DXF, .SVG ou Gerber) em escala real (mm).',
      'Atividades de ensino, TCC e pesquisa contam com cota institucional conforme disponibilidade.',
      'Projetos de grande volume ou múltiplos lotes devem fornecer filamento ou chapas próprias.',
      'Bancadas devem ser entregues limpas, organizadas e com equipamentos desligados ao final.',
    ],
  },
  {
    icon: PackageCheck,
    badge: 'Kits & Ferramentas',
    title: 'Empréstimo de Recursos Técnicos',
    items: [
      'Estudantes e servidores cadastrados podem solicitar kits Arduino, ESP32, sensores e multímetros.',
      'Solicitação registrada pela aba Empréstimo e Recursos com prazo de devolução definido.',
      'Devolução conferida pela equipe técnica para manter a disponibilidade a toda a comunidade.',
      'Sugestões de reposição de filamentos e componentes podem ser abertas diretamente no portal.',
    ],
  },
];

export const HomePage: React.FC = () => {
  const { data, isAuthenticated, playClick, playHover } = useApp();

  const machines = data?.machines || [];
  const services = data?.siteContent?.services || [];
  const team = data?.siteContent?.team || [];
  const faq = data?.siteContent?.faq || [];
  const about = data?.siteContent?.about;

  const [isPaused, setIsPaused] = useState(false);
  const [hoveredCardKey, setHoveredCardKey] = useState<string | null>(null);
  const carouselTrackRef = useRef<HTMLDivElement | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeTechArea, setActiveTechArea] = useState<string>('fdm');

  const currentTechArea =
    TECHNICAL_AREAS.find((area) => area.id === activeTechArea) || TECHNICAL_AREAS[0];

  const [customSlotImages, setCustomSlotImages] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('labmaker_about_slots');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const handleSlotImageUpload = (slotId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const next = { ...customSlotImages, [slotId]: reader.result };
        setCustomSlotImages(next);
        localStorage.setItem('labmaker_about_slots', JSON.stringify(next));
      }
    };
    reader.readAsDataURL(file);
  };

  // Carrossel contínuo suave que pausa no hover
  useEffect(() => {
    const track = carouselTrackRef.current;
    if (!track || machines.length === 0) return;

    let animId: number;
    const speed = 0.55;

    const step = () => {
      if (!isPaused && track) {
        track.scrollLeft += speed;
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0 && track.scrollLeft >= halfWidth) {
          track.scrollLeft -= halfWidth;
        }
      }
      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [isPaused, machines.length]);

  const handlePrevCarousel = () => {
    playClick();
    const track = carouselTrackRef.current;
    if (!track) return;
    const halfWidth = track.scrollWidth / 2;
    if (track.scrollLeft <= 10 && halfWidth > 0) {
      track.scrollLeft += halfWidth;
    }
    track.scrollBy({ left: -370, behavior: 'smooth' });
  };

  const handleNextCarousel = () => {
    playClick();
    const track = carouselTrackRef.current;
    if (!track) return;
    track.scrollBy({ left: 370, behavior: 'smooth' });
  };

  const renderMachineIcon = (iconType: string) => {
    switch (iconType) {
      case 'cpu':
        return <Cpu className="w-5 h-5" />;
      case 'printer':
        return <Printer className="w-5 h-5" />;
      case 'cog':
        return <Cog className="w-5 h-5" />;
      case 'droplet':
        return <Droplet className="w-5 h-5" />;
      case 'flame':
        return <Flame className="w-5 h-5" />;
      default:
        return <Zap className="w-5 h-5" />;
    }
  };

  const renderServiceIcon = (icon: string) => {
    if (icon === 'cube') return <Box className="w-6 h-6 text-brand" />;
    if (icon === 'bolt') return <Cpu className="w-6 h-6 text-brand" />;
    return <Flame className="w-6 h-6 text-brand" />;
  };

  const carouselMachines = machines.length > 0 ? [...machines, ...machines] : [];

  return (
    <div className="flex-1">
      {/* 1. HERO EDITORIAL MODERNO — PALETA OFICIAL DO MANUAL (#E8E7E3 + #172EB9 + #FDBA5A + #CEFFAD + #3A3A3A) */}
      <section className="bg-lbmk-cover border-b border-surface-ink/10 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Coluna Esquerda: Apresentação Institucional Limpa */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface-light border border-brand/15 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-brand" />
              <span className="text-xs font-semibold uppercase tracking-wider text-brand">
                Projeto de Extensão · Laboratório Multiusuário · IFES Serra
              </span>
            </div>

            <h1 className="font-display font-bold text-brand text-4xl sm:text-5xl lg:text-[52px] tracking-tight leading-[1.08]">
              {about?.title || 'LABMAKER · IFES CAMPUS SERRA'}
            </h1>

            <p className="text-base sm:text-lg text-surface-ink/90 max-w-2xl leading-relaxed">
              Laboratório criativo e multidisciplinar de <strong>prototipagem rápida</strong>,{' '}
              <strong>fabricação digital</strong> e <strong>sistemas embarcados</strong>. Um espaço
              de inovação aberta onde estudantes, docentes, pesquisadores e comunidade externa
              transformam ideias em soluções reais por meio da prática.
            </p>

            {/* CTAs Principais */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to={isAuthenticated ? '/aluno?aba=agendar' : '/acesso'}
                onClick={playClick}
                onMouseEnter={playHover}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand hover:bg-brand-dark text-white font-display font-semibold text-sm tracking-wide shadow-neo-sm transition-all"
              >
                {isAuthenticated ? 'Agendar Equipamento' : 'Acessar / Cadastrar Conta'}
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <Link
                to="/equipamentos"
                onClick={playClick}
                onMouseEnter={playHover}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-surface-ink font-display font-semibold text-sm tracking-wide shadow-sm transition-all"
              >
                Ver Equipamentos & Agenda
              </Link>

              <Link
                to="/projetos"
                onClick={playClick}
                onMouseEnter={playHover}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-surface-light hover:bg-white text-brand border border-brand/20 font-display font-semibold text-sm tracking-wide transition-all"
              >
                Projetos & Guias
              </Link>
            </div>

            {/* Indicadores Rápidos */}
            <div className="pt-5 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-surface-ink/10 max-w-2xl">
              <div>
                <p className="font-display font-bold text-xl text-brand">Bloco 8</p>
                <p className="text-xs text-surface-ink/70 mt-0.5">Térreo · Campus Serra</p>
              </div>
              <div>
                <p className="font-display font-bold text-xl text-brand">5 Frentes</p>
                <p className="text-xs text-surface-ink/70 mt-0.5">3D, SLA, Laser, PCI e CNC</p>
              </div>
              <div>
                <p className="font-display font-bold text-xl text-brand">Multiusuário</p>
                <p className="text-xs text-surface-ink/70 mt-0.5">Ensino, Pesquisa e Extensão</p>
              </div>
              <div>
                <p className="font-display font-bold text-xl text-brand">Inovação</p>
                <p className="text-xs text-surface-ink/70 mt-0.5">Comunidade Interna e Externa</p>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Painel Institucional em Azul Profundo (#172EB9) */}
          <div className="lg:col-span-5">
            <div className="bg-brand text-white rounded-2xl p-6 sm:p-7 shadow-neo-lg space-y-5">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-accent">
                    Capacidade Instalada
                  </span>
                  <h2 className="font-display font-bold text-white text-lg mt-0.5">
                    Frentes de Fabricação Digital
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-lime text-surface-ink text-xs font-bold">
                  Operacional
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="p-4 rounded-xl bg-white/10 border border-white/10 space-y-2">
                  <div className="w-9 h-9 rounded-lg bg-accent text-surface-ink flex items-center justify-center">
                    <Printer className="w-4 h-4" />
                  </div>
                  <p className="font-display font-semibold text-sm text-white">
                    Manufatura Aditiva
                  </p>
                  <p className="text-xs text-brand-light leading-relaxed">
                    Impressoras FDM (PLA, PETG, ABS, TPU) e SLA em resina de alta definição.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/10 border border-white/10 space-y-2">
                  <div className="w-9 h-9 rounded-lg bg-lime text-surface-ink flex items-center justify-center">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <p className="font-display font-semibold text-sm text-white">
                    Prototipagem de PCIs
                  </p>
                  <p className="text-xs text-brand-light leading-relaxed">
                    Fresagem automatizada de placas cobreadas, furação e retrabalho SMD.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/10 border border-white/10 space-y-2">
                  <div className="w-9 h-9 rounded-lg bg-accent text-surface-ink flex items-center justify-center">
                    <Flame className="w-4 h-4" />
                  </div>
                  <p className="font-display font-semibold text-sm text-white">
                    Corte Laser & CNC
                  </p>
                  <p className="text-xs text-brand-light leading-relaxed">
                    Corte vetorial CO₂ e usinagem subtrativa em acrílico, MDF e polímeros.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/10 border border-white/10 space-y-2">
                  <div className="w-9 h-9 rounded-lg bg-lime text-surface-ink flex items-center justify-center">
                    <Compass className="w-4 h-4" />
                  </div>
                  <p className="font-display font-semibold text-sm text-white">
                    Scanner 3D & IoT
                  </p>
                  <p className="text-xs text-brand-light leading-relaxed">
                    Digitalização 3D para engenharia reversa, robótica e sistemas embarcados.
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-white/15 flex items-center justify-between text-xs text-brand-light">
                <span>Formatos: .STL · .3MF · .STEP · .DXF · .SVG · .GBR</span>
                <a
                  href="#matriz-tecnica"
                  className="text-accent font-semibold hover:underline shrink-0 ml-2"
                >
                  Ver especificações →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SEÇÃO SOBRE O LABMAKER — CONTEÚDO INSTITUCIONAL COMPLETO */}
      <section id="sobre" className="scroll-mt-24 bg-surface-light py-20 border-b border-surface-ink/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
          {/* Cabeçalho Institucional */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-4 max-w-3xl">
              <span className="inline-block px-3 py-1 rounded-full bg-brand/10 text-brand font-display font-semibold text-xs uppercase tracking-wider">
                O que é o LabMaker?
              </span>
              <h2 className="font-display font-bold text-brand text-3xl sm:text-4xl tracking-tight leading-tight">
                Inovação Aberta, Ensino Prático e Desenvolvimento Tecnológico
              </h2>
              <p className="text-surface-ink text-base sm:text-lg leading-relaxed">
                Localizado no térreo do Bloco 8 do <strong>IFES Campus Serra</strong>, o LabMaker é
                um laboratório criativo e multidisciplinar onde estudantes, servidores e parceiros
                desenvolvem projetos práticos que unem <strong>tecnologia, inovação e educação</strong>{' '}
                por meio da cultura <em>mão na massa</em>.
              </p>
              <p className="text-surface-ink/80 text-sm sm:text-base leading-relaxed">
                Equipado com ferramentas manuais e digitais — incluindo manufatura aditiva (FDM e
                SLA), fresagem de placas de circuito impresso, corte a laser CO₂, usinagem CNC,
                scanner 3D e bancadas de instrumentação eletrônica — o laboratório estimula o
                trabalho em equipe, reduz o tempo entre a concepção digital e o protótipo físico e
                fomenta a transferência de tecnologia para a comunidade capixaba.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {['Criatividade', 'Tecnologia', 'Inovação', 'Prática', 'Impressoras 3D'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-1.5 rounded-full bg-surface-warm text-surface-ink border border-surface-ink/10 font-medium text-xs"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Os 3 Eixos Institucionais */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface-warm/60 rounded-2xl border border-surface-ink/10 p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-brand text-lg">
                1. Ensino & Metodologias Ativas
              </h3>
              <p className="text-sm text-surface-ink/85 leading-relaxed">
                Atua como extensão prática das salas de aula nos cursos técnicos, de graduação e
                pós-graduação, viabilizando projetos integradores, maquetes funcionais, materiais
                didáticos táteis e Trabalhos de Conclusão de Curso (TCC).
              </p>
            </div>

            <div className="bg-surface-warm/60 rounded-2xl border border-surface-ink/10 p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center">
                <Microscope className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-brand text-lg">
                2. Pesquisa Aplicada & Inovação
              </h3>
              <p className="text-sm text-surface-ink/85 leading-relaxed">
                Oferece suporte laboratorial a grupos de pesquisa e bolsistas de Iniciação
                Científica e Tecnológica na construção de instrumentação customizada, robótica,
                dispositivos de Internet das Coisas (IoT) e provas de conceito.
              </p>
            </div>

            <div className="bg-surface-warm/60 rounded-2xl border border-surface-ink/10 p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-brand text-lg">
                3. Extensão & Comunidade
              </h3>
              <p className="text-sm text-surface-ink/85 leading-relaxed">
                Promove oficinas de capacitação em tecnologias da Indústria 4.0 para escolas
                públicas, desenvolvimento de tecnologias assistivas e cooperação técnica com
                empresas, incubadoras e empreendedores locais.
              </p>
            </div>
          </div>

          {/* Grid Principal: Ciclo de Prototipagem (5 cols) + Mosaico Editorial de Fotos (7 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="bg-surface-warm/50 rounded-2xl border border-surface-ink/10 p-6 space-y-5 flex-1">
                <div className="flex items-center gap-2.5 border-b border-surface-ink/10 pb-3">
                  <Wrench className="w-5 h-5 text-brand" />
                  <h3 className="font-display font-bold text-brand text-base">
                    Ciclo de Prototipagem no Laboratório
                  </h3>
                </div>

                <div className="space-y-4">
                  {PROTOTYPING_WORKFLOW.map((item) => (
                    <div key={item.step} className="flex items-start gap-3.5">
                      <span className="w-8 h-8 rounded-lg bg-brand text-white font-display font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {item.step}
                      </span>
                      <div>
                        <h4 className="font-display font-semibold text-sm text-surface-ink">
                          {item.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-surface-ink/75 leading-relaxed mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-brand text-white rounded-2xl p-6 shadow-neo-sm space-y-2.5">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-accent" />
                  <h4 className="font-display font-semibold text-xs uppercase tracking-wider text-accent">
                    Objetivo Institucional
                  </h4>
                </div>
                <p className="text-sm text-brand-light leading-relaxed">
                  Criar um espaço de inovação aberta, acessível e tecnicamente estruturado onde a
                  comunidade acadêmica e externa possa experimentar, aprender e transformar ideias
                  em soluções concretas de alto impacto.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {DEFAULT_ABOUT_SLOTS.map((slot) => {
                const imgSrc = customSlotImages[slot.id] || slot.defaultUrl;
                return (
                  <div
                    key={slot.id}
                    onMouseEnter={playHover}
                    className={`group relative rounded-2xl overflow-hidden border border-surface-ink/15 shadow-neo-sm bg-brand-dark flex flex-col justify-between p-5 ${slot.spanClass}`}
                  >
                    <img
                      src={imgSrc}
                      alt={slot.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/45 to-transparent" />

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-surface-light/95 text-brand font-semibold text-[11px]">
                        {slot.tag}
                      </span>

                      <label
                        title="Substituir imagem deste slot"
                        className="opacity-0 group-hover:opacity-100 focus-within:opacity-100 px-2.5 py-1 rounded-lg bg-accent text-surface-ink font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer transition-all"
                      >
                        <Camera className="w-3.5 h-3.5" />
                        <span>Alterar foto</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleSlotImageUpload(slot.id, e)}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div className="relative z-10 space-y-1">
                      <h3 className="font-display font-bold text-white text-base sm:text-lg leading-snug">
                        {slot.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-brand-light leading-snug max-w-xl">
                        {slot.caption}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. NOVA SEÇÃO: MATRIZ TÉCNICA DE PROCESSOS, MATERIAIS & TOLERÂNCIAS */}
      <section
        id="matriz-tecnica"
        className="scroll-mt-24 bg-surface-warm py-20 border-b border-surface-ink/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <span className="inline-block px-3 py-1 rounded-full bg-brand/10 text-brand font-display font-semibold text-xs uppercase tracking-wider">
                Referência Técnica do Laboratório
              </span>
              <h2 className="font-display font-bold text-brand text-3xl sm:text-4xl tracking-tight">
                Processos, Materiais, Parâmetros & Formatos
              </h2>
              <p className="text-surface-ink/80 text-base leading-relaxed">
                Consulte as especificações recomendadas antes de preparar seus arquivos CAD, CAM ou
                eletrônicos para garantir maior precisão dimensional e agilidade na execução.
              </p>
            </div>

            <Link
              to="/projetos"
              onClick={playClick}
              className="self-start lg:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface-light hover:bg-white text-brand border border-brand/20 font-display font-semibold text-sm transition-colors"
            >
              Acessar Guias Passo a Passo <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Seletor de Abas Técnicas */}
          <div className="flex flex-wrap gap-2">
            {TECHNICAL_AREAS.map((area) => {
              const isActive = area.id === currentTechArea.id;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => {
                    playClick();
                    setActiveTechArea(area.id);
                  }}
                  className={`px-4 py-2.5 rounded-xl font-display font-semibold text-sm transition-all border ${
                    isActive
                      ? 'bg-brand text-white border-brand shadow-neo-sm'
                      : 'bg-surface-light text-surface-ink border-surface-ink/10 hover:border-brand/40 hover:text-brand'
                  }`}
                >
                  {area.label}
                </button>
              );
            })}
          </div>

          {/* Painel de Especificação da Área Selecionada */}
          <div className="bg-surface-light rounded-2xl border border-surface-ink/10 shadow-neo overflow-hidden">
            <div className="bg-brand px-6 sm:px-8 py-6 text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-display font-bold text-xl sm:text-2xl">
                  {currentTechArea.title}
                </h3>
                <p className="text-sm text-brand-light max-w-3xl leading-relaxed">
                  {currentTechArea.summary}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 shrink-0">
                {currentTechArea.formats.map((fmt) => (
                  <span
                    key={fmt}
                    className="px-2.5 py-1 rounded-md bg-white/15 text-lime font-mono text-xs font-semibold"
                  >
                    {fmt}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Parâmetros Chave */}
              <div className="lg:col-span-5 space-y-5">
                <h4 className="font-display font-bold text-brand text-sm uppercase tracking-wider">
                  Parâmetros Técnicos de Referência
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentTechArea.parameters.map((param) => (
                    <div
                      key={param.label}
                      className="p-4 rounded-xl bg-surface-warm/65 border border-surface-ink/10"
                    >
                      <p className="text-xs font-medium text-surface-ink/65">{param.label}</p>
                      <p className="font-display font-bold text-sm text-brand mt-1">
                        {param.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Aviso de Segurança da Estação */}
                <div className="p-4 rounded-xl bg-accent/20 border border-accent/60 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-surface-ink shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display font-bold text-xs uppercase tracking-wider text-surface-ink">
                      Segurança & Boas Práticas
                    </p>
                    <p className="text-xs sm:text-sm text-surface-ink/90 mt-1 leading-relaxed">
                      {currentTechArea.safetyNote}
                    </p>
                  </div>
                </div>
              </div>

              {/* Materiais & Aplicações */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="font-display font-bold text-brand text-sm uppercase tracking-wider">
                    Materiais Compatíveis
                  </h4>
                  <ul className="space-y-2.5">
                    {currentTechArea.materials.map((mat) => (
                      <li
                        key={mat}
                        className="flex items-start gap-2.5 text-sm text-surface-ink/85 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                        <span>{mat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="font-display font-bold text-brand text-sm uppercase tracking-wider">
                    Aplicações Frequentes no Campus
                  </h4>
                  <ul className="space-y-2.5">
                    {currentTechArea.applications.map((app) => (
                      <li
                        key={app}
                        className="flex items-start gap-2.5 text-sm text-surface-ink/85 leading-relaxed"
                      >
                        <span className="w-2 h-2 rounded-full bg-accent shrink-0 mt-2" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. NOVA SEÇÃO: NORMAS DE USO, SEGURANÇA (EPIs) & GESTÃO DE RECURSOS */}
      <section className="bg-surface-light py-20 border-b border-surface-ink/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="max-w-3xl space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-lime text-surface-ink font-display font-semibold text-xs uppercase tracking-wider">
              Governança & Operação
            </span>
            <h2 className="font-display font-bold text-brand text-3xl sm:text-4xl tracking-tight">
              Normas de Uso, Segurança e Política de Insumos
            </h2>
            <p className="text-surface-ink/80 text-base leading-relaxed">
              Diretrizes essenciais para manter o laboratório seguro, produtivo e disponível para
              toda a comunidade do IFES Campus Serra.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GOVERNANCE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.title}
                  className="bg-surface-warm/50 rounded-2xl border border-surface-ink/10 p-6 sm:p-7 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-brand text-white flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-surface-light border border-surface-ink/10 text-xs font-semibold text-brand">
                        {card.badge}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-brand text-lg">{card.title}</h3>
                    <ul className="space-y-2.5">
                      {card.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-surface-ink/85 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. CATÁLOGO DE SERVIÇOS + CARROSSEL DE RECURSOS DISPONÍVEIS */}
      <section className="bg-surface-warm py-20 border-b border-surface-ink/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-20">
          {/* Catálogo de Serviços */}
          <div>
            <div className="max-w-2xl mb-10 space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-brand/10 text-brand font-display font-semibold text-xs uppercase tracking-wider">
                Atendimento Técnico
              </span>
              <h2 className="font-display font-bold text-brand text-3xl sm:text-4xl tracking-tight">
                Catálogo de Serviços
              </h2>
              <p className="text-surface-ink/80 text-base">
                Apoio técnico especializado desde a validação do arquivo digital até a fabricação e
                testes do protótipo.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {services.map((srv) => (
                <div
                  key={srv.id}
                  onMouseEnter={playHover}
                  className="bg-surface-light rounded-2xl border border-surface-ink/10 shadow-neo-sm p-7 flex flex-col justify-between hover:-translate-y-1 transition-transform"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center mb-5">
                      {renderServiceIcon(srv.icon)}
                    </div>
                    <h3 className="font-display font-bold text-brand text-lg">{srv.title}</h3>
                    <p className="text-surface-ink/80 text-sm sm:text-base mt-2.5 leading-relaxed">
                      {srv.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Carrossel de Recursos Disponíveis — Moderno e Legível */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => {
              setIsPaused(false);
              setHoveredCardKey(null);
            }}
            className="relative"
          >
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <span className="inline-block px-3 py-1 rounded-full bg-brand/10 text-brand font-display font-semibold text-xs uppercase tracking-wider">
                  Parque Tecnológico
                </span>
                <h2 className="font-display font-bold text-brand text-3xl sm:text-4xl tracking-tight">
                  Recursos Disponíveis
                </h2>
                <p className="text-surface-ink/75 text-base">
                  Passe o cursor sobre qualquer equipamento para pausar a rolagem e destacar suas
                  especificações técnicas.
                </p>
              </div>
              <span
                className={`self-start sm:self-auto px-3.5 py-1.5 rounded-full border text-xs font-semibold transition-colors ${
                  isPaused
                    ? 'bg-accent text-surface-ink border-accent-hover'
                    : 'bg-surface-light text-brand border-brand/20'
                }`}
              >
                {isPaused ? 'Carrossel Pausado' : 'Rolagem Contínua'}
              </span>
            </div>

            <div className="relative flex items-center">
              <button
                type="button"
                onClick={handlePrevCarousel}
                aria-label="Recurso anterior"
                className="absolute -left-2 sm:-left-4 z-30 w-10 h-10 rounded-full bg-surface-light hover:bg-brand hover:text-white text-brand border border-surface-ink/15 shadow-neo-sm flex items-center justify-center transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div
                ref={carouselTrackRef}
                className="w-full flex items-stretch gap-6 overflow-x-hidden py-4 px-3 sm:px-6 select-none"
              >
                {carouselMachines.map((mac, idx) => {
                  const cardKey = `${mac.id}-${idx}`;
                  const isLit = hoveredCardKey === cardKey;

                  return (
                    <article
                      key={cardKey}
                      onMouseEnter={() => {
                        playHover();
                        setHoveredCardKey(cardKey);
                      }}
                      onMouseLeave={() => setHoveredCardKey(null)}
                      className={`group shrink-0 w-[300px] sm:w-[340px] rounded-2xl overflow-hidden bg-surface-light border transition-all duration-300 flex flex-col ${
                        isLit
                          ? 'border-brand shadow-neo-lg -translate-y-1.5 z-20'
                          : 'border-surface-ink/12 shadow-neo-sm'
                      }`}
                    >
                      <div className="relative h-44 overflow-hidden bg-brand-dark">
                        <img
                          src={mac.image_url}
                          alt={mac.name}
                          className={`w-full h-full object-cover transition-transform duration-500 ${
                            isLit ? 'scale-105' : 'scale-100'
                          }`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-transparent to-transparent" />

                        <span
                          className={`absolute top-3 right-3 px-2.5 py-1 rounded-full font-semibold text-xs ${
                            mac.status === 'DISPONIVEL'
                              ? 'bg-lime text-surface-ink'
                              : mac.status === 'EM_USO'
                              ? 'bg-accent text-surface-ink'
                              : 'bg-red-600 text-white'
                          }`}
                        >
                          {mac.status === 'DISPONIVEL'
                            ? 'Disponível'
                            : mac.status === 'EM_USO'
                            ? 'Em Uso'
                            : 'Manutenção'}
                        </span>

                        <div className="absolute bottom-3 left-3 w-9 h-9 rounded-lg bg-surface-light/95 text-brand flex items-center justify-center shadow-sm">
                          {renderMachineIcon(mac.icon_type)}
                        </div>
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                        <div className="space-y-1.5">
                          <h3 className="font-display font-bold text-brand text-base leading-snug">
                            {mac.name}
                          </h3>
                          <p className="text-sm text-surface-ink/80 leading-relaxed">
                            {mac.short_desc}
                          </p>
                        </div>

                        <p className="text-xs font-mono text-surface-ink/70 bg-surface-warm/70 px-3 py-2 rounded-lg border border-surface-ink/10">
                          {mac.specs}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNextCarousel}
                aria-label="Próximo recurso"
                className="absolute -right-2 sm:-right-4 z-30 w-10 h-10 rounded-full bg-surface-light hover:bg-brand hover:text-white text-brand border border-surface-ink/15 shadow-neo-sm flex items-center justify-center transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. QUEM PODE USAR NOSSO ESPAÇO? — AZUL PROFUNDO OFICIAL (#172EB9) */}
      <section className="bg-royal-dots text-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-accent font-display font-semibold text-xs uppercase tracking-wider">
              Modalidades de Acesso
            </span>
            <h2 className="font-display font-bold text-white text-3xl sm:text-4xl tracking-tight">
              Quem Pode Utilizar o LabMaker?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <div className="rounded-2xl bg-brand-dark/70 border border-white/15 p-8 shadow-lg space-y-4">
              <div className="w-11 h-11 rounded-xl bg-accent text-surface-ink flex items-center justify-center">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-white text-xl">
                Estudantes e Servidores do IFES
              </h3>
              <p className="text-brand-light text-sm sm:text-base leading-relaxed">
                Acesso completo mediante cadastro institucional para reserva de equipamentos, uso
                das bancadas de eletrônica, solicitação de empréstimo de kits embarcados e execução
                de projetos de ensino, pesquisa ou extensão.
              </p>
              <ul className="space-y-2 pt-2 text-sm text-white/95">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-lime shrink-0" />
                  <span>Reserva online de máquinas e bancadas multiusuário</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-lime shrink-0" />
                  <span>Empréstimo de ferramentas e kits microcontrolados</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-brand-dark/70 border border-white/15 p-8 shadow-lg space-y-4">
              <div className="w-11 h-11 rounded-xl bg-lime text-surface-ink flex items-center justify-center">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-white text-xl">
                Comunidade Externa, Escolas e Empresas
              </h3>
              <p className="text-brand-light text-sm sm:text-base leading-relaxed">
                Escolas públicas, startups, incubadas e profissionais externos podem agendar visitas
                técnicas, propor projetos de extensão cooperados ou validar protótipos junto à
                coordenação do laboratório.
              </p>
              <ul className="space-y-2 pt-2 text-sm text-white/95">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                  <span>Visitas guiadas e oficinas de capacitação tecnológica</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                  <span>Parcerias institucionais de pesquisa e prototipagem</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. EQUIPE COORDENADORA E PESQUISADORES — DESIGN EDITORIAL CLARO E MODERNO */}
      <section
        id="equipe"
        className="scroll-mt-24 bg-surface-light py-20 border-b border-surface-ink/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-brand/10 text-brand font-display font-semibold text-xs uppercase tracking-wider">
              Corpo Docente & Gestão Técnica
            </span>
            <h2 className="font-display font-bold text-brand text-3xl sm:text-4xl tracking-tight">
              Nossa Equipe no Campus Serra
            </h2>
            <p className="text-surface-ink/75 text-base max-w-2xl mx-auto">
              Docentes e pesquisadores dedicados à orientação de projetos, manutenção da
              infraestrutura e fomento à inovação tecnológica.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {team.map((member) => (
              <article
                key={member.id}
                onMouseEnter={playHover}
                className={`group rounded-2xl overflow-hidden bg-surface-light border transition-all duration-300 hover:-translate-y-1 flex flex-col ${
                  member.isLead
                    ? 'border-brand shadow-neo'
                    : 'border-surface-ink/12 shadow-neo-sm'
                }`}
              >
                <div className="relative h-56 overflow-hidden bg-surface-warm">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  {member.badge && (
                    <span className="absolute top-3 left-3 py-0.5 px-2.5 rounded-full bg-accent text-surface-ink font-display font-bold text-[10px] tracking-wider uppercase shadow-sm">
                      {member.badge}
                    </span>
                  )}
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between bg-surface-light">
                  <div>
                    <h3 className="font-display font-bold text-brand text-sm leading-snug">
                      {member.name}
                    </h3>
                    <p className="text-xs text-surface-ink/75 leading-relaxed mt-1">
                      {member.role}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PERGUNTAS FREQUENTES (FAQ) & LOCALIZAÇÃO OFICIAL */}
      <section id="faq" className="scroll-mt-24 bg-surface-warm py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Coluna FAQ */}
          <div className="lg:col-span-7">
            <span className="inline-block px-3 py-1 rounded-full bg-brand/10 text-brand font-display font-semibold text-xs uppercase tracking-wider">
              Orientações de Uso
            </span>
            <h2 className="font-display font-bold text-brand text-3xl mt-2 mb-6 tracking-tight">
              Perguntas Frequentes
            </h2>

            <div className="space-y-3">
              {faq.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="bg-surface-light rounded-xl border border-surface-ink/12 shadow-sm overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        playClick();
                        setOpenFaq(isOpen ? null : idx);
                      }}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-display font-semibold text-sm sm:text-base text-surface-ink hover:bg-brand/5 transition-colors"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-brand shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-3 text-surface-ink/85 text-sm sm:text-base border-t border-surface-warm leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Coluna Localização e Contato Institucional */}
          <div className="lg:col-span-5">
            <div className="bg-surface-light rounded-2xl border border-surface-ink/12 shadow-neo overflow-hidden sticky top-28">
              <div className="relative h-44 overflow-hidden bg-brand-dark">
                <img
                  src={CAMPUS_IMG('ifes-serra-bloco8.jpg')}
                  alt="Entrada do Bloco 8 — Núcleo de Inovação do IFES Campus Serra"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/35 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between gap-2">
                  <div>
                    <span className="font-semibold text-accent text-xs uppercase tracking-wider">
                      Atendimento Presencial
                    </span>
                    <h3 className="font-display font-bold text-white text-lg mt-0.5">
                      Localização & Contato
                    </h3>
                  </div>
                  <MapPin className="w-5 h-5 text-accent shrink-0 mb-1" />
                </div>
              </div>

              <div className="p-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display font-bold uppercase text-xs text-brand">
                      Unidade & Sala
                    </p>
                    <p className="text-sm font-semibold text-surface-ink mt-0.5">
                      {about?.locationRoom || 'Bloco 8 · Térreo — IFES Campus Serra'}
                    </p>
                    <p className="text-xs text-surface-ink/70 mt-0.5">
                      {about?.address ||
                        'Rodovia ES-010, Km 6,5 — Manguinhos, Serra - ES, CEP 29173-087'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display font-bold uppercase text-xs text-brand">
                      Horário de Funcionamento
                    </p>
                    <p className="text-sm font-semibold text-surface-ink mt-0.5">
                      {about?.hours ||
                        'Segunda a Sexta · Consulte os turnos disponíveis na agenda'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display font-bold uppercase text-xs text-brand">
                      E-mail Institucional
                    </p>
                    <a
                      href={`mailto:${about?.email || 'labmaker.serra@ifes.edu.br'}`}
                      className="text-sm font-semibold text-brand hover:underline mt-0.5 inline-block"
                    >
                      {about?.email || 'labmaker.serra@ifes.edu.br'}
                    </a>
                  </div>
                </div>

                <div className="pt-2 grid grid-cols-2 gap-3">
                  <Link
                    to="/local"
                    onClick={playClick}
                    className="text-center py-3 px-4 rounded-xl bg-brand hover:bg-brand-dark text-white font-display font-semibold text-xs uppercase tracking-wider transition-all"
                  >
                    Mapa do Campus
                  </Link>
                  <Link
                    to="/equipamentos#agenda"
                    onClick={playClick}
                    className="text-center py-3 px-4 rounded-xl bg-accent hover:bg-accent-hover text-surface-ink font-display font-semibold text-xs uppercase tracking-wider transition-all"
                  >
                    Ver Agenda
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
