import { Guia } from '../../types';

interface Props {
  guias: Guia[];
}

const StatsPanel = ({ guias }: Props) => {
  const activas = guias.filter(g => g.estado !== 'entregado').length;
  const transito = guias.filter(g => g.estado === 'transito').length;
  const entregadas = guias.filter(g => g.estado === 'entregado').length;

  return (
    <section id="estado" className="container section-spacing">
      <h2 className="title-accent">Panel de Estado General</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Guías Activas</h3>
          <p>{activas}</p>
        </div>
        <div className="stat-card">
          <h3>En Tránsito</h3>
          <p>{transito}</p>
        </div>
        <div className="stat-card">
          <h3>Entregadas</h3>
          <p>{entregadas}</p>
        </div>
      </div>
    </section>
  );
};

export default StatsPanel;