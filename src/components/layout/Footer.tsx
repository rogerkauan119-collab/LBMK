import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, MapPin, Mail, Clock, Trophy } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LabMakerLogo } from '../ui/LabMakerLogo';

export const Footer: React.FC = () => {
  const { data, playClick } = useApp();
  const about = data?.siteContent?.about;

  return (
    <footer className="bg-brand-dark text-white border-t border-white/15 pb-12 pt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Coluna 1: Identidade */}
        <div className="space-y-4">
          <Link to="/" onClick={playClick} className="inline-block focus:outline-none">
            <LabMakerLogo variant="accent" size="md" />
          </Link>
          <p className="text-sm text-brand-light/90 leading-relaxed">
            Laboratório multidisciplinar de prototipagem rápida, fabricação digital, eletrônica e
            inovação aberta do Instituto Federal do Espírito Santo — Campus Serra.
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {['Criatividade', 'Tecnologia', 'Inovação', 'Prática'].map((kw) => (
              <span
                key={kw}
                className="px-2.5 py-0.5 rounded-full bg-white/10 text-lime text-[11px] font-medium"
              >
                {kw}
              </span>
            ))}
          </div>
        </div>

        {/* Coluna 2: Navegação do Mapa do Site */}
        <div>
          <h3 className="font-display font-semibold text-white uppercase tracking-wider text-xs mb-4">
            Mapa do Site
          </h3>
          <ul className="space-y-2.5 text-sm text-brand-light/90">
            <li>
              <Link to="/" onClick={playClick} className="hover:text-accent transition-colors">
                Início & Recursos Disponíveis
              </Link>
            </li>
            <li>
              <Link to="/equipamentos" onClick={playClick} className="hover:text-accent transition-colors">
                Equipamentos, Serviços & Agenda
              </Link>
            </li>
            <li>
              <Link to="/projetos" onClick={playClick} className="hover:text-accent transition-colors">
                Projetos, Quadro de Tarefas & Guias
              </Link>
            </li>
            <li>
              <Link to="/equipe" onClick={playClick} className="hover:text-accent transition-colors">
                Nossa Equipe (Pesquisadores & Gestores)
              </Link>
            </li>
            <li>
              <Link to="/local" onClick={playClick} className="hover:text-accent transition-colors">
                Localização, Horários & Contato
              </Link>
            </li>
            <li>
              <Link to="/acesso" onClick={playClick} className="hover:text-lime text-lime font-semibold transition-colors">
                Acesso Institucional / Check-in
              </Link>
            </li>
          </ul>
        </div>

        {/* Coluna 3: Links Oficiais IFES & MakerLab */}
        <div>
          <h3 className="font-display font-semibold text-white uppercase tracking-wider text-xs mb-4">
            Portais & Plataformas
          </h3>
          <ul className="space-y-2.5 text-sm text-brand-light/90">
            <li>
              <Link
                to="/quest"
                onClick={playClick}
                className="inline-flex items-center gap-2 text-accent hover:text-lime font-semibold transition-colors"
              >
                <Trophy className="w-4 h-4" />
                Trilha MakerLab
              </Link>
            </li>
            <li>
              <a
                href="https://serra.ifes.edu.br"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
              >
                Portal IFES Campus Serra <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </li>
            <li>
              <a
                href="https://suap.ifes.edu.br"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
              >
                SUAP — Sistema Unificado IFES <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </li>
            <li>
              <a
                href="https://ifes.edu.br"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
              >
                Site Oficial da Reitoria IFES <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </li>
          </ul>
        </div>

        {/* Coluna 4: Atendimento */}
        <div>
          <h3 className="font-display font-semibold text-white uppercase tracking-wider text-xs mb-4">
            Atendimento & Local
          </h3>
          <ul className="space-y-3 text-sm text-brand-light/90">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
              <span>{about?.locationRoom || 'Bloco 8 · Térreo — IFES Campus Serra (Manguinhos)'}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-lime shrink-0" />
              <span>{about?.hours || 'Segunda a Sexta · Consulte os turnos disponíveis'}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-accent shrink-0" />
              <a
                href={`mailto:${about?.email || 'labmaker.serra@ifes.edu.br'}`}
                className="hover:underline text-white font-medium"
              >
                {about?.email || 'labmaker.serra@ifes.edu.br'}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-light/75">
        <span>© 2026 LABMAKER · IFES Campus Serra. Ensino, Pesquisa Aplicada e Extensão.</span>
        <span className="font-display font-medium text-accent/90 tracking-wide">
          LABMAKER · Imaginar e Construir
        </span>
      </div>
    </footer>
  );
};
