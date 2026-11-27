import { Module } from '@nestjs/common';
import { AtencionesController } from './atenciones/atenciones.controller';
import { AtencionesService } from './atenciones/atenciones.service';
import { AtencionesMapper } from './utils/atenciones-mapper';

@Module({
  controllers: [AtencionesController],
  providers: [AtencionesService, AtencionesMapper],
})
export class AppModule {}
