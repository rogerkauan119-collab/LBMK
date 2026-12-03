import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { ToastContainer } from './components/ui/ToastContainer';
import { LabMakerLogo } from './components/ui/LabMakerLogo';
import { HomePage } from './pages/HomePage';
import { CheckInLoginPage } from './pages/CheckInLoginPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { MachinesPage } from './pages/MachinesPage';
import { TeamPage } from './pages/TeamPage';
import { LocationPage } from './pages/LocationPage';
import { StudentDashboard } from './pages/StudentDashboard';
import { MakerLabQuestPage } from './pages/MakerLabQuestPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { FlowchartPage } from './pages/FlowchartPage';
import { NotFoundPage } from './pages/NotFoundPage';

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();
  const { loading, error, refreshData } = useApp();

  if (loading) {
    return (
      <div className="flex-1 bg-surface-warm text-surface-ink flex flex-col items-center justify-center p-8 min-h-[70vh]">
        <LabMakerLogo variant="brand" size="md" />
        <div className="mt-6 w-48 h-1.5 rounded-full bg-brand/15 overflow-hidden">
          <div className="w-1/2 h-full bg-brand rounded-full animate-pulse" />
        </div>
        <p className="text-sm text-surface-ink/70 font-medium mt-3">
          Carregando infraestrutura do LabMaker · IFES Campus Serra...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 bg-surface-warm text-surface-ink flex flex-col items-center justify-center p-8 min-h-[70vh] text-center">
        <p className="font-display font-bold text-brand text-lg uppercase">
          Falha ao carregar os dados do laboratório
        </p>
        <p className="text-sm text-surface-ink/75 mt-2 max-w-md">{error}</p>
        <button
          type="button"
          onClick={refreshData}
          className="mt-5 px-5 py-2.5 rounded-xl bg-brand hover:bg-brand-dark text-white font-display font-semibold text-xs uppercase tracking-wider transition-colors"
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.18 }}
        className="flex-1 flex flex-col"
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/acesso" element={<CheckInLoginPage />} />
          <Route path="/projetos" element={<ProjectsPage />} />
          <Route path="/equipamentos" element={<MachinesPage />} />
          <Route path="/equipe" element={<TeamPage />} />
          <Route path="/local" element={<LocationPage />} />
          <Route path="/aluno" element={<StudentDashboard />} />
          <Route path="/quest" element={<MakerLabQuestPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/fluxograma" element={<FlowchartPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
};

export const App: React.FC = () => {
  const routerBase =
    typeof window !== 'undefined' && window.location.pathname.startsWith('/LBMK')
      ? '/LBMK'
      : '/';

  return (
    <BrowserRouter basename={routerBase}>
      <AppProvider>
        <Header />
        <ToastContainer />
        <AnimatedRoutes />
        <Footer />
      </AppProvider>
    </BrowserRouter>
  );
};

export default App;
