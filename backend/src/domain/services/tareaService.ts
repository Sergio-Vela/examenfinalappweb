import { Tarea } from "../../infrastructure/models/tareaModel";

export interface TareaService {
    createTarea(nombre: string, detalle: string, estadoId: number, proyectoId: number): Promise<Tarea>;
    getTareas(): Promise<Tarea[]>;
    getTareaById(id: number): Promise<Tarea | null>;
    getTareasByEstadoId(estadoId: number): Promise<Tarea[]>;
    updateTarea(id: number, nombre?: string, detalle?: string, estadoId?: number, proyectoId?: number): Promise<Tarea | null>;
    deleteTarea(id: number): Promise<boolean>;
}
