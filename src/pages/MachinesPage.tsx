import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowUpRight,
  Box,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cog,
  Cpu,
  Droplet,
  FileCode2,
  Flame,
  Layers,
  ListChecks,
  Lock,
  Printer,
  ScanLine,
  ShieldAlert,
  ShieldCheck,
  Users,
  Wrench,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Machine } from '../types';
import { InfoModal } from '../components/ui/InfoModal';
import {
  buildEnrichedServices,
  EnrichedService,
  getEquipmentDetail,
  LAB_OVERVIEW_PILLARS,
} from '../data/equipmentCatalog';

export const MachinesPage: React.FC = () => {
  const { data, user, playClick, playHover } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const machines = data?.machines || [];
  const bookings = data?.bookings || [];
  const baseServices = data?.siteContent?.services || [];

  const enrichedServices = useMemo(
    () => buildEnrichedServices(baseServices),
    [baseServices]
  );

  const categories = useMemo(
    () => ['Todos', ...Array.from(new Set(machines.map((m) => m.category)))],
    [machines]
  );

  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [selectedMachine, setSelectedMachine] = useState<Machine | null>(null);
  const [selectedService, setSelectedService] = useState<EnrichedService | null>(null);
  const [isSchedulingOpen, setIsSchedulingOpen] = useState<boolean>(
    () => location.hash === '#agenda'
  );

  useEffect(() => {
    if (location.hash === '#agenda') {
      setIsSchedulingOpen(true);
    }
  }, [location.hash]);

  const filteredMachines = useMemo(() => {
    if (selectedCategory === 'Todos') return machines;
    return machines.filter((mac) => mac.category === selectedCategory);
  }, [machines, selectedCategory]);

  const selectedMachineDetail = useMemo(
    () => (selectedMachine ? getEquipmentDetail(selectedMachine) : null),
    [selectedMachine]
  );

  const goToScheduling = (tipo: 'equipamento' | 'laboratorio') => {
    playClick();
    setSelectedMachine(null);
    setSelectedService(null);
    const target = `/aluno?aba=agendar&tipo=${tipo}`;
    if (user.role === 'VISITANTE') {
      navigate(`/acesso?redirect=${encodeURIComponent(target)}`);
    } else {
      navigate(target);
    }
  };

  const renderMachineIcon = (iconType: string, className = 'w-5 h-5') => {
    switch (iconType) {
      case 'cpu':
        return <Cpu className={className} />;
      case 'printer':
        return <Printer className={className} />;
      case 'cog':
        return <Cog className={className} />;
      case 'droplet':
        return <Droplet className={className} />;
      case 'flame':
        return <Flame className={className} />;
      default:
        return <Zap className={className} />;
    }
  };

  const renderServiceIcon = (icon: EnrichedService['icon'], className = 'w-6 h-6') => {
    switch (icon) {
      case 'cube':
        return <Box className={className} />;
      case 'bolt':
        return <Zap className={className} />;
      case 'flame':
        return <Flame className={className} />;
      case 'cog':
        return <Cog className={className} />;
      case 'scan':
        return <ScanLine className={className} />;
      default:
        return <Cpu className={className} />;
    }
  };

  const renderStatusBadge = (status: Machine['status']) => {
    const label =
      status === 'DISPONIVEL'
        ? 'Disponível'
        : status === 'EM_USO'
        ? 'Em uso'
        : 'Manutenção';

    const styleClass =
      status === 'DISPONIVEL'
        ? 'bg-lime text-surface-ink border-surface-ink/20'
        : status === 'EM_USO'
        ? 'bg-accent text-surface-ink border-surface-ink/20'
        : 'bg-red-600 text-white border-red-700';

    return (
      <span
        className={`inline-flex items-center px-2.5 py-1 rounded-full border font-body font-bold text-[11px] uppercase tracking-wide ${styleClass}`}
      >
        {label}
      </span>
    );
  };

  const scrollToSection = (id: string) => {
    playClick();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="flex-1 bg-scanlines-light pb-16">
      {/* Banner Institucional */}
      <section className="bg-royal-grid text-white py-14 border-b-2 border-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8">
          <div className="max-w-3xl space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/25 font-body font-bold text-xs text-accent uppercase tracking-widest">
              Parque Tecnológico · Bloco 8 · IFES Campus Serra
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-5xl uppercase tracking-tight">
              Equipamentos & Serviços Técnicos
            </h1>
            <p className="text-brand-light text-base sm:text-lg leading-relaxed">
              Explore em detalhes a infraestrutura de manufatura aditiva, usinagem CNC, corte a
              laser CO₂, fabricação de placas de circuito impresso, digitalização 3D e bancadas de
              eletrônica disponíveis para projetos de ensino, pesquisa aplicada e extensão.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('maquinas')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 font-display font-semibold text-xs uppercase tracking-wider transition-colors"
            >
              <Wrench className="w-4 h-4 text-accent" />
              Explorar Equipamentos ({machines.length})
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('servicos')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-brand-light hover:text-white border border-white/20 font-display font-semibold text-xs uppercase tracking-wider transition-colors"
            >
              <Layers className="w-4 h-4 text-lime" />
              Catálogo de Serviços ({enrichedServices.length})
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-16">
        {/* Bloco Editorial Introdutório */}
        <section
          aria-label="Visão geral da infraestrutura do laboratório"
          className="bg-surface-light rounded-2xl border border-surface-ink/15 shadow-neo-sm p-6 sm:p-8 space-y-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-brand/10 text-brand font-display font-semibold text-xs uppercase tracking-wider">
                Guia de Infraestrutura
              </span>
              <h2 className="font-display font-bold text-brand text-2xl sm:text-3xl tracking-tight">
                Como escolher o equipamento e o serviço ideais para o seu projeto
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-3 text-sm sm:text-base text-surface-ink/85 leading-relaxed">
              <p>
                Cada processo de fabricação digital possui vantagens próprias de precisão,
                resistência mecânica, acabamento superficial e tempo de execução. Antes de preparar
                seus arquivos CAD, vetores 2D ou projetos eletrônicos, consulte as fichas técnicas
                abaixo para comparar áreas úteis, materiais compatíveis, tolerâncias e normas de
                segurança.
              </p>
              <p>
                Clique em qualquer cartão de <strong>equipamento</strong> ou{' '}
                <strong>serviço</strong> para abrir o painel informativo completo com parâmetros de
                operação, softwares recomendados, formatos de arquivo e passo a passo de preparação.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2 border-t border-surface-ink/10">
            {LAB_OVERVIEW_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-xl bg-surface-warm/60 border border-surface-ink/10 p-5 space-y-2"
              >
                <p className="font-body font-bold text-[11px] uppercase tracking-widest text-brand">
                  {pillar.subtitle}
                </p>
                <h3 className="font-display font-bold text-base text-surface-ink">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-surface-ink/80 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 1. Grade Completa de Máquinas & Bancadas */}
        <section id="maquinas" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-3xl space-y-1.5">
              <p className="font-body font-bold text-brand text-xs uppercase tracking-[0.2em]">
                Infraestrutura de Bancada
              </p>
              <h2 className="font-display font-bold text-brand text-2xl sm:text-4xl uppercase tracking-tight">
                Equipamentos & Estações de Prototipagem
              </h2>
              <p className="text-sm sm:text-base text-surface-ink/80 leading-relaxed">
                Clique em qualquer equipamento abaixo para abrir o pop-up com especificações
                técnicas, materiais compatíveis e proibidos, formatos aceitos e regras de segurança.
              </p>
            </div>

            <span className="self-start lg:self-auto px-3.5 py-1.5 rounded-xl bg-surface-light border border-surface-ink/15 text-xs font-body font-bold text-brand">
              {filteredMachines.length}{' '}
              {filteredMachines.length === 1 ? 'equipamento exibido' : 'equipamentos exibidos'}
            </span>
          </div>

          {/* Filtros por categoria */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoria">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    playClick();
                    setSelectedCategory(cat);
                  }}
                  className={`px-3.5 py-2 rounded-xl font-body font-bold text-xs uppercase tracking-wide border transition-all ${
                    isActive
                      ? 'bg-brand text-white border-brand shadow-neo-sm'
                      : 'bg-surface-light text-surface-ink border-surface-ink/15 hover:border-brand hover:text-brand'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMachines.map((mac) => {
              const detail = getEquipmentDetail(mac);

              return (
                <button
                  key={mac.id}
                  type="button"
                  onClick={() => {
                    playClick();
                    setSelectedMachine(mac);
                  }}
                  onMouseEnter={playHover}
                  className="group bg-surface-light rounded-2xl border border-surface-ink/15 shadow-neo hover:border-brand hover:shadow-neo-lg hover:-translate-y-1 transition-all flex flex-col overflow-hidden text-left"
                >
                  <div className="relative h-48 w-full bg-brand-dark overflow-hidden border-b border-surface-ink/10">
                    <img
                      src={mac.image_url}
                      alt={mac.name}
                      className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/30 to-transparent" />

                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-brand-dark/85 border border-white/25 text-brand-light font-mono text-xs font-semibold">
                        {mac.code}
                      </span>
                      {renderStatusBadge(mac.status)}
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-brand border border-accent text-white flex items-center justify-center shrink-0 shadow-neo-sm">
                        {renderMachineIcon(mac.icon_type, 'w-4 h-4')}
                      </div>
                      <span className="text-xs font-body font-semibold text-brand-light truncate">
                        {mac.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4 w-full">
                    <div className="space-y-2.5">
                      <h3 className="font-display font-bold text-brand text-lg uppercase tracking-tight group-hover:text-brand-dark">
                        {mac.name}
                      </h3>
                      <p className="text-sm text-surface-ink/85 leading-relaxed">
                        {detail.cardSummary}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {detail.cardHighlights.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-lg bg-surface-warm/75 border border-surface-ink/10 font-mono text-[11px] font-semibold text-surface-ink"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-surface-ink/10 flex items-center justify-between text-xs font-display font-bold uppercase tracking-wider text-brand">
                      <span>Ver ficha técnica completa</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 2. Catálogo de Serviços Técnicos */}
        <section id="servicos" className="scroll-mt-24 space-y-6">
          <div className="max-w-3xl space-y-1.5">
            <p className="font-body font-bold text-brand text-xs uppercase tracking-[0.2em]">
              Atendimento Especializado
            </p>
            <h2 className="font-display font-bold text-brand text-2xl sm:text-4xl uppercase tracking-tight">
              Catálogo de Serviços Técnicos
            </h2>
            <p className="text-sm sm:text-base text-surface-ink/80 leading-relaxed">
              Além do parque de máquinas, o LabMaker oferece apoio técnico em todo o ciclo de
              prototipagem. Clique em um serviço para visualizar etapas do atendimento, entregáveis,
              requisitos de arquivo e equipamentos vinculados.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrichedServices.map((srv) => (
              <button
                key={srv.id}
                type="button"
                onClick={() => {
                  playClick();
                  setSelectedService(srv);
                }}
                onMouseEnter={playHover}
                className="group bg-surface-light rounded-2xl border border-surface-ink/15 shadow-neo hover:border-brand hover:shadow-neo-lg hover:-translate-y-1 transition-all p-6 flex flex-col justify-between text-left space-y-5"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-12 h-12 rounded-xl bg-brand/10 text-brand group-hover:bg-brand group-hover:text-white flex items-center justify-center transition-colors">
                      {renderServiceIcon(srv.icon)}
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-surface-warm/80 border border-surface-ink/10 font-body font-bold text-[11px] text-brand uppercase tracking-wide">
                      {srv.categoryTag}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-brand text-base sm:text-lg uppercase tracking-tight">
                      {srv.title}
                    </h3>
                    <p className="text-xs font-semibold text-surface-ink/65 mt-0.5">
                      {srv.modality}
                    </p>
                  </div>

                  <p className="text-sm text-surface-ink/85 leading-relaxed">
                    {srv.cardDescription}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {srv.cardHighlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="px-2.5 py-1 rounded-lg bg-brand/5 border border-brand/15 font-body font-semibold text-[11px] text-brand"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-surface-ink/10 w-full flex items-center justify-between text-xs font-display font-bold uppercase tracking-wider text-brand">
                  <span>Ver detalhes do serviço</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 3. Painel Discreto e Recolhível de Agenda e Agendamento */}
        <section
          id="agenda"
          className="scroll-mt-24 bg-surface-light rounded-2xl border border-surface-ink/15 shadow-sm overflow-hidden"
        >
          <button
            type="button"
            onClick={() => {
              playClick();
              setIsSchedulingOpen((prev) => !prev);
            }}
            aria-expanded={isSchedulingOpen}
            className="w-full px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left hover:bg-surface-warm/50 transition-colors"
          >
            <div className="flex items-start sm:items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display font-bold text-base sm:text-lg text-brand">
                  Precisa agendar um equipamento ou consultar a agenda do laboratório?
                </h2>
                <p className="text-xs sm:text-sm text-surface-ink/70 mt-0.5">
                  Consulte os horários já reservados no Bloco 8 ou acesse o formulário de reserva
                  para comunidade interna.
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 self-start sm:self-center px-3 py-1.5 rounded-lg border border-brand/20 bg-brand/5 text-brand font-display font-semibold text-xs shrink-0">
              <span>{isSchedulingOpen ? 'Recolher agenda' : 'Mostrar opções de agendamento'}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  isSchedulingOpen ? 'rotate-180' : ''
                }`}
              />
            </span>
          </button>

          {isSchedulingOpen && (
            <div className="border-t border-surface-ink/10 p-6 space-y-6 bg-surface-warm/25">
              {/* Faixa discreta de acesso ao agendamento */}
              <div className="rounded-xl bg-surface-light border border-surface-ink/15 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-display font-bold text-sm text-brand uppercase">
                      Solicitação de Horário & Bancada
                    </span>
                    {user.role === 'VISITANTE' && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-warm border border-surface-ink/15 text-surface-ink/80 font-body font-semibold text-[11px]">
                        <Lock className="w-3 h-3" /> Requer login / check-in
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-surface-ink/75">
                    {user.role === 'VISITANTE'
                      ? 'Visitantes podem consultar a ocupação abaixo em modo leitura. Para reservar máquina ou serviço técnico, faça login ou check-in.'
                      : 'Escolha se deseja reservar uma máquina específica ou uma bancada multiusuário para acompanhamento de serviço.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => goToScheduling('equipamento')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand hover:bg-brand-dark text-white font-display font-semibold text-xs uppercase tracking-wider transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    Agendar equipamento
                  </button>
                  <button
                    type="button"
                    onClick={() => goToScheduling('laboratorio')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface-light hover:bg-surface-warm text-brand border border-brand/25 font-display font-semibold text-xs uppercase tracking-wider transition-colors"
                  >
                    <Wrench className="w-3.5 h-3.5" />
                    Agendar serviço / bancada
                  </button>
                </div>
              </div>

              {/* Tabela de ocupação */}
              <div className="bg-surface-light rounded-xl border border-surface-ink/15 overflow-hidden">
                <div className="px-5 py-3.5 border-b border-surface-ink/10 flex items-center justify-between">
                  <span className="font-display font-bold text-xs uppercase tracking-wider text-brand">
                    Agenda Atual de Ocupação
                  </span>
                  <span className="text-xs text-surface-ink/65 font-body font-semibold">
                    {bookings.length} registros
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-surface-ink/15 bg-surface-warm/40 font-display font-bold text-xs uppercase text-brand">
                        <th className="py-3 px-4">Data</th>
                        <th className="py-3 px-4">Horário</th>
                        <th className="py-3 px-4">Equipamento</th>
                        <th className="py-3 px-4">Responsável</th>
                        <th className="py-3 px-4">Finalidade</th>
                        <th className="py-3 px-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-ink/10 text-sm">
                      {bookings.map((b) => (
                        <tr key={b.id} className="hover:bg-surface-warm/35 transition-colors">
                          <td className="py-3 px-4 font-mono font-semibold text-surface-ink whitespace-nowrap">
                            {b.date}
                          </td>
                          <td className="py-3 px-4 font-mono text-brand font-semibold whitespace-nowrap">
                            {b.time_slot}
                          </td>
                          <td className="py-3 px-4 font-display font-bold uppercase text-surface-ink">
                            {b.machine_name}
                          </td>
                          <td className="py-3 px-4 text-surface-ink/90">{b.user_name}</td>
                          <td className="py-3 px-4 text-surface-ink/75">{b.purpose}</td>
                          <td className="py-3 px-4">
                            <span
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-body font-bold text-[11px] uppercase ${
                                b.status === 'APROVADO'
                                  ? 'bg-lime text-surface-ink'
                                  : b.status === 'BLOQUEADO'
                                  ? 'bg-red-600 text-white'
                                  : 'bg-accent text-surface-ink'
                              }`}
                            >
                              {b.status === 'APROVADO' && <CheckCircle2 className="w-3 h-3" />}
                              {b.status === 'PENDENTE' && <Clock className="w-3 h-3" />}
                              {b.status === 'BLOQUEADO' && <ShieldAlert className="w-3 h-3" />}
                              {b.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Pop-up Informativo de Equipamento */}
      <InfoModal
        isOpen={Boolean(selectedMachine && selectedMachineDetail)}
        onClose={() => setSelectedMachine(null)}
        title={selectedMachine?.name || ''}
        subtitle={selectedMachineDetail?.tagline}
        badge={selectedMachine?.category}
        statusBadge={selectedMachine ? renderStatusBadge(selectedMachine.status) : undefined}
        headerMedia={
          selectedMachine
            ? {
                imageUrl: selectedMachine.image_url,
                alt: selectedMachine.name,
                code: selectedMachine.code,
              }
            : undefined
        }
        footer={
          <>
            <button
              type="button"
              onClick={() => goToScheduling('equipamento')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-brand/25 text-brand hover:bg-brand/5 font-display font-semibold text-xs transition-colors"
            >
              <Calendar className="w-3.5 h-3.5" />
              Precisa usar este equipamento? Ir para agendamento
            </button>
            <button
              type="button"
              onClick={() => {
                playClick();
                setSelectedMachine(null);
              }}
              className="px-5 py-2 rounded-xl bg-brand hover:bg-brand-dark text-white font-display font-semibold text-xs uppercase tracking-wider transition-colors self-end sm:self-auto"
            >
              Fechar
            </button>
          </>
        }
      >
        {selectedMachine && selectedMachineDetail && (
          <>
            {/* Visão Geral */}
            <div className="space-y-3">
              <h3 className="font-display font-bold text-brand text-sm uppercase tracking-wider">
                Como funciona & O que você pode produzir
              </h3>
              {selectedMachineDetail.overviewParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-sm text-surface-ink/85 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Especificações Técnicas */}
            <div className="space-y-3">
              <h3 className="font-display font-bold text-brand text-sm uppercase tracking-wider">
                Especificações Técnicas de Operação
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedMachineDetail.technicalSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="p-3.5 rounded-xl bg-surface-warm/65 border border-surface-ink/10"
                  >
                    <p className="text-xs font-medium text-surface-ink/65">{spec.label}</p>
                    <p className="font-display font-bold text-sm text-brand mt-0.5">{spec.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Materiais Compatíveis */}
            <div className="space-y-3">
              <h3 className="font-display font-bold text-brand text-sm uppercase tracking-wider">
                Materiais Compatíveis & Insumos
              </h3>
              <div className="space-y-2.5">
                {selectedMachineDetail.materials.map((mat) => (
                  <div
                    key={mat.name}
                    className="p-3.5 rounded-xl bg-surface-warm/40 border border-surface-ink/10 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                    <div>
                      <p className="font-display font-bold text-sm text-surface-ink">{mat.name}</p>
                      <p className="text-xs sm:text-sm text-surface-ink/80 leading-relaxed mt-0.5">
                        {mat.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Materiais Proibidos (quando aplicável) */}
            {selectedMachineDetail.prohibitedMaterials &&
              selectedMachineDetail.prohibitedMaterials.length > 0 && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 space-y-2">
                  <div className="flex items-center gap-2 text-red-700">
                    <ShieldAlert className="w-5 h-5 shrink-0" />
                    <h4 className="font-display font-bold text-xs uppercase tracking-wider">
                      Restrições & Materiais Proibidos
                    </h4>
                  </div>
                  <ul className="space-y-1.5">
                    {selectedMachineDetail.prohibitedMaterials.map((item) => (
                      <li key={item} className="text-xs sm:text-sm text-red-900 leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            {/* Formatos Aceitos e Softwares */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="p-4 rounded-xl bg-surface-warm/50 border border-surface-ink/10 space-y-2.5">
                <div className="flex items-center gap-2 text-brand">
                  <FileCode2 className="w-4 h-4" />
                  <h4 className="font-display font-bold text-xs uppercase tracking-wider">
                    Formatos de Arquivo Aceitos
                  </h4>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedMachineDetail.acceptedFormats.map((fmt) => (
                    <span
                      key={fmt}
                      className="px-2.5 py-1 rounded-lg bg-surface-light border border-surface-ink/15 font-mono text-xs font-semibold text-brand"
                    >
                      {fmt}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-surface-warm/50 border border-surface-ink/10 space-y-2.5">
                <div className="flex items-center gap-2 text-brand">
                  <Layers className="w-4 h-4" />
                  <h4 className="font-display font-bold text-xs uppercase tracking-wider">
                    Softwares Recomendados
                  </h4>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedMachineDetail.recommendedSoftware.map((sw) => (
                    <span
                      key={sw}
                      className="px-2.5 py-1 rounded-lg bg-surface-light border border-surface-ink/15 font-body text-xs font-semibold text-surface-ink"
                    >
                      {sw}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Aplicações & Preparação */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <h4 className="font-display font-bold text-brand text-xs uppercase tracking-wider">
                  Aplicações Frequentes no Campus
                </h4>
                <ul className="space-y-2">
                  {selectedMachineDetail.applications.map((app) => (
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

              <div className="space-y-2.5">
                <h4 className="font-display font-bold text-brand text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <ListChecks className="w-4 h-4" /> Checklist Antes de Usar
                </h4>
                <ol className="space-y-2">
                  {selectedMachineDetail.preparationSteps.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-2.5 text-sm text-surface-ink/85 leading-relaxed"
                    >
                      <span className="w-5 h-5 rounded-md bg-brand text-white font-display font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Segurança & EPIs */}
            <div className="p-4 rounded-xl bg-accent/15 border border-accent/60 space-y-2">
              <div className="flex items-center gap-2 text-surface-ink">
                <AlertTriangle className="w-5 h-5 shrink-0 text-surface-ink" />
                <h4 className="font-display font-bold text-xs uppercase tracking-wider">
                  Normas de Segurança & EPIs Obrigatórios
                </h4>
              </div>
              <ul className="space-y-1.5">
                {selectedMachineDetail.safetyGuidelines.map((rule) => (
                  <li
                    key={rule}
                    className="text-xs sm:text-sm text-surface-ink/90 leading-relaxed flex items-start gap-2"
                  >
                    <ShieldCheck className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </InfoModal>

      {/* Pop-up Informativo de Serviço */}
      <InfoModal
        isOpen={Boolean(selectedService)}
        onClose={() => setSelectedService(null)}
        title={selectedService?.title || ''}
        subtitle={selectedService?.modality}
        badge={selectedService?.categoryTag}
        headerIcon={selectedService ? renderServiceIcon(selectedService.icon, 'w-6 h-6') : undefined}
        footer={
          <>
            <button
              type="button"
              onClick={() =>
                goToScheduling(selectedService?.bookingType || 'laboratorio')
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-brand/25 text-brand hover:bg-brand/5 font-display font-semibold text-xs transition-colors"
            >
              <Calendar className="w-3.5 h-3.5" />
              Deseja solicitar este serviço? Acessar agendamento
            </button>
            <button
              type="button"
              onClick={() => {
                playClick();
                setSelectedService(null);
              }}
              className="px-5 py-2 rounded-xl bg-brand hover:bg-brand-dark text-white font-display font-semibold text-xs uppercase tracking-wider transition-colors self-end sm:self-auto"
            >
              Fechar
            </button>
          </>
        }
      >
        {selectedService && (
          <>
            {/* Visão Geral do Serviço */}
            <div className="space-y-3">
              <h3 className="font-display font-bold text-brand text-sm uppercase tracking-wider">
                Sobre o Serviço & Escopo Técnico
              </h3>
              {selectedService.overviewParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-sm text-surface-ink/85 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Fluxo de Atendimento */}
            <div className="space-y-3">
              <h3 className="font-display font-bold text-brand text-sm uppercase tracking-wider">
                Etapas do Atendimento no LabMaker
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedService.workflowSteps.map((step, index) => (
                  <div
                    key={step.title}
                    className="p-4 rounded-xl bg-surface-warm/55 border border-surface-ink/10 space-y-1.5"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-brand text-white font-display font-bold text-xs flex items-center justify-center shrink-0">
                        {index + 1}
                      </span>
                      <h4 className="font-display font-bold text-sm text-surface-ink">
                        {step.title}
                      </h4>
                    </div>
                    <p className="text-xs sm:text-sm text-surface-ink/80 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Entregáveis & Pré-requisitos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <h4 className="font-display font-bold text-brand text-xs uppercase tracking-wider">
                  O Que Está Incluso
                </h4>
                <ul className="space-y-2">
                  {selectedService.deliverables.map((item) => (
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

              <div className="space-y-2.5">
                <h4 className="font-display font-bold text-brand text-xs uppercase tracking-wider">
                  Pré-requisitos & Arquivos
                </h4>
                <ul className="space-y-2">
                  {selectedService.requirements.map((req) => (
                    <li
                      key={req}
                      className="flex items-start gap-2.5 text-sm text-surface-ink/85 leading-relaxed"
                    >
                      <FileCode2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Público Atendido */}
            <div className="p-4 rounded-xl bg-surface-warm/60 border border-surface-ink/10 flex items-start gap-3">
              <Users className="w-5 h-5 text-brand shrink-0 mt-0.5" />
              <div>
                <h4 className="font-display font-bold text-xs uppercase tracking-wider text-brand">
                  Público Atendido
                </h4>
                <p className="text-sm text-surface-ink/85 mt-0.5 leading-relaxed">
                  {selectedService.targetAudience}
                </p>
              </div>
            </div>

            {/* Equipamentos Relacionados */}
            {selectedService.relatedMachineCodes.length > 0 && (
              <div className="space-y-2.5">
                <h4 className="font-display font-bold text-brand text-xs uppercase tracking-wider">
                  Equipamentos Relacionados (clique para ver ficha técnica)
                </h4>
                <div className="flex flex-wrap gap-2.5">
                  {selectedService.relatedMachineCodes.map((code) => {
                    const related = machines.find((m) => m.code === code);
                    if (!related) return null;
                    return (
                      <button
                        key={related.code}
                        type="button"
                        onClick={() => {
                          playClick();
                          setSelectedService(null);
                          setSelectedMachine(related);
                        }}
                        className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-surface-light hover:bg-brand/5 border border-surface-ink/15 hover:border-brand transition-colors text-left"
                      >
                        <span className="w-8 h-8 rounded-lg bg-brand text-white flex items-center justify-center shrink-0">
                          {renderMachineIcon(related.icon_type, 'w-4 h-4')}
                        </span>
                        <div>
                          <p className="font-display font-bold text-xs uppercase text-brand">
                            {related.name}
                          </p>
                          <p className="font-mono text-[11px] text-surface-ink/65">
                            {related.code}
                          </p>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-brand ml-1" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </InfoModal>
    </div>
  );
};
