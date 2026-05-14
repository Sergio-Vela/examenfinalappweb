import { Proyecto } from "../models/proyectoModel";
import type { ProyectoService } from "../../domain/services/proyectoService";

export class ProyectoServiceImpl implements ProyectoService {
    async createProyecto(nombre: string, detalle: string): Promise<Proyecto> {
        return await Proyecto.create({ nombre, detalle });
    }

    async getProyectos(): Promise<Proyecto[]> {
        return await Proyecto.findAll();
    }

    async getProyectoById(id: number): Promise<Proyecto | null> {
        return await Proyecto.findByPk(id);
    }

    async updateProyecto(id: number, nombre?: string, detalle?: string): Promise<Proyecto | null> {
        const proyecto = await Proyecto.findByPk(id);
        if (!proyecto) return null;
        const updateData: any = {};
        if (nombre !== undefined) updateData.nombre = nombre;
        if (detalle !== undefined) updateData.detalle = detalle;
        await proyecto.update(updateData);
        return proyecto;
    }

    async deleteProyecto(id: number): Promise<boolean> {
        const deleted = await Proyecto.destroy({ where: { id } });
        return deleted > 0;
    }
}
