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

const DEFAULT_ABOUT_SLOTS: AboutImageSlot[] = [
  {
    id: 'slot-1',
    tag: 'INFRAESTRUTURA · BLOCO 8',
    title: 'Parque de Manufatura Aditiva e Prototipagem Rápida',
    caption:
      'Impressoras 3D FDM de pequeno, médio e grande porte e estações de resina de alta resolução para validação funcional de peças.',
    defaultUrl:
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
    spanClass: 'sm:col-span-2 h-56 sm:h-64',
  },
  {
    id: 'slot-2',
    tag: 'CIRCUITOS & EMBARCADOS',
    title: 'Confecção de PCIs e Instrumentação',
    caption: 'Fresagem de precisão em placas cobreadas, soldagem SMD e bancadas de teste.',
    defaultUrl:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80',
    spanClass: 'h-48 sm:h-52',
  },
  {
    id: 'slot-3',
    tag: 'CORTE & USINAGEM',
    title: 'Processamento a Laser CO2 e CNC',
    caption: 'Corte vetorial e gravação técnica em acrílico, MDF e polímeros de engenharia.',
    defaultUrl:
      'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=700&q=80',
    spanClass: 'h-48 sm:h-52',
  },
  {
    id: 'slot-4',
    tag: 'ENSINO, PESQUISA & EXTENSÃO',
    title: 'Ambiente Multiusuário e Transferência Tecnológica',
    caption:
      'Integração entre projetos acadêmicos, iniciação científica, formação docente e demandas do setor produtivo.',
    defaultUrl:
      'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1000&q=80',
    spanClass: 'sm:col-span-2 h-48 sm:h-52',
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

  // Carrossel contínuo suave que para no hover
  useEffect(() => {
    const track = carouselTrackRef.current;
    if (!track || machines.length === 0) return;

    let animId: number;
    const speed = 0.65;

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
      {/* 1. HERO INSTITUCIONAL — LABMAKER · IFES CAMPUS SERRA */}
      <section className="bg-royal-grid text-white py-16 sm:py-20 border-b-2 border-accent relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Coluna Esquerda: Apresentação Principal */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-body font-bold uppercase tracking-widest text-lime">
              <span>Programa de Extensão & Laboratório Multiusuário</span>
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[54px] uppercase tracking-tight leading-[1.08]">
              {about?.title || 'LABMAKER · IFES CAMPUS SERRA'}
            </h1>

            <p className="text-base sm:text-lg text-brand-light max-w-2xl leading-relaxed font-medium">
              Espaço institucional de prototipagem rápida, fabricação digital e sistemas embarcados
              do Instituto Federal do Espírito Santo — Campus Serra. Conectamos ensino, pesquisa
              aplicada e extensão tecnológica para transformar projetos acadêmicos e demandas reais
              em soluções funcionais.
            </p>

            {/* CTAs Principais */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                to={isAuthenticated ? '/aluno?aba=agendar' : '/acesso'}
                onClick={playClick}
                onMouseEnter={playHover}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-surface-ink font-display font-bold uppercase tracking-wider text-xs sm:text-sm shadow-neo-sm transition-all"
              >
                {isAuthenticated ? 'Agendar Equipamento' : 'Acessar / Cadastrar Conta'}
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </Link>

              <Link
                to="/projetos"
                onClick={playClick}
                onMouseEnter={playHover}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-dark/80 hover:bg-brand-dark text-white border border-white/25 font-display font-bold uppercase tracking-wider text-xs sm:text-sm transition-all"
              >
                Explorar Projetos & Arquivos
              </Link>
            </div>

            {/* Indicadores Rápidos */}
            <div className="pt-4 grid grid-cols-3 gap-4 border-t border-white/15 max-w-xl">
              <div>
                <p className="font-display font-bold text-xl sm:text-2xl text-accent">Bloco 8</p>
                <p className="text-xs text-brand-light mt-0.5">Térreo · Campus Serra</p>
              </div>
              <div>
                <p className="font-display font-bold text-xl sm:text-2xl text-lime">6+ Áreas</p>
                <p className="text-xs text-brand-light mt-0.5">3D, PCI, Laser, CNC e IoT</p>
              </div>
              <div>
                <p className="font-display font-bold text-xl sm:text-2xl text-white">Aberto</p>
                <p className="text-xs text-brand-light mt-0.5">Comunidade Interna e Externa</p>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Painel Técnico de Competências do Laboratório (substituindo o antigo mascote) */}
          <div className="lg:col-span-5">
            <div className="bg-arcade-bg/95 border border-white/15 rounded-2xl p-6 sm:p-7 shadow-neo-lg space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="text-[11px] font-body font-bold uppercase tracking-widest text-accent">
                    Capacidade Instalada
                  </span>
                  <h2 className="font-display font-bold text-white text-lg uppercase mt-0.5">
                    Frentes de Fabricação Digital
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-lime/15 border border-lime/40 text-lime text-xs font-body font-bold">
                  Operacional
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <div className="w-9 h-9 rounded-lg bg-brand text-accent flex items-center justify-center">
                    <Printer className="w-4 h-4" />
                  </div>
                  <p className="font-display font-bold text-xs uppercase text-white">
                    Manufatura Aditiva
                  </p>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    Impressoras FDM (PLA, PETG, ABS, TPU) e SLA em resina de alta precisão.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <div className="w-9 h-9 rounded-lg bg-brand text-lime flex items-center justify-center">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <p className="font-display font-bold text-xs uppercase text-white">
                    Prototipagem de PCIs
                  </p>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    Fresagem automatizada de placas cobreadas, furação e retrabalho SMD.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <div className="w-9 h-9 rounded-lg bg-brand text-accent flex items-center justify-center">
                    <Flame className="w-4 h-4" />
                  </div>
                  <p className="font-display font-bold text-xs uppercase text-white">
                    Corte Laser & CNC
                  </p>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    Usinagem subtrativa e corte vetorial em acrílico, MDF e polímeros.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <div className="w-9 h-9 rounded-lg bg-brand text-arcade-cyan flex items-center justify-center">
                    <Compass className="w-4 h-4" />
                  </div>
                  <p className="font-display font-bold text-xs uppercase text-white">
                    Scanner 3D & IoT
                  </p>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    Digitalização tridimensional para engenharia reversa, robótica e embarcados.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SEÇÃO SOBRE O LABMAKER — INFORMATIVA, INSTITUCIONAL E COM SLOTS HARMÔNICOS */}
      <section
        id="sobre"
        className="scroll-mt-20 bg-lbmk-cover py-20 border-b border-surface-ink/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
          {/* Cabeçalho Institucional da Seção Sobre */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <span className="inline-block px-3 py-1 rounded-md bg-brand text-white font-display font-bold text-[11px] uppercase tracking-widest">
                Sobre o Laboratório
              </span>
              <h2 className="font-display font-bold text-brand text-3xl sm:text-4xl uppercase tracking-tight leading-tight">
                Inovação Aberta, Ensino Prático e Desenvolvimento Tecnológico
              </h2>
              <p className="text-surface-ink text-base sm:text-lg leading-relaxed">
                Estruturado no térreo do Bloco 8 do <strong>IFES Campus Serra</strong>, o LabMaker
                atua como um programa de extensão e laboratório multiusuário onde estudantes,
                pesquisadores, servidores e parceiros externos transformam projetos digitais em
                protótipos físicos por meio da metodologia <em>learning by doing</em> (aprender
                fazendo).
              </p>
              <p className="text-surface-ink/85 text-sm sm:text-base leading-relaxed">
                Ao reunir manufatura aditiva (impressão 3D FDM e SLA), manufatura subtrativa
                (fresagem de circuitos impressos e usinagem CNC), corte a laser CO2 e
                instrumentação eletrônica em um único ambiente colaborativo, o espaço reduz o tempo
                entre a concepção de uma ideia e a validação experimental em bancada — fortalecendo
                a autonomia técnica dos estudantes e a transferência de tecnologia para a região.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                'Prototipagem Rápida',
                'Fabricação Digital',
                'Sistemas Embarcados',
                'Engenharia Reversa',
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 rounded-lg bg-surface-light text-brand border border-brand/20 font-body font-bold text-xs uppercase tracking-wider shadow-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Os 3 Eixos Institucionais: Ensino, Pesquisa e Extensão */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface-light rounded-2xl border border-surface-ink/15 shadow-neo p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-brand text-base uppercase">
                1. Ensino & Metodologias Ativas
              </h3>
              <p className="text-sm sm:text-base text-surface-ink/85 leading-relaxed">
                Atua como extensão direta das salas de aula nos cursos técnicos, de graduação e
                pós-graduação, viabilizando projetos integradores, maquetes funcionais, materiais
                didáticos táteis e Trabalhos de Conclusão de Curso (TCC).
              </p>
            </div>

            <div className="bg-surface-light rounded-2xl border border-surface-ink/15 shadow-neo p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center">
                <Microscope className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-brand text-base uppercase">
                2. Pesquisa Aplicada & Inovação
              </h3>
              <p className="text-sm sm:text-base text-surface-ink/85 leading-relaxed">
                Oferece suporte laboratorial a grupos de pesquisa e bolsistas de Iniciação
                Científica e Tecnológica na construção de instrumentação customizada, robótica,
                dispositivos de Internet das Coisas (IoT) e provas de conceito.
              </p>
            </div>

            <div className="bg-surface-light rounded-2xl border border-surface-ink/15 shadow-neo p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-brand text-base uppercase">
                3. Extensão & Comunidade
              </h3>
              <p className="text-sm sm:text-base text-surface-ink/85 leading-relaxed">
                Promove capacitações em tecnologias da Indústria 4.0 para professores e alunos da
                rede pública, desenvolvimento de tecnologias assistivas e cooperação técnica com
                empresas, incubadoras e empreendedores locais.
              </p>
            </div>
          </div>

          {/* Grid Principal: Fluxo de Trabalho + Setores (5 cols) & Mosaico Harmônico de Imagens (7 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Coluna Esquerda: Como funciona um projeto no LabMaker */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="bg-surface-light rounded-2xl border border-surface-ink/15 shadow-neo p-6 space-y-4 flex-1">
                <div className="flex items-center gap-2.5 border-b border-gray-100 pb-3">
                  <Wrench className="w-5 h-5 text-brand" />
                  <h3 className="font-display font-bold text-brand text-base uppercase">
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
                        <h4 className="font-body font-bold text-base text-surface-ink">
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

              <div className="bg-brand text-white rounded-2xl p-6 shadow-neo space-y-3">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-accent" />
                  <h4 className="font-display font-bold text-xs uppercase tracking-wider text-accent">
                    Guia Rápido de Materiais & Processos
                  </h4>
                </div>
                <p className="text-sm text-brand-light leading-relaxed">
                  Escolher o processo correto economiza tempo e garante resistência ao protótipo:
                  use <strong className="text-white">PLA</strong> para modelos conceituais rápidos,{' '}
                  <strong className="text-white">PETG ou ABS</strong> para peças mecânicas sob
                  esforço térmico/estrutural, <strong className="text-white">TPU</strong> para
                  componentes flexíveis, <strong className="text-white">Resina SLA</strong> para
                  detalhes submilimétricos e{' '}
                  <strong className="text-white">MDF/Acrílico a Laser</strong> para gabinetes e
                  estruturas planas com encaixe de precisão.
                </p>
              </div>
            </div>

            {/* Coluna Direita: Mosaico Harmônico de 4 Slots de Imagens */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {DEFAULT_ABOUT_SLOTS.map((slot) => {
                const imgSrc = customSlotImages[slot.id] || slot.defaultUrl;
                return (
                  <div
                    key={slot.id}
                    onMouseEnter={playHover}
                    className={`group relative rounded-2xl overflow-hidden border border-surface-ink/20 shadow-neo bg-arcade-bg flex flex-col justify-between p-5 ${slot.spanClass}`}
                  >
                    <img
                      src={imgSrc}
                      alt={slot.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E1A]/95 via-[#0A0E1A]/40 to-transparent" />

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-brand/90 text-white font-body font-bold text-[11px] uppercase tracking-wider">
                        {slot.tag}
                      </span>

                      <label
                        title="Substituir imagem deste slot"
                        className="opacity-0 group-hover:opacity-100 focus-within:opacity-100 px-2.5 py-1 rounded-md bg-white/95 hover:bg-accent text-surface-ink font-body font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer transition-all"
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
                      <p className="text-xs sm:text-sm text-gray-200 leading-snug max-w-xl">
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

      {/* 3. CATÁLOGO DE SERVIÇOS + CARROSSEL SPOTLIGHT DE RECURSOS DISPONÍVEIS */}
      <section className="bg-scanlines-light py-20 border-b border-surface-ink/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-20">
          {/* Bloco Catálogo de Serviços */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="font-body font-bold text-brand text-xs tracking-[0.2em] uppercase">
                Serviços Técnicos Oferecidos
              </p>
              <h2 className="font-display font-bold text-brand text-3xl sm:text-4xl uppercase tracking-tight mt-1.5">
                Catálogo de Serviços
              </h2>
              <p className="text-surface-ink/75 text-base mt-2">
                Apoio técnico especializado desde a preparação do arquivo digital até a confecção
                física do protótipo.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {services.map((srv) => (
                <div
                  key={srv.id}
                  onMouseEnter={playHover}
                  className="card-scanlines-white rounded-2xl border border-surface-ink/15 shadow-neo p-7 flex flex-col justify-between hover:-translate-y-1 transition-transform"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center mb-5">
                      {renderServiceIcon(srv.icon)}
                    </div>
                    <h3 className="font-display font-bold text-brand text-base uppercase tracking-wide">
                      {srv.title}
                    </h3>
                    <p className="text-surface-ink/80 text-base mt-2.5 leading-relaxed">
                      {srv.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bloco Carrossel Contínuo Spotlight — RECURSOS DISPONÍVEIS */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => {
              setIsPaused(false);
              setHoveredCardKey(null);
            }}
            className="relative"
          >
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-body font-bold text-brand text-xs tracking-[0.2em] uppercase">
                  Infraestrutura de Bancada
                </p>
                <h2 className="font-display font-bold text-brand text-3xl sm:text-4xl uppercase tracking-tight mt-1">
                  Recursos Disponíveis
                </h2>
                <p className="text-surface-ink/75 text-base mt-1">
                  Aproxime o cursor para pausar a rolagem automática e iluminar as especificações
                  de cada equipamento.
                </p>
              </div>
              <span
                className={`self-start sm:self-auto px-3.5 py-1.5 rounded-lg border font-body font-bold text-xs uppercase tracking-wider transition-colors ${
                  isPaused
                    ? 'bg-accent text-surface-ink border-surface-ink/30'
                    : 'bg-surface-light text-brand border-brand/20'
                }`}
              >
                {isPaused ? 'Carrossel Pausado' : 'Rolagem Automática'}
              </span>
            </div>

            <div className="relative flex items-center">
              <button
                type="button"
                onClick={handlePrevCarousel}
                aria-label="Recurso anterior"
                className="absolute -left-2 sm:-left-4 z-30 w-10 h-10 rounded-lg bg-accent hover:bg-accent-hover text-surface-ink border border-surface-ink/30 shadow-neo-sm flex items-center justify-center transition-all"
              >
                <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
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
                      className={`group relative shrink-0 w-[300px] sm:w-[350px] h-[380px] sm:h-[400px] rounded-2xl overflow-hidden border-2 bg-arcade-bg flex flex-col justify-end p-6 cursor-pointer transition-all duration-300 ${
                        isLit
                          ? 'border-accent shadow-[0_0_28px_rgba(253,186,90,0.45)] -translate-y-1.5 scale-[1.01] brightness-105 z-20'
                          : 'border-surface-ink/40 shadow-neo brightness-[0.55] saturate-75'
                      }`}
                    >
                      <img
                        src={mac.image_url}
                        alt={mac.name}
                        className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
                          isLit
                            ? 'opacity-100 scale-105 brightness-105 saturate-105'
                            : 'opacity-35 scale-100 brightness-50'
                        }`}
                      />

                      <div
                        className={`absolute inset-0 transition-opacity duration-300 ${
                          isLit
                            ? 'bg-gradient-to-t from-[#060913]/95 via-[#060913]/40 to-transparent opacity-95'
                            : 'bg-gradient-to-t from-[#03050A] via-[#050811]/85 to-[#050811]/70 opacity-100'
                        }`}
                      />

                      {isLit && (
                        <div className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-56 h-28 rounded-full bg-accent/25 blur-2xl" />
                      )}

                      <div className="absolute top-4 right-4 z-10">
                        <span
                          className={`px-2.5 py-1 rounded-md font-body font-bold text-xs uppercase ${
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
                      </div>

                      <div className="relative z-10 space-y-2.5">
                        <div
                          className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all duration-300 ${
                            isLit
                              ? 'bg-accent text-surface-ink border-white scale-105'
                              : 'bg-brand text-white border-accent/60'
                          }`}
                        >
                          {renderMachineIcon(mac.icon_type)}
                        </div>

                        <h3
                          className={`font-display font-bold text-base uppercase tracking-wide transition-colors ${
                            isLit ? 'text-white' : 'text-accent'
                          }`}
                        >
                          {mac.name}
                        </h3>

                        <p
                          className={`text-sm leading-snug transition-colors ${
                            isLit ? 'text-white' : 'text-gray-300'
                          }`}
                        >
                          {mac.short_desc}
                        </p>

                        <p
                          className={`text-xs font-mono pt-1 transition-all duration-300 ${
                            isLit ? 'text-lime opacity-100' : 'text-arcade-cyan/70 opacity-75'
                          }`}
                        >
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
                className="absolute -right-2 sm:-right-4 z-30 w-10 h-10 rounded-lg bg-accent hover:bg-accent-hover text-surface-ink border border-surface-ink/30 shadow-neo-sm flex items-center justify-center transition-all"
              >
                <ChevronRight className="w-5 h-5 stroke-[2.5]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. QUEM PODE USAR NOSSO ESPAÇO? */}
      <section className="bg-royal-dots text-white py-20 border-b-2 border-accent">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="font-body font-bold text-accent text-xs tracking-[0.22em] uppercase">
              Modalidades de Acesso
            </p>
            <h2 className="font-display font-bold text-white text-3xl sm:text-4xl uppercase tracking-tight mt-2">
              Quem Pode Utilizar o LabMaker?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <div className="rounded-2xl bg-brand-dark/65 border border-white/20 p-8 shadow-lg backdrop-blur-sm space-y-3">
              <div className="w-11 h-11 rounded-xl bg-accent text-surface-ink flex items-center justify-center">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-white text-xl uppercase tracking-wide">
                Estudantes e Servidores do IFES
              </h3>
              <p className="text-brand-light text-base leading-relaxed">
                Acesso completo mediante cadastro institucional para reserva de equipamentos, uso
                das bancadas de eletrônica, solicitação de empréstimo de kits embarcados e execução
                de projetos de ensino, pesquisa ou extensão.
              </p>
              <ul className="space-y-1.5 pt-2 text-sm text-white/90">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-lime shrink-0" />
                  <span>Reserva online de máquinas e bancadas</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-lime shrink-0" />
                  <span>Empréstimo de ferramentas e kits microcontrolados</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-brand-dark/65 border border-white/20 p-8 shadow-lg backdrop-blur-sm space-y-3">
              <div className="w-11 h-11 rounded-xl bg-lime text-surface-ink flex items-center justify-center">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-white text-xl uppercase tracking-wide">
                Comunidade Externa, Escolas e Empresas
              </h3>
              <p className="text-brand-light text-base leading-relaxed">
                Escolas públicas, startups, incubadas e profissionais externos podem agendar visitas
                técnicas, propor projetos de extensão cooperados ou validar protótipos junto à
                coordenação do laboratório.
              </p>
              <ul className="space-y-1.5 pt-2 text-sm text-white/90">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                  <span>Visitas guiadas e oficinas de capacitação tecnológica</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                  <span>Parcerias institucionais de pesquisa e prototipagem</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. EQUIPE COORDENADORA E PESQUISADORES */}
      <section id="equipe" className="scroll-mt-20 bg-arcade-bg text-white py-20 border-b-2 border-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="font-body font-bold text-arcade-cyan text-xs tracking-[0.2em] uppercase">
              Corpo Docente & Gestão Técnica
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase tracking-tight mt-1.5">
              Nossa <span className="text-arcade-cyan">Equipe</span> no Campus Serra
            </h2>
            <p className="text-gray-400 text-base mt-2.5 max-w-2xl mx-auto">
              Docentes e pesquisadores dedicados à orientação de projetos, manutenção da
              infraestrutura e fomento à inovação tecnológica.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {team.map((member) => (
              <article
                key={member.id}
                onMouseEnter={playHover}
                className={`group relative h-[360px] rounded-2xl overflow-hidden flex flex-col justify-end p-5 transition-transform duration-300 hover:-translate-y-1 ${
                  member.isLead
                    ? 'border-2 border-accent shadow-neo-yellow'
                    : 'border border-white/15 bg-[#121829]'
                }`}
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070A12] via-[#070A12]/65 to-transparent" />

                <div className="relative z-10 space-y-1.5">
                  {member.badge && (
                    <span className="inline-block py-0.5 px-2.5 rounded bg-accent text-surface-ink font-display font-bold text-[10px] tracking-wider uppercase">
                      {member.badge}
                    </span>
                  )}
                  <h3 className="font-display font-bold text-white text-sm leading-snug uppercase">
                    {member.name}
                  </h3>
                  <p className="text-xs text-gray-300 leading-snug">{member.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PERGUNTAS FREQUENTES (FAQ) & LOCALIZAÇÃO OFICIAL */}
      <section id="faq" className="scroll-mt-20 bg-scanlines-light py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Coluna FAQ */}
          <div className="lg:col-span-7">
            <p className="font-body font-bold text-brand text-xs uppercase tracking-[0.2em]">
              Orientações de Uso
            </p>
            <h2 className="font-display font-bold text-brand text-3xl uppercase mt-1 mb-6">
              Perguntas Frequentes
            </h2>

            <div className="space-y-3">
              {faq.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="bg-surface-light rounded-xl border border-surface-ink/15 shadow-sm overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        playClick();
                        setOpenFaq(isOpen ? null : idx);
                      }}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-body font-bold text-base sm:text-lg text-surface-ink hover:bg-brand/5 transition-colors"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-brand shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-2 text-surface-ink/80 text-sm sm:text-base border-t border-gray-100 leading-relaxed">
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
            <div className="bg-surface-light rounded-2xl border border-surface-ink/15 shadow-neo overflow-hidden">
              <div className="bg-brand px-6 py-5 border-b-2 border-accent flex items-center justify-between">
                <div>
                  <span className="font-body font-bold text-accent text-xs uppercase tracking-widest">
                    Atendimento Presencial
                  </span>
                  <h3 className="font-display font-bold text-white text-lg uppercase mt-0.5">
                    Localização & Contato
                  </h3>
                </div>
                <MapPin className="w-6 h-6 text-accent" />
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
                    className="text-center py-3 px-4 rounded-xl bg-brand hover:bg-brand-dark text-white font-display font-bold uppercase text-xs tracking-wider transition-all"
                  >
                    Mapa do Campus
                  </Link>
                  <Link
                    to="/equipamentos#agenda"
                    onClick={playClick}
                    className="text-center py-3 px-4 rounded-xl bg-accent hover:bg-accent-hover text-surface-ink font-display font-bold uppercase text-xs tracking-wider transition-all"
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
