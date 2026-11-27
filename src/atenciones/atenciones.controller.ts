import { Controller, Get, Param } from '@nestjs/common';
import type { Atencion } from '../dto/atencion';
import { AtencionesMapper } from '../utils/atenciones-mapper';
import { AtencionesService } from './atenciones.service';

@Controller('atenciones')
export class AtencionesController {
  constructor(
    private readonly atencionesService: AtencionesService,
    private readonly atencionesMapper: AtencionesMapper,
  ) {}

  @Get()
  async obtenerTodas(): Promise<Atencion[]> {
    const atenciones = await this.atencionesService.obtenerTodas();
    return atenciones.map((atencion) => this.atencionesMapper.toAtencion(atencion));
  }

  @Get(':id')
  async obtenerPorId(@Param('id') id: string): Promise<Atencion> {
    const atencion = await this.atencionesService.obtenerPorId(id);
    return this.atencionesMapper.toAtencion(atencion);
  }
}
