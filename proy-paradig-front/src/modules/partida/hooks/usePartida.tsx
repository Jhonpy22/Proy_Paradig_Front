import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import {
  cambiarTurno,
  createPartida,
  getPartida,
} from "../services/PartidaService";
import type {
  IniciarPartida,
  VoltearCartaRequest,
} from "../../../models/Index";

export function useCreatePartida() {
  const queryClient = useQueryClient(); //Se usa para cachear los datos de la partida

  return useMutation({
    // 1) Llama a getPartida con los datos de la partida
    mutationFn: async (params: IniciarPartida) => {
      return await createPartida(params);
    },

    // 2) En éxito, puedes cachear los datos de la partida
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["partidas"] });
    },

    // 3) En error, muestra el error
    onError: (err) => {
      console.error("Login partida failed:", err);
    },
  });
}

export function useGetPartida(id: number) {
  return useQuery({
    queryKey: ["partidas", id],
    queryFn: () => getPartida(id),
  });
}

export function useCambiarTurno() {
  const queryClient = useQueryClient(); //Se usa para cachear los datos de la partida

  return useMutation({
    // 1) Llama a getPartida con los datos de la partida
    mutationFn: async (params: VoltearCartaRequest) => {
      return await cambiarTurno(params);
    },

    // 2) En éxito, puedes cachear los datos de la partida
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["partidas"] });
    },

    // 3) En error, muestra el error
    onError: (err) => {
      console.error("Login partida failed:", err);
    },
  });
}
