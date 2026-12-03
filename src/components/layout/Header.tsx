import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User as UserIcon,
  ShieldAlert,
  Home,
  Wrench,
  Briefcase,
  ChevronDown,
  Info,
  Users,
  HelpCircle,
  Layers,
  Calendar,
  Trophy,
  Package,
  RefreshCw,
  Bell,
  LogOut,
  Cpu,
  Building2,
  Kanban,
  CheckCheck,
  KeyRound,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LabMakerLogo } from '../ui/LabMakerLogo';

interface DropdownLink {
  label: string;
  description: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
}

// Abas herdadas (Público Geral & Público Interno)
const INICIO_DROPDOWN: DropdownLink[] = [
  {
    label: 'Sobre o LabMaker',
    description: 'Estrutura, eixos de atuação e quem pode utilizar',
    to: '/#sobre',
    icon: Info,
  },
  {
    label: 'Nossa Equipe',
    description: 'Docentes coordenadores e pesquisadores do Campus Serra',
    to: '/#equipe',
    icon: Users,
  },
  {
    label: 'Perguntas Frequentes',
    description: 'Normas de acesso, agendamento, arquivos e insumos',
    to: '/#faq',
    icon: HelpCircle,
  },
];

const EQUIPAMENTOS_DROPDOWN: DropdownLink[] = [
  {
    label: 'Equipamentos',
    description: 'Impressoras 3D, fresadora de PCI, CNC, laser e scanner 3D',
    to: '/equipamentos#maquinas',
    icon: Wrench,
  },
  {
    label: 'Catálogo de Serviços',
    description: 'Manufatura aditiva, usinagem de PCIs e corte a laser',
    to: '/equipamentos#servicos',
    icon: Layers,
  },
  {
    label: 'Agendar Serviços',
    description: 'Agenda técnica de ocupação e solicitação de atendimento',
    to: '/equipamentos#agenda',
    icon: Calendar,
  },
];

// Abas exclusivas do Público Interno (Autenticado)
const AGENDAR_DROPDOWN: DropdownLink[] = [
  {
    label: 'Agendar equipamento',
    description: 'Reserve Impressora 3D, Fresadora de PCI, CNC ou Laser',
    to: '/aluno?aba=agendar&tipo=equipamento',
    icon: Cpu,
  },
  {
    label: 'Agendar laboratório para uso',
    description: 'Reserve bancada multiusuário para projeto, pesquisa ou aula',
    to: '/aluno?aba=agendar&tipo=laboratorio',
    icon: Building2,
  },
];

const EMPRESTIMO_DROPDOWN: DropdownLink[] = [
  {
    label: 'Empréstimos',
    description: 'Kits embarcados (Arduino, ESP32), metrologia e ferramentas',
    to: '/aluno?aba=emprestimos',
    icon: Package,
  },
  {
    label: 'Reposição de materiais',
    description: 'Solicitação técnica de filamentos, chapas e componentes',
    to: '/aluno?aba=reposicao',
    icon: RefreshCw,
  },
];

type MenuKey =
  | 'inicio'
  | 'equipamentos'
  | 'agendar'
  | 'emprestimos'
  | 'notificacoes'
  | 'perfil'
  | null;

