import { useParams } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { getHubConnection } from "../api/signalr";
import { useGameHub } from "../hooks/useSignalR";
import type { JugadorSalaDto } from "../models/Index";
import api from "../api/apiConfig";
import { Link } from "@tanstack/react-router";
import { useSignalRContext } from "../contexts/SignalRContext";

interface SalaResponse {
  jugadores: JugadorSalaDto[];
}

export default function LobbyPage() {
  const { salaId } = useParams({ from: "/lobby/$salaId" });
  const [jugadores, setJugadores] = useState<JugadorSalaDto[]>([]);
  const [loading, setLoading] = useState(true);

  const { codigoSala, setCodigoSala } = useSignalRContext(); // ← Cambiar 'id' por 'idSala'
  useEffect(() => {
    setCodigoSala(salaId);
  }, [salaId, setCodigoSala]);

  console.log("ID de sala seteado desde LobbyPage:", codigoSala);

  useGameHub({
    onPlayerJoined: () => {
      cargarJugadores();
    },
  });

  const cargarJugadores = async () => {
    try {
      const response = await api.get<SalaResponse>(
        `/api/salas/codigo/${salaId}`
      );
      setJugadores(response.data.jugadores);
      setLoading(false);
    } catch (error) {
      console.error("Error al cargar jugadores:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    const connection = getHubConnection();

    const joinRoom = async () => {
      try {
        if (connection.state === "Connected") {
          await connection.invoke("JoinRoom", salaId);
          console.log(`Unido a la sala ${salaId}`);
        }
        await cargarJugadores();
      } catch (error) {
        console.error("Error al unirse a la sala:", error);
        setLoading(false);
      }
    };

    if (connection.state === "Disconnected") {
      connection.start().then(joinRoom);
    } else {
      joinRoom();
    }
  }, [salaId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-xl">Cargando sala...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 px-4 text-center">
      <h1 className="text-4xl font-extrabold text-gray-800 mb-6 drop-shadow-md">
        Sala de Espera
      </h1>

      <div className="bg-gray-900 text-white font-mono text-lg px-6 py-3 rounded-xl shadow-lg mb-6 tracking-widest select-all">
        Código de Sala: {salaId}
      </div>

      <div className="w-full max-w-md bg-white rounded-lg shadow-xl p-6 mb-6 border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Jugadores conectados ({jugadores.length})
        </h2>
        {jugadores.length > 0 ? (
          <ul className="space-y-2">
            {jugadores.map((jugador) => (
              <li
                key={`jugador-${jugador.jugadorId}`}
                className="bg-gray-100 text-gray-800 px-4 py-2 rounded-md shadow-sm"
              >
                {jugador.nombre}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-400 italic">Aún no hay jugadores.</p>
        )}
      </div>

      <p className="text-gray-500 text-lg animate-pulse">
        Esperando a más jugadores...
      </p>
      <Link
        className="mt-8 bg-green-500 hover:bg-green-600 hover:scale-110 px-6 py-3 rounded-md text-white font-semibold transition-transform"
        to={`/seleccion-nivel?salaId=${salaId}`}
      >
        Seleccion nivel
      </Link>
    </div>
  );
}
