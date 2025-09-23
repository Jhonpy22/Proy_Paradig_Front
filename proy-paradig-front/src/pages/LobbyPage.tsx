import { useParams, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, useCallback } from "react";
import { getHubConnection } from "../api/signalr";
import { useGameHub } from "../hooks/useSignalR";
import type { JugadorSalaDto } from "../models/Index";
import api from "../api/apiConfig";
import { Link } from "@tanstack/react-router";
import CopyableCode from "../components/CopyableCode";
import { useSignalRContext } from "../contexts/SignalRContext"; // Ajusta la ruta según tu proyecto

interface SalaResponse {
  jugadores: JugadorSalaDto[];
}

export default function LobbyPage() {
  const { salaId } = useParams({ from: "/lobby/$salaId" });
  const navigate = useNavigate();
  const [jugadores, setJugadores] = useState<JugadorSalaDto[]>([]);
  const [loading, setLoading] = useState(true);
  const { setIdSala } = useSignalRContext();

  interface GameEventData {
    dificultad?: number;
    redirectUrl?: string;
  }

  useGameHub({
    onPlayerJoined: () => cargarJugadores(),
    onGameStarted: (gameData: GameEventData) => {
      // Si estamos todavía en el lobby y se inició la partida, redirigir
      if (gameData?.dificultad !== undefined) {
        let redirectUrl = '';
        switch (gameData.dificultad) {
          case 0: redirectUrl = `/nivel-facil/${salaId}`; break;
          case 1: redirectUrl = `/nivel-medio/${salaId}`; break;
          case 2: redirectUrl = `/nivel-dificil/${salaId}`; break;
          default: return;
        }
        navigate({ to: redirectUrl });
      } else if (gameData?.redirectUrl) {
        navigate({ to: gameData.redirectUrl });
      }
    },
  onGameUpdated: (gameData: GameEventData) => {
      // Algunos backends emiten solo GameUpdated al iniciar; manejamos igual
      if (gameData?.dificultad !== undefined) {
        let redirectUrl = '';
        switch (gameData.dificultad) {
          case 0: redirectUrl = `/nivel-facil/${salaId}`; break;
          case 1: redirectUrl = `/nivel-medio/${salaId}`; break;
          case 2: redirectUrl = `/nivel-dificil/${salaId}`; break;
          default: return;
        }
        navigate({ to: redirectUrl });
      }
    }
  });

  const cargarJugadores = useCallback(async () => {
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
  }, [salaId]);

  useEffect(() => {
    const connection = getHubConnection();

    const joinRoom = async () => {
      try {
        if (connection.state === "Connected") {
          await connection.invoke("JoinRoom", salaId);
          setIdSala(salaId);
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
  }, [salaId, cargarJugadores, setIdSala]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-xl">Cargando sala...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center bg-gradient-to-br from-gray-950 via-slate-900 to-gray-900 text-white">
      <h1 className="text-5xl font-extrabold mb-10 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-emerald-400 to-fuchsia-400 drop-shadow">Sala de Espera</h1>
      <div className="mb-8">
        <CopyableCode value={salaId} label="Código" />
      </div>
      <div className="w-full max-w-md relative overflow-hidden rounded-2xl backdrop-blur-xl bg-gray-800/60 border border-white/10 shadow-2xl p-6 mb-8 text-left">
        <div className="absolute -top-16 -left-10 w-52 h-52 bg-cyan-500/10 blur-3xl rounded-full" />
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">👥 Jugadores conectados <span className="text-cyan-300">({jugadores.length})</span></h2>
        {jugadores.length > 0 ? (
          <ul className="space-y-2">
            {jugadores.map(jugador => (
              <li key={`jugador-${jugador.jugadorId}`} className="px-4 py-2 rounded-lg bg-gray-900/50 border border-white/10 text-sm flex items-center justify-between">
                <span>{jugador.nombre}</span>
                <span className="text-[10px] uppercase tracking-wider text-gray-400">ID {jugador.jugadorId}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-400 italic">Aún no hay jugadores.</p>
        )}
      </div>
      <p className="text-sm text-gray-400 mb-6 animate-pulse">Esperando a más jugadores...</p>
      <Link
        className="relative overflow-hidden bg-gradient-to-r from-emerald-500 to-cyan-600 px-8 py-4 rounded-xl font-semibold tracking-wide shadow-xl hover:shadow-emerald-500/30 hover:from-emerald-400 hover:to-cyan-500 transition-all disabled:opacity-60"
        to={`/seleccion-nivel/${salaId}`}
      >
        <span className="relative z-10">Seleccion nivel</span>
        <div className="absolute inset-0 opacity-0 hover:opacity-20 transition bg-[radial-gradient(circle_at_center,white,transparent)]" />
      </Link>
    </div>
  );
}
