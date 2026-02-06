import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormularioTarea } from "./componentes/formulario-tareas/formulario-tarea";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormularioTarea],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Tareas');
}