export const Header: React.FC = () => {
  const {
    user,
    isAuthenticated,
    data,
    logoutToVisitor,
    markAllNotificationsRead,
    playClick,
    playHover,
  } = useApp();

  const navigate = useNavigate();
  const location = useLocation();

  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const navRef = useRef<HTMLElement>(null);

  const isAdmin = user.role === 'ADMIN';
  const notifications = data?.notifications || [];
  const unreadCount = notifications.filter((n) => n.read === 0).length;

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
  }, [location.pathname, location.hash, location.search]);

  const navigateToTarget = (to: string) => {
    playClick();
    setOpenMenu(null);

    if (to.includes('?')) {
      navigate(to);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const [path, hash] = to.split('#');
    const targetPath = path || '/';

    if (location.pathname !== targetPath) {
      navigate(targetPath);
      if (hash) {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 260);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (hash) {
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLogout = () => {
    playClick();
    setOpenMenu(null);
    logoutToVisitor();
    navigate('/');
  };

  const renderDropdownPanel = (items: DropdownLink[], widthClass = 'w-72') => (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 4 }}
      transition={{ duration: 0.14 }}
      className={`absolute left-0 top-full pt-2 ${widthClass} max-w-[calc(100vw-2rem)] z-50`}
    >
      <div className="bg-surface-light rounded-xl border border-surface-ink/20 shadow-neo-lg p-1.5 space-y-0.5">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.to}
              type="button"
              onClick={() => navigateToTarget(item.to)}
              onMouseEnter={playHover}
              className="w-full text-left p-2.5 rounded-lg hover:bg-brand/5 transition-colors flex items-start gap-3 group"
            >
              <div className="w-8 h-8 rounded-lg bg-brand/10 text-brand flex items-center justify-center shrink-0 group-hover:bg-brand group-hover:text-white transition-colors">
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <p className="font-display font-bold text-xs uppercase text-brand tracking-wide">
                  {item.label}
                </p>
                <p className="text-xs text-surface-ink/75 leading-snug mt-0.5">
                  {item.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </motion.div>
  );

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 w-full bg-brand/95 backdrop-blur-md border-b border-white/15 shadow-sm"
    >
      {/* Faixa Superior: Logo à esquerda + Notificações e Login/Perfil ancorados à direita */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-3">
        {/* 1. Esquerda: Logo Oficial LABMAKER — IMAGINAR E CONSTRUIR */}
        <Link
          to="/"
          onClick={() => navigateToTarget('/')}
          onMouseEnter={playHover}
          className="inline-flex items-center focus:outline-none shrink-0 py-0.5"
          aria-label="Ir para o início do LabMaker IFES Campus Serra"
        >
          <LabMakerLogo variant="accent" size="sm" />
        </Link>

        {/* 2. Direita: Controles de Conta / Login / Notificações sempre fixos no topo direito */}
        <div className="flex items-center gap-2 shrink-0">
          {!isAuthenticated ? (
            <button
              type="button"
              onClick={() => navigateToTarget('/acesso')}
              onMouseEnter={playHover}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent hover:bg-accent-hover text-surface-ink font-body font-bold text-sm tracking-wide shadow-sm transition-all"
            >
              <UserIcon className="w-4 h-4" />
              <span>Entrar / Cadastrar</span>
            </button>
          ) : (
            <>
              {/* Sino de Notificações */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setOpenMenu((prev) => (prev === 'notificacoes' ? null : 'notificacoes'));
                  }}
                  aria-label="Notificações"
                  aria-expanded={openMenu === 'notificacoes'}
                  className="relative w-9 h-9 rounded-lg bg-brand-dark hover:bg-arcade-bg text-white border border-white/20 flex items-center justify-center transition-colors"
                >
                  <Bell className="w-4 h-4 text-accent" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-lime text-surface-ink font-body font-bold text-[10px] flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>

                <AnimatePresence>
                  {openMenu === 'notificacoes' && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.14 }}
                      className="absolute right-0 top-full pt-2 w-[min(24rem,calc(100vw-2rem))] z-[60]"
                    >
                      <div className="bg-surface-light rounded-xl border border-surface-ink/20 shadow-neo-lg overflow-hidden">
                        <div className="bg-brand px-4 py-3 border-b border-accent flex items-center justify-between gap-2">
                          <span className="font-display font-bold text-white text-xs uppercase tracking-wider flex items-center gap-2">
                            <Bell className="w-4 h-4 text-accent shrink-0" /> Notificações (
                            {notifications.length})
                          </span>
                          {unreadCount > 0 && (
                            <button
                              type="button"
                              onClick={() => {
                                playClick();
                                markAllNotificationsRead();
                              }}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-lime text-surface-ink font-body font-bold text-xs hover:brightness-105 shrink-0"
                            >
                              <CheckCheck className="w-3.5 h-3.5" /> Marcar lidas
                            </button>
                          )}
                        </div>
                        <div className="max-h-96 overflow-y-auto divide-y divide-surface-warm p-2.5 space-y-1.5">
                          {notifications.length === 0 ? (
                            <p className="text-xs text-surface-ink/60 p-4 text-center">
                              Nenhuma notificação no momento.
                            </p>
                          ) : (
                            notifications.map((n) => (
                              <div
                                key={n.id}
                                className={`p-3 rounded-lg text-left ${
                                  n.read === 0 ? 'bg-lime/25 border border-lime' : 'bg-surface-warm/50'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-display font-bold text-[10px] text-brand uppercase">
                                    {n.type}
                                  </span>
                                  <div className="flex items-center gap-1.5">
                                    {n.created_at && (
                                      <span className="text-[10px] text-surface-ink/60 font-body">
                                        {n.created_at}
                                      </span>
                                    )}
                                    {n.read === 0 && (
                                      <span className="px-1.5 py-0.5 rounded bg-brand text-white text-[10px] font-bold">
                                        Nova
                                      </span>
                                    )}
                                  </div>
                                </div>
                                <p className="font-body font-bold text-sm text-surface-ink mt-1 break-words">
                                  {n.title}
                                </p>
                                <p className="text-xs text-surface-ink/80 mt-0.5 leading-relaxed break-words">
                                  {n.message}
                                </p>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Menu de Perfil com Sair */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setOpenMenu((prev) => (prev === 'perfil' ? null : 'perfil'));
                  }}
                  aria-label="Menu do perfil"
                  aria-expanded={openMenu === 'perfil'}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-lime text-surface-ink font-body font-bold text-sm hover:brightness-105 transition-all"
                >
                  <UserIcon className="w-4 h-4" />
                  <span className="max-w-[110px] truncate">{user.name.split(' ')[0]}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      openMenu === 'perfil' ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {openMenu === 'perfil' && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.14 }}
                      className="absolute right-0 top-full pt-2 w-[min(17rem,calc(100vw-2rem))] z-[60]"
                    >
                      <div className="bg-surface-light rounded-xl border border-surface-ink/20 shadow-neo-lg overflow-hidden">
                        <div className="bg-brand px-4 py-3 border-b border-accent text-white">
                          <p className="font-display font-bold text-xs uppercase truncate">
                            {user.name}
                          </p>
                          <p className="text-xs text-brand-light truncate mt-0.5">{user.email}</p>
                          <p className="text-[11px] text-lime font-semibold mt-1">
                            {user.course || 'IFES Campus Serra'}
                          </p>
                        </div>

                        <div className="p-1.5 space-y-1">
                          <button
                            type="button"
                            onClick={() => navigateToTarget('/aluno?aba=resumo')}
                            className="w-full text-left px-3 py-2 rounded-lg hover:bg-surface-warm/60 text-xs font-body font-bold uppercase text-brand flex items-center gap-2"
                          >
                            <Kanban className="w-4 h-4" /> Painel do Aluno
                          </button>

                          <button
                            type="button"
                            onClick={() => navigateToTarget('/acesso')}
                            className="w-full text-left px-3 py-2 rounded-lg hover:bg-surface-warm/60 text-xs font-body font-bold uppercase text-brand flex items-center gap-2"
                          >
                            <KeyRound className="w-4 h-4" /> Minha Conta / Senha
                          </button>

                          <button
                            type="button"
                            onClick={handleLogout}
                            className="w-full text-left px-3 py-2 rounded-lg bg-red-50 hover:bg-red-100 text-xs font-body font-bold uppercase text-red-700 flex items-center gap-2"
                          >
                            <LogOut className="w-4 h-4" /> Sair
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Faixa Inferior: Barra de Navegação dedicada, sempre visível em qualquer zoom */}
      <div className="border-t border-white/15 bg-brand-dark/35">
        <nav
          aria-label="Navegação principal"
          className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center flex-wrap justify-start gap-1.5"
        >
          {/* ABA 1: INÍCIO */}
          <div
            className="relative"
            onMouseEnter={() => {
              playHover();
              setOpenMenu('inicio');
            }}
            onMouseLeave={() => setOpenMenu((prev) => (prev === 'inicio' ? null : prev))}
          >
            <button
              type="button"
              onClick={() => {
                playClick();
                setOpenMenu((prev) => (prev === 'inicio' ? null : 'inicio'));
              }}
              aria-expanded={openMenu === 'inicio'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-body font-bold text-sm tracking-wide transition-all border ${
                location.pathname === '/'
                  ? 'bg-accent text-surface-ink border-accent shadow-sm'
                  : 'bg-white/10 hover:bg-white/15 text-white border-white/15'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              <span>Início</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  openMenu === 'inicio' ? 'rotate-180' : ''
                }`}
              />
            </button>
            <AnimatePresence>
              {openMenu === 'inicio' && renderDropdownPanel(INICIO_DROPDOWN, 'w-72')}
            </AnimatePresence>
          </div>

          {/* ABA 2: EQUIPAMENTOS E SERVIÇOS */}
          <div
            className="relative"
            onMouseEnter={() => {
              playHover();
              setOpenMenu('equipamentos');
            }}
            onMouseLeave={() =>
              setOpenMenu((prev) => (prev === 'equipamentos' ? null : prev))
            }
          >
            <button
              type="button"
              onClick={() => {
                playClick();
                setOpenMenu((prev) => (prev === 'equipamentos' ? null : 'equipamentos'));
              }}
              aria-expanded={openMenu === 'equipamentos'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-body font-bold text-sm tracking-wide transition-all border ${
                location.pathname.startsWith('/equipamentos')
                  ? 'bg-accent text-surface-ink border-accent shadow-sm'
                  : 'bg-white/10 hover:bg-white/15 text-white border-white/15'
              }`}
            >
              <Wrench className="w-3.5 h-3.5" />
              <span>Equipamentos e Serviços</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  openMenu === 'equipamentos' ? 'rotate-180' : ''
                }`}
              />
            </button>
            <AnimatePresence>
              {openMenu === 'equipamentos' &&
                renderDropdownPanel(EQUIPAMENTOS_DROPDOWN, 'w-80')}
            </AnimatePresence>
          </div>

          {/* ABA 3: PROJETOS */}
          <button
            type="button"
            onClick={() => navigateToTarget('/projetos')}
            onMouseEnter={playHover}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-body font-bold text-sm tracking-wide transition-all border ${
              location.pathname.startsWith('/projetos')
                ? 'bg-accent text-surface-ink border-accent shadow-sm'
                : 'bg-white/10 hover:bg-white/15 text-white border-white/15'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Projetos</span>
          </button>

          {/* ABAS DO PÚBLICO INTERNO (Mantidas fixas em qualquer zoom após o login) */}
          {isAuthenticated && (
            <>
              <span className="hidden sm:inline-block h-4 w-[1px] bg-white/25 mx-1" />

              {/* ABA INTERNA 1: AGENDAR HORÁRIO */}
              <div
                className="relative"
                onMouseEnter={() => {
                  playHover();
                  setOpenMenu('agendar');
                }}
                onMouseLeave={() => setOpenMenu((prev) => (prev === 'agendar' ? null : prev))}
              >
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setOpenMenu((prev) => (prev === 'agendar' ? null : 'agendar'));
                  }}
                  aria-expanded={openMenu === 'agendar'}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-body font-bold text-sm tracking-wide transition-all border ${
                    location.pathname.startsWith('/aluno') &&
                    location.search.includes('aba=agendar')
                      ? 'bg-accent text-surface-ink border-accent shadow-sm'
                      : 'bg-brand-dark/70 hover:bg-brand-dark text-lime border-lime/35'
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Agendar horário</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      openMenu === 'agendar' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openMenu === 'agendar' && renderDropdownPanel(AGENDAR_DROPDOWN, 'w-80')}
                </AnimatePresence>
              </div>

              {/* ABA INTERNA 2: EMPRÉSTIMO E RECURSOS */}
              <div
                className="relative"
                onMouseEnter={() => {
                  playHover();
                  setOpenMenu('emprestimos');
                }}
                onMouseLeave={() =>
                  setOpenMenu((prev) => (prev === 'emprestimos' ? null : prev))
                }
              >
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setOpenMenu((prev) => (prev === 'emprestimos' ? null : 'emprestimos'));
                  }}
                  aria-expanded={openMenu === 'emprestimos'}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-body font-bold text-sm tracking-wide transition-all border ${
                    location.pathname.startsWith('/aluno') &&
                    (location.search.includes('aba=emprestimos') ||
                      location.search.includes('aba=reposicao'))
                      ? 'bg-accent text-surface-ink border-accent shadow-sm'
                      : 'bg-brand-dark/70 hover:bg-brand-dark text-lime border-lime/35'
                  }`}
                >
                  <Package className="w-3.5 h-3.5" />
                  <span>Empréstimo e Recursos</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      openMenu === 'emprestimos' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openMenu === 'emprestimos' &&
                    renderDropdownPanel(EMPRESTIMO_DROPDOWN, 'w-80')}
                </AnimatePresence>
              </div>

              {/* ABA INTERNA 3: MAKERLAB */}
              <button
                type="button"
                onClick={() => navigateToTarget('/quest')}
                onMouseEnter={playHover}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-body font-bold text-sm tracking-wide transition-all border ${
                  location.pathname.startsWith('/quest')
                    ? 'bg-accent text-surface-ink border-accent shadow-sm'
                    : 'bg-brand-dark/70 hover:bg-brand-dark text-accent border-accent/40'
                }`}
              >
                <Trophy className="w-3.5 h-3.5" />
                <span>MakerLab</span>
              </button>

              {isAdmin && (
                <button
                  type="button"
                  onClick={() => navigateToTarget('/admin')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-body font-semibold text-sm border transition-all ${
                    location.pathname.startsWith('/admin')
                      ? 'bg-lime text-surface-ink border-lime'
                      : 'bg-brand-dark text-white border-white/30 hover:bg-white/15'
                  }`}
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Admin</span>
                </button>
              )}
            </>
          )}
        </nav>
      </div>
    </header>
  );
};
