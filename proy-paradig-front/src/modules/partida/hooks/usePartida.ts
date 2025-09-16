import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import {
  createAbonado,
  getAbonados,
  updateAbonado,
  deleteAbonado,
} from "../Api/AbonadosApi";
import type {
  CreateAbonado,
  UpdateAbonado,
  DeleteAbonado,
} from "../Interfaces/abonados.interface";

export function useCreateAbonado() {
  const queryClient = useQueryClient(); //Se usa para cachear los datos del abonado

  return useMutation({
    // 1) Llama a getAbonado con los datos del abonado
    mutationFn: async (params: CreateAbonado) => {
      return await createAbonado(params);
    },

    // 2) En éxito, puedes cachear los datos del abonado
    onSuccess: (abonado) => {
      queryClient.setQueryData(["abonado"], abonado);
    },

    // 3) En error, muestra el error
    onError: (err) => {
      console.error("Login abonado failed:", err);
    },
  });
}

export function useGetAbonados() {
  return useQuery({
    queryKey: ["abonados"],
    queryFn: getAbonados,
  });
}

export function useDeleteAbonado() {
  const queryClient = useQueryClient(); //Se usa para invalidar la cache

  return useMutation({
    mutationFn: async (num_medidor: number) => {
      return await deleteAbonado(num_medidor);
    },
    onSuccess: () => {
      alert("Abonado eliminado correctamente.");
      queryClient.invalidateQueries(["abonados"]); // Invalida y vuelve a obtener la lista de abonados
    },
    onError: (err) => {
      console.error("Delete abonado failed:", err);
    },
  });
}

export function useUpdateAbonado() {
  const queryClient = useQueryClient(); //Se usa para invalidar la cache

  return useMutation({
    mutationFn: async (abonadoData: UpdateAbonado) => {
      return await updateAbonado(abonadoData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["abonados"]);
    },
    onError: (err) => {
      console.error("Update abonado failed:", err);
    },
  });
}
