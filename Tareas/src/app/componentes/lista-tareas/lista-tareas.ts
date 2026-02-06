import { Component, EventEmitter, Input, output, Output } from '@angular/core';
import { Tarea } from '../../modelos/tarea.modelo';

@Component({
  selector: 'app-lista-tareas',
  imports: [],
  templateUrl: './lista-tareas.html',
})
export class ListaTareas {

  @Input() tareas: Tarea[] = [];
  @Output() editar = new EventEmitter<Tarea>();
  @Output() eliminar = new EventEmitter<number>();

  confirmarEliminar(id: number){
    const confirmacion = confirm('Deseas eliminar esta tarea?');
    if (confirmacion){
      this.eliminar.emit(id);
    }
      


    }
  }


  
 
