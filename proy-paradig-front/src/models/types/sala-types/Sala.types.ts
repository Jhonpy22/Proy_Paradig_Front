import type { EstadoSala } from "../../common/EstadoSala";
import type { JugadorSalaDto } from "./JugadorSala.types";

export interface SalaDto {
    salaId: number;
    anfitrionId: number;
    codigoIngreso: string;
    estado: EstadoSala; 
    dificultad: number;
    jugadores: JugadorSalaDto[];
    maxJugadores: number;
}
