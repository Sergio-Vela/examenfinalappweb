import { Tarea } from "../models/tareaModel";
import type { TareaService } from "../../domain/services/tareaService";

export class TareaServiceImpl implements TareaService {
    async createTarea(nombre: string, detalle: string, estadoId: number, proyectoId: number): Promise<Tarea> {
        return await Tarea.create({ nombre, detalle, estadoId, proyectoId });
    }

    async getTareas(): Promise<Tarea[]> {
        return await Tarea.findAll();
    }

    async getTareaById(id: number): Promise<Tarea | null> {
        return await Tarea.findByPk(id);
    }

    async getTareasByEstadoId(estadoId: number): Promise<Tarea[]> {
        return await Tarea.findAll({ where: { estadoId } });
    }

    async updateTarea(
        id: number,
        nombre?: string,
        detalle?: string,
        estadoId?: number,
        proyectoId?: number
    ): Promise<Tarea | null> {
        const tarea = await Tarea.findByPk(id);
        if (!tarea) return null;
        const updateData: any = {};
        if (nombre !== undefined) updateData.nombre = nombre;
        if (detalle !== undefined) updateData.detalle = detalle;
        if (estadoId !== undefined) updateData.estadoId = estadoId;
        if (proyectoId !== undefined) updateData.proyectoId = proyectoId;
        await tarea.update(updateData);
        return tarea;
    }

    async deleteTarea(id: number): Promise<boolean> {
        const deleted = await Tarea.destroy({ where: { id } });
        return deleted > 0;
    }
}
