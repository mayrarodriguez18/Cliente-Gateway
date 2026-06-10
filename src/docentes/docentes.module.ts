import { Module } from '@nestjs/common';
import { DocentesController } from './docentes.controller';
import { DocentesService } from './docentes.service';

@Module({
  controllers: [DocentesController],
  providers: [DocentesService], // Agregamos el servicio aquí
})
export class DocentesModule {}