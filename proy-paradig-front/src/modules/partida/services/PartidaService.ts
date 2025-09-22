import api from "../../../api/apiConfig";
import type {
  IniciarPartida,
  VoltearCartaRequest,
} from "../../../models/Index";

export async function createPartida({ salaId, dificultad }: IniciarPartida) {
  const { data } = await api.post("api/partidas/iniciar", {
    salaId,
    dificultad,
  });
  return data.abonado;
}

export async function getPartida(id: number) {
  const { data } = await api.get(`api/partidas/${id}`);
  return data;
}

export async function cambiarTurno({
  partidaId,
  nombreJugador,
  indice,
}: VoltearCartaRequest) {
  const { data } = await api.post("api/turnos/voltear", {
    partidaId,
    nombreJugador,
    indice,
  });
  return data.abonado;
}
