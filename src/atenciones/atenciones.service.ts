import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import axios from 'axios';
import type { AtencionApi } from '../dto/atencion-api';

@Injectable()
export class AtencionesService {
  private readonly api = axios.create({
    baseURL: process.env.API_CENTRAL_URL ?? 'http://localhost:3001/api',
    timeout: 3000,
  });

  obtenerTodas(): Promise<AtencionApi[]> {
    return this.consultar<AtencionApi[]>('/atenciones');
  }

  obtenerPorId(id: string): Promise<AtencionApi> {
    return this.consultar<AtencionApi>(`/atenciones/${encodeURIComponent(id)}`, id);
  }

  private async consultar<T>(ruta: string, id?: string): Promise<T> {
    try {
      const { data } = await this.api.get<T>(ruta);
      return data;
    } catch (error: unknown) {
      if (id !== undefined && axios.isAxiosError(error) && error.response?.status === 404) {
        throw new NotFoundException('No se encontró la atención solicitada.');
      }

      throw new InternalServerErrorException('No fue posible consultar el sistema central.');
    }
  }
}
