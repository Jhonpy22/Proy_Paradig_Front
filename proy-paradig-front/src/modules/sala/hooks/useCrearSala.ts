import { useState } from "react";
import { crearSala, type CrearSalaRequest } from "../services/salaService";

export const useCrearSala = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCrearSala = async (payload: CrearSalaRequest) => {
    try {
      setLoading(true);
      setError(null);
      const data = await crearSala(payload);
      return data;
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Error al crear sala");
      }
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { handleCrearSala, loading, error };
};
