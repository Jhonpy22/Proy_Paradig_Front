import { api } from "../../../api/apiConfig";

export interface CrearSalaRequest {
  nombreJugador: string;
  maxJugadores: number;
}

export const crearSala = async (payload: CrearSalaRequest) => {
  const { data } = await api.post("/api/salas", payload);
  return data;
};

export async function unirseSala(data: {
  nombreJugador: string;
  codigoIngreso: string;
}) {
  const response = await api.post("/api/salas/unirse", data);
  return response.data;
}
