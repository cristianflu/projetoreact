import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Empresa from './pages/Empresa';
import Equipamentos from './pages/Equipamentos';
import Localizacao from './pages/Localizacao';
import Contato from './pages/Contato';
import Tabela from './pages/Tabela';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[var(--muted)]">
        <Header />
        <div className="h-[72px]" aria-hidden="true" />
        <main className="pt-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/empresa" element={<Empresa />} />
            <Route path="/equipamentos" element={<Equipamentos />} />
            <Route path="/localizacao" element={<Localizacao />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="/tabela" element={<Tabela />} />
            <Route path="*" element={
              <div className="text-center py-16 text-gray-600">
                Página não encontrada. <Link to="/" className="text-[var(--brand-yellow)] underline">Voltar ao início</Link>
              </div>
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;