import { useState } from 'react';
import { Guia } from '../../types';
import { ETIQUETAS, obtenerSiguienteEstado, ahora } from '../../utils/helpers';
import HistoryModal from '../HistoryModal/HistoryModal';

interface Props {
  guias: Guia[];
  onActualizar: (numero: string) => void;
}

const GuideList = ({ guias, onActualizar }: Props) => {
  const [busqueda, setBusqueda] = useState('');
  const [busquedaActiva, setBusquedaActiva] = useState('');
  const [buscarFeedback, setBuscarFeedback] = useState<{ msg: string; tipo: 'ok' | 'error' } | null>(null);
  const [guiaModal, setGuiaModal] = useState<Guia | null>(null);

  const handleBuscar = () => {
    const q = busqueda.trim().toLowerCase();
    if (!q) {
      setBuscarFeedback({ msg: 'Escribe un número de guía para buscar.', tipo: 'error' });
      return;
    }
    const encontradas = guias.filter(g => g.numero.toLowerCase().includes(q));
    setBusquedaActiva(q);
    setBuscarFeedback(
      encontradas.length > 0
        ? { msg: `${encontradas.length} resultado(s) encontrado(s).`, tipo: 'ok' }
        : { msg: `No se encontraron guías que coincidan con "${q}".`, tipo: 'error' }
    );
  };

  const handleLimpiar = () => {
    setBusqueda('');
    setBusquedaActiva('');
    setBuscarFeedback(null);
  };

  const lista = busquedaActiva
    ? guias.filter(g => g.numero.toLowerCase().includes(busquedaActiva))
    : guias;

  return (
    <>
      <section id="buscar" className="container section-spacing">
        <h2 className="title-accent">Buscar Guía</h2>
        <div className="form-container">
          <div className="search-row">
            <input
              type="text"
              placeholder="Ingresa el número de guía (ej: HEX-123456)"
              value={busqueda}
              onChange={e => setBusqueda(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleBuscar()}
            />
            <button className="btn-main" onClick={handleBuscar}>Buscar</button>
            <button className="btn-main outline" onClick={handleLimpiar}>Mostrar todas</button>
          </div>
          {buscarFeedback && (
            <p className={`form-feedback ${buscarFeedback.tipo}`}>{buscarFeedback.msg}</p>
          )}
        </div>
      </section>

      <section id="lista" className="container section-spacing">
        <h2 className="title-accent">Lista de Guías</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>N° Guía</th>
                <th>Estado Actual</th>
                <th>Origen</th>
                <th>Destino</th>
                <th>Destinatario</th>
                <th>Última Actualización</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {lista.length === 0 ? (
                <tr className="empty-row">
                  <td colSpan={7}>
                    {busquedaActiva ? 'No se encontraron resultados.' : 'No hay guías registradas todavía.'}
                  </td>
                </tr>
              ) : (
                lista.map(g => {
                  const siguiente = obtenerSiguienteEstado(g.estado);
                  return (
                    <tr key={g.numero}>
                      <td><strong>{g.numero}</strong></td>
                      <td><span className={`status ${g.estado}`}>{ETIQUETAS[g.estado]}</span></td>
                      <td>{g.origen}</td>
                      <td>{g.destino}</td>
                      <td>{g.destinatario}</td>
                      <td>{g.ultimaActualizacion}</td>
                      <td>
                        <button
                          className="btn-sm"
                          onClick={() => onActualizar(g.numero)}
                          disabled={!siguiente}
                        >
                          {siguiente ? `→ ${ETIQUETAS[siguiente]}` : 'Finalizada'}
                        </button>
                        <button
                          className="btn-sm outline"
                          onClick={() => setGuiaModal(g)}
                        >
                          Historial
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      <HistoryModal guia={guiaModal} onClose={() => setGuiaModal(null)} />
    </>
  );
};

export default GuideList;