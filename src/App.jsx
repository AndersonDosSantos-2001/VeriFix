import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import {
  AccessibilityProvider,
  useAccessibility,
} from './context/AccessibilityContext';
import AccessibilityBar from './components/AccessibilityBar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import GolpeDetailPage from './pages/GolpeDetailPage';
import AjudaFamiliarPage from './pages/AjudaFamiliarPage';
import AvaliacaoPage from './pages/AvaliacaoPage';

function AppShell() {
  const location = useLocation();
  const { stopReading } = useAccessibility();

  // Interrompe a leitura em voz alta automaticamente ao mudar de tela
  useEffect(() => {
    stopReading();
  }, [location.pathname, stopReading]);

  return (
    <div className="flex min-h-screen flex-col">
      <AccessibilityBar />
      <main id="conteudo-principal" className="flex-1" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/golpe/:id" element={<GolpeDetailPage />} />
          <Route path="/golpe/:id/ajuda" element={<AjudaFamiliarPage />} />
          <Route path="/ajuda" element={<AjudaFamiliarPage />} />
          <Route path="/golpe/:id/avaliacao" element={<AvaliacaoPage />} />
          <Route path="/avaliacao" element={<AvaliacaoPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AccessibilityProvider>
      <AppShell />
    </AccessibilityProvider>
  );
}
