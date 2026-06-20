import { useEffect } from 'react';
import { Guia } from '../../types';
import { ETIQUETAS } from '../../utils/helpers';

interface Props {
  guia: Guia | null;
  onClose: () => void;
}

const HistoryModal = ({ guia, onClose }: Props) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  if (!guia) return null;

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal aria-labelledby="modal-title">
        <div className="modal-header">
          <h3 id="modal-title">Historial · {guia.numero}</h3>
          <button className="modal-close" onClick={onClose} aria-label="Cerrar">&times;</button>
        </div>
        <div className="modal-body">
          <ul>
            {guia.historial.map((h, i) => (
              <li key={i}>
                <span className="hist-estado">{i + 1}. {ETIQUETAS[h.estado]}</span>
                <span className="hist-fecha">{h.fecha}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default HistoryModal;