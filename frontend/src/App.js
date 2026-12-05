import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Accueil from './pages/Accueil';
import Prestations from './pages/Prestations';
import Acces from './pages/Acces';
import Contact from './pages/Contact';
import Propos from './pages/Propos';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Accueil />} />
          <Route path="prestations" element={<Prestations />} />
          <Route path="acces" element={<Acces />} />
          <Route path="contact" element={<Contact />} />
          <Route path="propos" element={<Propos />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
