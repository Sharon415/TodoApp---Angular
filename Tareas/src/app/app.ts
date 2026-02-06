import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormularioTareas } from "./componentes/formulario-tareas/formulario-tareas";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,  FormularioTareas],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Tareas');
}
