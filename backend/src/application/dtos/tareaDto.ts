export interface TareaCreateData {
    nombre: string;
    detalle: string;
    estadoId: number;
    proyectoId: number;
}

export interface TareaUpdateData {
    nombre?: string;
    detalle?: string;
    estadoId?: number;
    proyectoId?: number;
}
