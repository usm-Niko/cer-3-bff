import type { Prevision } from './atencion-api';

export interface Atencion {
  id: string;
  paciente: string;
  medico: string;
  especialidad: string;
  fechaHora: string;
  prevision: Prevision;
  copago: number;
  estado: string;
}
