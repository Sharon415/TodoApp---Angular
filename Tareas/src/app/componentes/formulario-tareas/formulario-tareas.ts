import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Tarea } from '../../modelos/tarea.modelo';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-formulario-tareas',
  imports: [ReactiveFormsModule],
  templateUrl: './formulario-tareas.html',
})
export class FormularioTareas {
[x: string]: any; 

  @Input() tareaEditar?: Tarea;
  @Output() guardar = new EventEmitter<Tarea>();

  formulario: FormGroup;

  constructor(private fb: FormBuilder){

    this.formulario = this.fb.group({
      titulo: ['', Validators.required],
      descripcion: [''],
      estado: ['pendiente', Validators.required]
    });

  }
  
  ngOnChanges(){
    if(this.tareaEditar){
      this.formulario.patchValue(this.tareaEditar);
    }
  }

  enviar(){
    if (this.formulario.valid){
      this.guardar.emit({
        ...this.tareaEditar,
        ...this.formulario.value
      });
      this.formulario.reset({ estado: 'pendiente' })
    }
  }


}
