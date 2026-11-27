import { Injectable } from '@nestjs/common';
import type { Atencion } from '../dto/atencion';
import type { AtencionApi, Prevision } from '../dto/atencion-api';

const porcentajeCopago: Record<Prevision, number> = {
  FONASA: 20,
  ISAPRE: 30,
  PARTICULAR: 100,
};

@Injectable()
export class AtencionesMapper {
  toAtencion(atencion: AtencionApi): Atencion {
    return {
      id: atencion.id,
      paciente: this.abreviarNombre(atencion.pacienteNombre, atencion.pacienteApellido),
      medico: this.abreviarNombre(atencion.medicoNombre, atencion.medicoApellido),
      especialidad: atencion.especialidad.toLowerCase(),
      fechaHora: atencion.fechaHora,
      prevision: atencion.prevision,
      copago: (atencion.valorConsulta * porcentajeCopago[atencion.prevision]) / 100,
      estado: atencion.estado,
    };
  }

  private abreviarNombre(nombre: string, apellido: string): string {
    return `${nombre.trim().charAt(0).toUpperCase()}. ${apellido.trim()}`;
  }
}
