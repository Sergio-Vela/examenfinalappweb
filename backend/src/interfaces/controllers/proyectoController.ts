import { Request, Response } from "express";
import { ProyectoServiceImpl } from "../../infrastructure/services/proyectoServiceImpl";

const proyectoService = new ProyectoServiceImpl();

export class ProyectoController {
    async createProyecto(req: Request, res: Response) {
        const { nombre, detalle } = req.body;
        try {
            const proyecto = await proyectoService.createProyecto(nombre, detalle);
            res.status(201).json(proyecto);
        } catch (error) {
            console.error("Error creating proyecto:", error);
            res.status(500).json({ error: "Failed to create proyecto" });
        }
    }

    async getProyectos(req: Request, res: Response) {
        try {
            const proyectos = await proyectoService.getProyectos();
            res.status(200).json(proyectos);
        } catch (error) {
            console.error("Error fetching proyectos:", error);
            res.status(500).json({ error: "Failed to fetch proyectos" });
        }
    }

    async getProyectoById(req: Request, res: Response) {
        const { id } = req.params;
        try {
            const proyecto = await proyectoService.getProyectoById(Number(id));
            if (!proyecto) {
                res.status(404).json({ error: "Proyecto not found" });
            } else {
                res.status(200).json(proyecto);
            }
        } catch (error) {
            console.error("Error fetching proyecto:", error);
            res.status(500).json({ error: "Failed to fetch proyecto" });
        }
    }

    async updateProyecto(req: Request, res: Response) {
        const { id } = req.params;
        const { nombre, detalle } = req.body;
        try {
            const proyecto = await proyectoService.updateProyecto(Number(id), nombre, detalle);
            if (!proyecto) {
                res.status(404).json({ error: "Proyecto not found" });
            } else {
                res.status(200).json(proyecto);
            }
        } catch (error) {
            console.error("Error updating proyecto:", error);
            res.status(500).json({ error: "Failed to update proyecto" });
        }
    }

    async deleteProyecto(req: Request, res: Response) {
        const { id } = req.params;
        try {
            const success = await proyectoService.deleteProyecto(Number(id));
            if (success) {
                res.status(200).json({ message: "Proyecto deleted successfully" });
            } else {
                res.status(404).json({ error: "Proyecto not found" });
            }
        } catch (error) {
            console.error("Error deleting proyecto:", error);
            res.status(500).json({ error: "Failed to delete proyecto" });
        }
    }
}
