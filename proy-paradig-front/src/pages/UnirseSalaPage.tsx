import { useState } from "react";
import { unirseSala } from "../modules/sala/services/salaService";
import { useNavigate } from "@tanstack/react-router";

const UnirseSalaPage = () => {
  const [nombreJugador, setNombreJugador] = useState("");
  const [codigoIngreso, setCodigoIngreso] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const sala = await unirseSala({ nombreJugador, codigoIngreso });
      navigate({ to: `/lobby/${codigoIngreso}` });
    } catch (error) {
      console.error("Error al unirse a la sala:", error);
      alert("Error al unirse a la sala");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 px-4">
      <h1 className="text-3xl font-bold mb-8">Unirse a Sala</h1>
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md"
      >
        <div className="mb-4">
          <label htmlFor="name" className="block mb-1 font-medium">Tu Nombre</label>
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
          <label htmlFor="code" className="block mb-1 font-medium">Código de Sala</label>
          <input
            id="code"
            type="text"
            required
            value={codigoIngreso}
            onChange={(e) => setCodigoIngreso(e.target.value.toUpperCase())}
            className="w-full border px-4 py-2 rounded-md"
            placeholder="Ej: ABC123"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-green-600 text-white w-full py-2 rounded-md hover:bg-green-700"
        >
          {loading ? "Uniéndose..." : "Unirse a Sala"}
        </button>
      </form>
    </div>
  );
};

export default UnirseSalaPage;
