import { Proyecto } from "../../infrastructure/models/proyectoModel";

export interface ProyectoService {
    createProyecto(nombre: string, detalle: string): Promise<Proyecto>;
    getProyectos(): Promise<Proyecto[]>;
    getProyectoById(id: number): Promise<Proyecto | null>;
    updateProyecto(id: number, nombre?: string, detalle?: string): Promise<Proyecto | null>;
    deleteProyecto(id: number): Promise<boolean>;
}
