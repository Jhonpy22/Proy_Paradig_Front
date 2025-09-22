import { useState } from "react";
import { crearSala } from "../modules/sala/services/salaService";
import { useNavigate } from "@tanstack/react-router";
import { useSignalRContext } from "../providers/SignalRProvider";

const CrearSalaPage = () => {
  const [nombreJugador, setNombreJugador] = useState("");
  const [maxJugadores, setMaxJugadores] = useState(4);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { idSala, setIdSala } = useSignalRContext();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const sala = await crearSala({
        nombreJugador,
        maxJugadores,
      });
      navigate({ to: `/lobby/${sala.codigoIngreso}` });
      setIdSala(sala.salaId);
      console.log("Sala creada desde el inicio con ID:", idSala);
    } catch (error) {
      console.error("Error al crear sala:", error);
      alert("Error al crear la sala");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 px-4">
      <h1 className="text-3xl font-bold mb-8">Crear Sala</h1>
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md"
      >
        <div className="mb-4">
          <label htmlFor="name" className="block mb-1 font-medium">
            Tu Nombre
          </label>
          <input
            id="name"
            type="text"
            required
            value={nombreJugador}
            onChange={(e) => setNombreJugador(e.target.value)}
            className="w-full border px-4 py-2 rounded-md"
            placeholder="Ingresa tu nombre"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="max" className="block mb-1 font-medium">
            Máx. Jugadores
          </label>
          <select
            id="max"
            value={maxJugadores}
            onChange={(e) => setMaxJugadores(Number(e.target.value))}
            className="w-full border px-4 py-2 rounded-md"
          >
            {[2, 3, 4].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white w-full py-2 rounded-md hover:bg-blue-700"
        >
          {loading ? "Creando sala..." : "Crear Sala"}
        </button>
      </form>
    </div>
  );
};

export default CrearSalaPage;
