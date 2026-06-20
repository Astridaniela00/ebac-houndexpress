import { useState, useEffect } from 'react';
import { Guia } from './types';
import { ahora, obtenerSiguienteEstado } from './utils/helpers';
import Header from './components/Header/Header';
import GuideForm from './components/GuideForm/GuideForm';
import StatsPanel from './components/StatsPanel/StatsPanel';
import GuideList from './components/GuideList/GuideList';
import banner from './assets/Banner_01.png';
import './App.css';

const App = () => {
  const [guias, setGuias] = useState<Guia[]>([]);

  useEffect(() => {
    console.log('El estado de guías ha cambiado:', guias);
  }, [guias]);

  const handleRegistrar = (guia: Guia) => {
    setGuias(prev => [...prev, guia]);
  };

  const handleActualizar = (numero: string) => {
    setGuias(prev => prev.map(g => {
      if (g.numero !== numero) return g;
      const siguiente = obtenerSiguienteEstado(g.estado);
      if (!siguiente) return g;
      return {
        ...g,
        estado: siguiente,
        ultimaActualizacion: ahora(),
        historial: [...g.historial, { estado: siguiente, fecha: ahora() }],
      };
    }));
  };

  return (
    <>
      <Header />
      <main>
        <section id="inicio" className="hero-banner">
          <img src={banner} alt="Banner" className="hero-img" />
          <div className="banner-overlay">
            <h2>Hound Express</h2>
            <p>Velocidad y precisión en cada kilómetro.</p>
          </div>
        </section>
        <GuideForm guias={guias} onRegistrar={handleRegistrar} />
        <StatsPanel guias={guias} />
        <GuideList guias={guias} onActualizar={handleActualizar} />
      </main>
      <footer className="main-footer">
        <div className="container footer-flex">
          <div className="footer-copy">
            <p>&copy; 2026 Hound Express Logistics. Todos los derechos reservados.</p>
          </div>
          <nav className="footer-nav">
            <a href="#">Privacidad</a>
            <a href="#">Contacto</a>
            <a href="#">Redes Sociales</a>
          </nav>
        </div>
      </footer>
    </>
  );
};

export default App;