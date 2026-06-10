import { Injectable } from '@nestjs/common';

@Injectable()
export class DocentesService {
  private docentes: any[] = []; 

  create(data: any) {
    const nuevo = { id: Math.floor(Math.random() * 10000), ...data };
    this.docentes.push(nuevo);
    return nuevo;
  }

  findAll() {
    return this.docentes;
  }

  update(id: number, data: any) {
    const index = this.docentes.findIndex(d => d.id === id);
    
    if (index !== -1) {
      // Actualizamos el objeto mezclando los datos viejos con los nuevos
      // Mantenemos el ID original pase lo que pase
      this.docentes[index] = { ...this.docentes[index], ...data, id };
      console.log('Docente actualizado:', this.docentes[index]);
      return this.docentes[index];
    }
    
    console.log('No se encontró el docente con ID:', id);
    return null;
  }

  remove(id: number) {
    this.docentes = this.docentes.filter(d => d.id !== id);
    return { success: true };
  }
}