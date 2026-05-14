import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/sequelize";

export class Proyecto extends Model {
    public id!: number;
    public nombre!: string;
    public detalle!: string;
}

Proyecto.init(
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
        }
    },
    {
        sequelize,
        tableName: "proyectos",
        timestamps: false,
    }
);