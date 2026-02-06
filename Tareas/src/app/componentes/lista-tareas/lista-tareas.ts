import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Tarea } from '../../modelos/tarea.modelo';
import { NgClass } from "../../../../node_modules/@angular/common/types/_common_module-chunk";

@Component({
  selector: 'app-lista-tareas',
  imports: [NgClass],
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


  
 
