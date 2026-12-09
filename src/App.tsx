import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { QuizPage } from './pages/QuizPage';
import { ResultPage } from './pages/ResultPage';
import { SalesPage } from './pages/SalesPage';
import { AulasPage } from './pages/AulasPage';
import { LegalPage } from './pages/LegalPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/quiz" replace />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/resultado" element={<ResultPage />} />
        <Route path="/oferta" element={<SalesPage />} />
        <Route path="/aulas" element={<AulasPage />} />
        <Route path="/privacidade" element={<LegalPage kind="privacidade" />} />
        <Route path="/termos" element={<LegalPage kind="termos" />} />
        <Route path="*" element={<Navigate to="/quiz" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
