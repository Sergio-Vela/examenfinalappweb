import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/sequelize";

export class Tarea extends Model {
    public id!: number;
    public nombre!: string;
    public detalle!: string;
    public estadoId!: number;
    public proyectoId!: number;
}

Tarea.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        nombre: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        detalle: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        estadoId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        proyectoId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        }
    },
    {
        sequelize,
        tableName: "tareas",
        timestamps: false,
    }
);