import { Router } from "express";
import { ProyectoController } from "../controllers/proyectoController";

const proyectoController = new ProyectoController();
export const proyectoRoutes = Router();

proyectoRoutes.post("/proyectos", (req, res) => proyectoController.createProyecto(req, res));
proyectoRoutes.get("/proyectos", (req, res) => proyectoController.getProyectos(req, res));
proyectoRoutes.get("/proyectos/:id", (req, res) => proyectoController.getProyectoById(req, res));
proyectoRoutes.put("/proyecto/:id", (req, res) => proyectoController.updateProyecto(req, res));
proyectoRoutes.delete("/proyectos/:id", (req, res) => proyectoController.deleteProyecto(req, res));

export default proyectoRoutes;
