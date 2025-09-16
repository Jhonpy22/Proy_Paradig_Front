import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { createPartida, getPartida } from "../services/PartidaService";
/*
export function useCreatePartida() {
  const queryClient = useQueryClient(); //Se usa para cachear los datos de la partida

  return useMutation({
    // 1) Llama a getPartida con los datos de la partida
    mutationFn: async (id, dificultad) => {
      return await createPartida({ id, dificultad });
    },

    // 2) En éxito, puedes cachear los datos de la partida
    onSuccess: () => {
      queryClient.invalidateQueries(["partidas"]);
    },

    // 3) En error, muestra el error
    onError: (err) => {
      console.error("Login partida failed:", err);
    },
  });
}*/

export function useGetPartida(id: number) {
  return useQuery({
    queryKey: ["partida", id],
    queryFn: () => getPartida(id),
  });
}
