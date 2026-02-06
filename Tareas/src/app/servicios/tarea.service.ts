import { HttpClient } from "@angular/common/http";
import { Tarea } from "../modelos/tarea.modelo";
import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root'
})
export class TareaServicio{
    private apiUrl = 'http://localhost:3000/tareas';

    constructor(private http: HttpClient) { }

    obtenerTareas(){
        return this.http.get<Tarea[]>(this.apiUrl);
    }

    crearTarea(tarea: Tarea){
        return this.http.post<Tarea>(this.apiUrl, tarea);
    }

    actualizarTarea(tarea: Tarea){
        return this.http.put(`${this.apiUrl}/${tarea.id}`, tarea);
    }

    eliminarTarea(id: number){
        return this.http.delete(`${this.apiUrl}/${id}`);
    }
}