import { PlayerCard } from "../components/PlayerCard";
import GameHeader from "../components/GameHeader";
import GameResults from "../components/GameResults";
import TableroMedioConectado from "../../turnos/hooks/tableroMedioConectado";
import { useGameHub } from "../../../hooks/useSignalR";
import { useParams, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, useCallback } from "react";
import api from "../../../api/apiConfig";
import { getHubConnection } from "../../../api//signalr";
import type { PartidaDto } from "../../../models/types/partida-types/PartidaDto.types";
import type { PartidaJugadorDto } from "../../../models/types/partida-types/PartidaJugadorDto.types";

const NivelMedio = () => {
  const { salaId } = useParams({ from: "/nivel-medio/$salaId" });
  const navigate = useNavigate();
  const [partidaId, setPartidaId] = useState<number | null>(null);
  const [gameState, setGameState] = useState<PartidaDto | null>(null);
  const [, setSalaIdFromAPI] = useState<number | null>(null);
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);
  const [nombreJugadorActual, setNombreJugadorActual] = useState<string>("");

  const [showResults, setShowResults] = useState(false);
  const [finalRanking, setFinalRanking] = useState<PartidaJugadorDto[]>([]);
  const [gameEndReason, setGameEndReason] = useState<string>("");

  const cargarJugadores = useCallback(async () => {
    if (!salaId) return;
    try {
      const salaResponse = await api.get(`/api/salas/codigo/${salaId}`);
      if (salaResponse.data?.salaId) {
        setSalaIdFromAPI(salaResponse.data.salaId);
      }
      const storedUserId = localStorage.getItem('currentUserId');
      const storedPlayerName = localStorage.getItem('currentPlayerName');
      if (storedUserId) setCurrentUserId(parseInt(storedUserId));
      if (storedPlayerName) setNombreJugadorActual(storedPlayerName);
    } catch (e) {
      console.error('Error al cargar datos de sala (medio):', e);
    }
  }, [salaId]);

  useGameHub({
    onPlayerJoined: () => cargarJugadores(),
    onGameUpdated: (updatedGameState) => {
      setGameState(updatedGameState);
      if (updatedGameState?.partidaId) setPartidaId(updatedGameState.partidaId);
    },
    onGameEnded: (finalState) => {
      if (typeof finalState === 'object' && 'jugadores' in finalState) {
        const ranking = finalState.jugadores?.sort((a, b) => b.puntaje - a.puntaje) || [];
        setFinalRanking(ranking);
        setGameEndReason("¡Todas las parejas encontradas!");
        setShowResults(true);
      }
    },
    onRankingUpdated: (rankingData) => {
      if (rankingData.Ranking) {
        setFinalRanking(rankingData.Ranking);
        setGameEndReason("¡Juego completado!");
        setShowResults(true);
      }
    }
  });

  useEffect(() => {
    const connection = getHubConnection();
    const joinRoom = async () => {
      try {
        if (connection.state === 'Connected') {
          await connection.invoke('JoinRoom', salaId);
        }
        await cargarJugadores();
      } catch (error) {
        console.error('Error al unirse a la sala medio:', error);
      }
    };
    if (connection.state === 'Disconnected') {
      connection.start().then(joinRoom);
    } else {
      joinRoom();
    }
  }, [salaId, cargarJugadores]);

  useEffect(() => {
    if (gameState && currentUserId && !nombreJugadorActual) {
      const jugadorActual = gameState.jugadores?.find(j => j.jugadorId === currentUserId);
      if (jugadorActual) setNombreJugadorActual(jugadorActual.nombre);
    }
  }, [gameState, currentUserId, nombreJugadorActual]);

  const handleCloseResults = () => {
    setShowResults(false);
    navigate({ to: '/' });
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center gap-6 bg-gradient-to-br from-gray-950 via-slate-900 to-gray-900 text-white px-4 py-6">
      <div className="w-full max-w-7xl flex flex-col gap-8">
        <GameHeader
          salaCodigo={salaId}
            dificultadLabel="Nivel Medio"
            dimension="6 x 6"
            gameState={gameState}
            jugadorActualNombre={nombreJugadorActual}
        />
        <div className="w-full overflow-x-auto pb-2">
          <div className="flex gap-4 min-w-max">
            {gameState?.jugadores?.map(j => (
              <PlayerCard key={j.jugadorId} jugador={j} gameState={gameState} />
            ))}
          </div>
        </div>
        <div className="flex justify-center">
          {partidaId && nombreJugadorActual && (
            <TableroMedioConectado
              partidaId={partidaId}
              nombreJugador={nombreJugadorActual}
              gameState={gameState}
            />
          )}
        </div>
      </div>
      {showResults && finalRanking.length > 0 && (
        <GameResults
          ranking={finalRanking}
          motivo={gameEndReason}
          onClose={handleCloseResults}
        />
      )}
    </div>
  );
};

export default NivelMedio;
