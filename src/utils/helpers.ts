import type { EstadoGuia } from '../types';

export const FLUJO: EstadoGuia[] = ['pendiente', 'transito', 'entregado'];

export const ETIQUETAS: Record<EstadoGuia, string> = {
  pendiente: 'Pendiente',
  transito: 'En tránsito',
  entregado: 'Entregado',
};

export function ahora(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function obtenerSiguienteEstado(actual: EstadoGuia): EstadoGuia | null {
  const idx = FLUJO.indexOf(actual);
  if (idx === -1 || idx === FLUJO.length - 1) return null;
  return FLUJO[idx + 1];
}