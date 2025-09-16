import { api } from "../../../api/apiConfig";

export async function createPartida(salaId: number, dificultad: number) {
  const { data } = await api.post("/Partidas", {
    salaId,
    dificultad,
  });
  return data.abonado;
}

export async function getPartida(id: number) {
  const { data } = await api.get(`api/Partidas/${id}`);
  return data;
}
