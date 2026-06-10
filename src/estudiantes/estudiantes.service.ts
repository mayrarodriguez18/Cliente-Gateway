import { Injectable } from '@nestjs/common';
import { CreateEstudianteDto } from './dto/create-estudiante.dto';
import { UpdateEstudianteDto } from './dto/update-estudiante.dto';

@Injectable()
export class EstudiantesService {
  
  create(createEstudianteDto: CreateEstudianteDto) {
    
    return { message: 'Estudiante creado', data: createEstudianteDto };
  }

  findAll() {
    return `Esta acción retorna todos los estudiantes`;
  }

  findOne(id: number) {
    return `Esta acción retorna al estudiante con ID: #${id}`;
  }

  update(id: number, updateEstudianteDto: UpdateEstudianteDto) {
    return { message: `Estudiante #${id} actualizado`, updateEstudianteDto };
  }

  remove(id: number) {
    
    return { deleted: true, message: `El estudiante #${id} ha sido eliminado` };
  }
}