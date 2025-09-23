import type { Dificultad } from "../../common/EstadoDificultad";
import type { EstadoPartida } from "../../common/EstadoPartida";
import type { PartidaJugadorDto } from "./PartidaJugadorDto.types";
import type { CartaTableroDto } from "./CartaTableroDto.types";

export interface PartidaDto {
    partidaId: number;
    salaId: number;
    estado: EstadoPartida;
    dificultad: Dificultad;
    filas: number;
    columnas: number;
    duracionSegundos: number;
    iniciadaUtc: string;
    jugadorActualId: number | null;
    numeroTurno: number;
    ganadorId: number | null;
    puntajeGanador: number | null;
    jugadores: PartidaJugadorDto[];
    tablero: CartaTableroDto[];
}