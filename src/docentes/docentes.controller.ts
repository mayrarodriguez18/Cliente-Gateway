import { Controller, Get, Post, Body, Put, Param, Delete } from '@nestjs/common';
import { DocentesService } from './docentes.service';

@Controller('docentes')
export class DocentesController {
  constructor(private readonly docentesService: DocentesService) {}

  @Post()
  create(@Body() data: any) {
    return this.docentesService.create(data);
  }

  @Get()
  findAll() {
    return this.docentesService.findAll();
  }

  // IMPORTANTE: Este es el que permite actualizar
  @Put(':id')
  update(@Param('id') id: string, @Body() data: any) {
    // El +id lo convierte de "123" a 123
    return this.docentesService.update(+id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.docentesService.remove(+id);
  }
}