import { Request, Response } from "express";
import { TareaServiceImpl } from "../../infrastructure/services/tareaServiceImpl";

const tareaService = new TareaServiceImpl();

export class TareaController {
    async createTarea(req: Request, res: Response) {
        const { nombre, detalle, estadoId, proyectoId } = req.body;
        try {
            const tarea = await tareaService.createTarea(nombre, detalle, Number(estadoId), Number(proyectoId));
            res.status(201).json(tarea);
        } catch (error) {
            console.error("Error creating tarea:", error);
            res.status(500).json({ error: "Failed to create tarea" });
        }
    }

    async getTareas(req: Request, res: Response) {
        try {
            const tareas = await tareaService.getTareas();
            res.status(200).json(tareas);
        } catch (error) {
            console.error("Error fetching tareas:", error);
            res.status(500).json({ error: "Failed to fetch tareas" });
        }
    }

    async getTareaById(req: Request, res: Response) {
        const { id } = req.params;
        try {
            const tarea = await tareaService.getTareaById(Number(id));
            if (!tarea) {
                res.status(404).json({ error: "Tarea not found" });
            } else {
                res.status(200).json(tarea);
            }
        } catch (error) {
            console.error("Error fetching tarea:", error);
            res.status(500).json({ error: "Failed to fetch tarea" });
        }
    }

    async getTareasByEstado(req: Request, res: Response) {
        const { id } = req.params;
        try {
            const tareas = await tareaService.getTareasByEstadoId(Number(id));
            res.status(200).json(tareas);
        } catch (error) {
            console.error("Error fetching tareas by estado:", error);
            res.status(500).json({ error: "Failed to fetch tareas by estado" });
        }
    }

    async updateTarea(req: Request, res: Response) {
        const { id } = req.params;
        const { nombre, detalle, estadoId, proyectoId } = req.body;
        try {
            const tarea = await tareaService.updateTarea(
                Number(id),
                nombre,
                detalle,
                estadoId !== undefined ? Number(estadoId) : undefined,
                proyectoId !== undefined ? Number(proyectoId) : undefined
            );
            if (!tarea) {
                res.status(404).json({ error: "Tarea not found" });
            } else {
                res.status(200).json(tarea);
            }
        } catch (error) {
            console.error("Error updating tarea:", error);
            res.status(500).json({ error: "Failed to update tarea" });
        }
    }

    async deleteTarea(req: Request, res: Response) {
        const { id } = req.params;
        try {
            const success = await tareaService.deleteTarea(Number(id));
            if (success) {
                res.status(200).json({ message: "Tarea deleted successfully" });
            } else {
                res.status(404).json({ error: "Tarea not found" });
            }
        } catch (error) {
            console.error("Error deleting tarea:", error);
            res.status(500).json({ error: "Failed to delete tarea" });
        }
    }
}
