
import { Estado } from "./estadomodel";
import { Proyecto } from "./proyectoModel";
import { Tarea } from "./tareaModel";

export const registerModels = () => {

    Proyecto.hasMany(Tarea, { foreignKey: "proyectoId", as: "tareas" });
    Tarea.belongsTo(Proyecto, { foreignKey: "proyectoId", as: "proyecto" });

    Estado.hasMany(Tarea, { foreignKey: "estadoId", as: "tareas" });
    Tarea.belongsTo(Estado, { foreignKey: "estadoId", as: "estado" });

    return { Estado, Proyecto, Tarea };
}