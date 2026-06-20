export type EstadoGuia = 'pendiente' | 'transito' | 'entregado';

export interface HistorialEntry {
  estado: EstadoGuia;
  fecha: string;
}

export interface Guia {
  numero: string;
  origen: string;
  destino: string;
  destinatario: string;
  fecha: string;
  estado: EstadoGuia;
  ultimaActualizacion: string;
  historial: HistorialEntry[];
}

export interface FormData {
  numero: string;
  origen: string;
  destino: string;
  destinatario: string;
  fecha: string;
  estado: EstadoGuia;
}