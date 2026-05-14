import { Router } from "express";
import { TareaController } from "../controllers/tareaController";

const tareaController = new TareaController();
export const tareaRoutes = Router();

tareaRoutes.get("/tareas", (req, res) => tareaController.getTareas(req, res));
tareaRoutes.get("/tareas/:id", (req, res) => tareaController.getTareaById(req, res));
tareaRoutes.get("/tareas/estado/:id", (req, res) => tareaController.getTareasByEstado(req, res));
tareaRoutes.post("/tareas", (req, res) => tareaController.createTarea(req, res));
tareaRoutes.put("/tarea/:id", (req, res) => tareaController.updateTarea(req, res));
tareaRoutes.delete("/tareas/:id", (req, res) => tareaController.deleteTarea(req, res));

export default tareaRoutes;
