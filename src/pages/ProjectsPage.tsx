import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  BookOpen,
  Layers,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  PlusCircle,
  FileText,
  Download,
  Image as ImageIcon,
  Paperclip,
  Cpu,
  HeartHandshake,
  Bot,
  GraduationCap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProjectFile } from '../types';

const RESEARCH_LINES = [
  {
    title: 'Tecnologias Assistivas',
    desc: 'Próteses impressas em 3D, órteses sob medida e dispositivos de acessibilidade de baixo custo.',
    icon: HeartHandshake,
  },
  {
    title: 'Robótica & Sistemas Autônomos',
    desc: 'Chassi usinados, controle PID, placas dedicadas e integração de sensores ópticos e inerciais.',
    icon: Bot,
  },
  {
    title: 'IoT & Instrumentação',
    desc: 'Monitoramento ambiental sem fio, telemetria LoRaWAN/MQTT e encapsulamentos estanques em resina.',
    icon: Cpu,
  },
  {
    title: 'Educação Tecnológica 4.0',
    desc: 'Kits didáticos modulares cortados a laser e modelos táteis para apoio ao ensino público.',
    icon: GraduationCap,
  },
];

export const ProjectsPage: React.FC = () => {
  const { data, user, isAuthenticated, saveProject, playClick, pushToast } = useApp();
  const navigate = useNavigate();

  const [categoryFilter, setCategoryFilter] = useState<string>('TODOS');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [tutorialCategory, setTutorialCategory] = useState<string>('TODOS');
  const [showNewModal, setShowNewModal] = useState(false);

  // Novo projeto form
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Impressão 3D');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [attachedFiles, setAttachedFiles] = useState<ProjectFile[]>([]);

  const projects = (data?.projects || []).filter((p) => p.approved === 1 || user.role === 'ADMIN');
  const tutorials = data?.tutorials || [];

  const categories = [
    'TODOS',
    'Impressão 3D',
    'Fabricação de PCI',
    'Corte a Laser',
    'IoT & Embarcados',
    'Usinagem CNC',
  ];

  const filteredProjects = projects.filter((p) => {
    const matchesCat = categoryFilter === 'TODOS' || p.category === categoryFilter;
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const filteredTutorials = tutorials.filter((t) => {
    const matchesCat = tutorialCategory === 'TODOS' || t.category === tutorialCategory;
    const matchesSearch =
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFilesAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList) return;
    const next: ProjectFile[] = [];
    Array.from(fileList).forEach((f) => {
      const ext = f.name.split('.').pop()?.toUpperCase() || 'ARQ';
      const sizeMb =
        f.size > 1024 * 1024
          ? `${(f.size / (1024 * 1024)).toFixed(1)} MB`
          : `${Math.max(1, Math.round(f.size / 1024))} KB`;
      next.push({
        name: f.name,
        size: sizeMb,
        type: ext,
        url: URL.createObjectURL(f),
      });
    });
    setAttachedFiles((prev) => [...prev, ...next]);
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    playClick();
    await saveProject({
      title,
      category,
      author: user.name,
      description,
      image_url: imageUrl || undefined,
      files: attachedFiles,
      status: 'EM_ANDAMENTO',
      approved: 1,
    });
    setTitle('');
    setDescription('');
    setImageUrl('');
    setAttachedFiles([]);
    setShowNewModal(false);
  };

  const handleDownloadFile = (file: ProjectFile) => {
    playClick();
    if (file.url && file.url !== '#') {
      const a = document.createElement('a');
      a.href = file.url;
      a.download = file.name;
      a.click();
    } else {
      const blob = new Blob(
        [`Arquivo técnico do projeto LabMaker IFES Campus Serra: ${file.name} (${file.type})`],
        { type: 'text/plain;charset=utf-8' }
      );
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = file.name;
      a.click();
      URL.revokeObjectURL(url);
    }
    pushToast('DOWNLOAD INICIADO', `Baixando ${file.name} (${file.size})`, 'success');
  };

  return (
    <div className="flex-1 bg-scanlines-light pb-16">
      {/* Banner Institucional de Projetos */}
      <section className="bg-royal-grid text-white py-14 border-b-2 border-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/20 font-body font-bold text-xs text-lime uppercase tracking-widest">
              Acervo Técnico & Repositório Aberto
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-5xl uppercase mt-2">
              Projetos & Documentação
            </h1>
            <p className="text-brand-light text-base mt-2 max-w-2xl leading-relaxed">
              Consulte protótipos desenvolvidos no IFES Campus Serra, baixe arquivos técnicos de
              modelagem 3D, leiautes de placas e manuais operacionais.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            {isAuthenticated ? (
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setShowNewModal(true);
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-accent hover:bg-accent-hover text-surface-ink font-display font-bold uppercase text-xs tracking-wider shadow-neo-sm transition-all"
              >
                <PlusCircle className="w-4 h-4" /> Publicar Projeto
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigate('/acesso?redirect=/projetos')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-accent hover:bg-accent-hover text-surface-ink font-display font-bold uppercase text-xs tracking-wider shadow-neo-sm transition-all"
              >
                Entrar para Publicar <ArrowUpRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-16">
        {/* Linhas de Desenvolvimento do LabMaker */}
        <div>
          <div className="mb-6">
            <p className="font-body font-bold text-brand text-xs uppercase tracking-[0.2em]">
              Áreas de Aplicação
            </p>
            <h2 className="font-display font-bold text-brand text-2xl sm:text-3xl uppercase mt-1">
              Linhas de Prototipagem e Pesquisa
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {RESEARCH_LINES.map((line) => {
              const Icon = line.icon;
              return (
                <div
                  key={line.title}
                  className="bg-surface-light rounded-2xl border border-surface-ink/15 shadow-sm p-5 space-y-2.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-brand text-sm uppercase">
                    {line.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-surface-ink/75 leading-relaxed">
                    {line.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Barra de Busca + Filtros de Categoria */}
        <div className="bg-surface-light rounded-2xl border border-surface-ink/15 shadow-neo p-5 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-brand absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Pesquisar por título, tecnologia, autor ou guia técnico..."
              className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-surface-warm/50 border border-surface-ink/15 text-sm font-medium focus:border-brand"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  playClick();
                  setCategoryFilter(cat);
                }}
                className={`px-3.5 py-2 rounded-lg font-body font-bold uppercase text-xs border transition-all ${
                  categoryFilter === cat
                    ? 'bg-brand text-white border-brand shadow-sm'
                    : 'bg-surface-warm/50 text-surface-ink border-surface-ink/15 hover:border-brand'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Seção 1: Galeria de Projetos com Imagens e Arquivos */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="font-body font-bold text-brand text-xs uppercase tracking-[0.2em]">
                Portfólio Acadêmico
              </p>
              <h2 className="font-display font-bold text-brand text-2xl sm:text-3xl uppercase mt-1">
                Projetos Desenvolvidos
              </h2>
            </div>
            <span className="font-body font-bold text-xs text-brand bg-brand/10 px-3 py-1.5 rounded-lg border border-brand/20">
              {filteredProjects.length} projetos listados
            </span>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="bg-surface-light rounded-2xl border border-surface-ink/15 p-10 text-center">
              <p className="font-display font-bold text-sm text-brand uppercase">
                Nenhum projeto encontrado para este filtro
              </p>
              <p className="text-sm text-surface-ink/70 mt-1.5">
                Limpe o termo de busca ou selecione outra categoria técnica acima.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((proj) => (
                <article
                  key={proj.id}
                  className="bg-surface-light rounded-2xl border border-surface-ink/15 shadow-neo overflow-hidden flex flex-col justify-between hover:-translate-y-1 transition-transform"
                >
                  <div>
                    <div className="relative h-48 bg-arcade-bg overflow-hidden border-b border-surface-ink/10">
                      <img
                        src={proj.image_url}
                        alt={proj.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-brand/95 text-white font-body font-bold text-xs uppercase tracking-wider">
                        {proj.category}
                      </span>
                      <span
                        className={`absolute top-3 right-3 px-2.5 py-1 rounded-md font-body font-bold text-xs uppercase ${
                          proj.status === 'CONCLUIDO'
                            ? 'bg-lime text-surface-ink'
                            : 'bg-accent text-surface-ink'
                        }`}
                      >
                        {proj.status === 'CONCLUIDO' ? 'Concluído' : 'Em Andamento'}
                      </span>
                    </div>

                    <div className="p-5 space-y-3">
                      <h3 className="font-display font-bold text-brand text-lg leading-snug">
                        {proj.title}
                      </h3>
                      <p className="text-sm text-surface-ink/80 leading-relaxed">
                        {proj.description}
                      </p>

                      {proj.files && proj.files.length > 0 && (
                        <div className="pt-3 border-t border-gray-100 space-y-1.5">
                          <p className="font-display font-bold text-[11px] uppercase text-brand flex items-center gap-1.5">
                            <Paperclip className="w-3.5 h-3.5" /> Arquivos Técnicos (
                            {proj.files.length})
                          </p>
                          <div className="space-y-1.5">
                            {proj.files.map((file, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => handleDownloadFile(file)}
                                className="w-full px-3 py-2 rounded-lg bg-surface-warm/60 hover:bg-brand/10 border border-surface-ink/10 flex items-center justify-between text-xs transition-colors"
                              >
                                <span className="flex items-center gap-2 truncate font-semibold text-surface-ink">
                                  <FileText className="w-3.5 h-3.5 text-brand shrink-0" />
                                  <span className="truncate">{file.name}</span>
                                </span>
                                <span className="flex items-center gap-1.5 shrink-0 font-mono text-[11px] text-brand font-bold">
                                  {file.size}
                                  <Download className="w-3.5 h-3.5" />
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-5 py-3.5 bg-surface-warm/40 border-t border-gray-100 flex items-center justify-between text-xs">
                    <span className="font-semibold text-surface-ink flex items-center gap-1.5 truncate">
                      <Layers className="w-3.5 h-3.5 text-brand shrink-0" />
                      <span className="truncate">{proj.author}</span>
                    </span>
                    <span className="font-body font-bold text-brand shrink-0 ml-2">IFES Serra</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Seção 2: Tutoriais e Procedimentos Operacionais */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="font-body font-bold text-brand text-xs uppercase tracking-[0.2em]">
                Procedimentos Operacionais Padrão
              </p>
              <h2 className="font-display font-bold text-brand text-2xl sm:text-3xl uppercase mt-1">
                Guias Técnicos & Materiais Educativos
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {['TODOS', 'Impressão 3D', 'Fabricação de PCI', 'Corte a Laser'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    playClick();
                    setTutorialCategory(cat);
                  }}
                  className={`px-3 py-1.5 rounded-lg font-body font-bold text-xs uppercase border transition-all ${
                    tutorialCategory === cat
                      ? 'bg-accent text-surface-ink border-surface-ink/30'
                      : 'bg-surface-light text-surface-ink border-surface-ink/15'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredTutorials.map((tut) => (
              <div
                key={tut.id}
                className="card-scanlines-white rounded-2xl border border-surface-ink/15 shadow-neo p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-brand/10 text-brand font-body font-bold text-xs uppercase">
                      {tut.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-surface-ink/70">
                      <Clock className="w-3.5 h-3.5 text-brand" /> {tut.duration}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-brand text-base leading-snug flex items-start gap-2">
                    <BookOpen className="w-4 h-4 text-accent shrink-0 mt-1" />
                    <span>{tut.title}</span>
                  </h3>

                  <p className="text-xs sm:text-sm text-surface-ink/80 leading-relaxed">
                    {tut.summary}
                  </p>

                  <ol className="space-y-2 pt-3 border-t border-gray-100 text-xs text-surface-ink">
                    {tut.steps.map((step, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand shrink-0 mt-0.5" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal de Publicar Projeto */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
          <div className="bg-surface-light rounded-2xl border border-surface-ink/20 shadow-neo-lg max-w-lg w-full overflow-hidden">
            <div className="bg-brand px-6 py-4 border-b border-accent flex items-center justify-between">
              <h3 className="font-display font-bold text-white text-base uppercase">
                Publicar Projeto no Acervo
              </h3>
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                aria-label="Fechar modal"
                className="text-white hover:text-accent font-bold text-sm"
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleCreateProject} className="p-6 space-y-4">
              <div>
                <label
                  htmlFor="proj-title"
                  className="block font-display font-bold text-xs uppercase text-brand mb-1"
                >
                  Título do Projeto *
                </label>
                <input
                  id="proj-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ex.: Plataforma Robótica Seguidora de Linha com ESP32"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-warm/50 border border-surface-ink/20 text-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="proj-cat"
                  className="block font-display font-bold text-xs uppercase text-brand mb-1"
                >
                  Categoria Técnica *
                </label>
                <select
                  id="proj-cat"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-warm/50 border border-surface-ink/20 text-sm"
                >
                  <option value="Impressão 3D">Impressão 3D</option>
                  <option value="Fabricação de PCI">Fabricação de PCI</option>
                  <option value="Corte a Laser">Corte a Laser</option>
                  <option value="IoT & Embarcados">IoT & Embarcados</option>
                  <option value="Usinagem CNC">Usinagem CNC</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="proj-desc"
                  className="block font-display font-bold text-xs uppercase text-brand mb-1"
                >
                  Especificação Técnica e Resultados *
                </label>
                <textarea
                  id="proj-desc"
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Descreva materiais utilizados, equipamentos operados e aplicação..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-warm/50 border border-surface-ink/20 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <span className="block font-display font-bold text-xs uppercase text-brand mb-1">
                    Foto do Protótipo
                  </span>
                  <label className="w-full px-3 py-2.5 rounded-xl bg-surface-warm/50 border border-dashed border-brand text-xs font-semibold text-brand flex items-center gap-2 cursor-pointer hover:bg-brand/5">
                    <ImageIcon className="w-4 h-4 shrink-0" />
                    <span className="truncate">
                      {imageUrl ? 'Imagem carregada ✓' : 'Selecionar imagem...'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                <div>
                  <span className="block font-display font-bold text-xs uppercase text-brand mb-1">
                    Arquivos (.STL, .PDF, .DXF)
                  </span>
                  <label className="w-full px-3 py-2.5 rounded-xl bg-surface-warm/50 border border-dashed border-brand text-xs font-semibold text-brand flex items-center gap-2 cursor-pointer hover:bg-brand/5">
                    <Paperclip className="w-4 h-4 shrink-0" />
                    <span className="truncate">
                      {attachedFiles.length > 0
                        ? `${attachedFiles.length} arquivo(s) ✓`
                        : 'Anexar arquivos...'}
                    </span>
                    <input
                      type="file"
                      multiple
                      onChange={handleFilesAttach}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewModal(false)}
                  className="px-4 py-2 rounded-xl border border-surface-ink/20 font-body font-bold uppercase text-xs"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-brand hover:bg-brand-dark text-white font-display font-bold uppercase text-xs tracking-wider"
                >
                  Salvar Projeto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
