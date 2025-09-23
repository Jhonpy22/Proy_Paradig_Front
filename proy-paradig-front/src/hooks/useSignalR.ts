import { useEffect } from "react";
import { getHubConnection } from "../api/signalr";
import type { PartidaDto, PartidaJugadorDto } from "../models/Index";

type GameEndedNotification = {
  motivo: string;
  ganador: string;
  puntajeGanador: number;
  partidaId: number;
  redirectToLobby: boolean;
};

type GameHubEvents = {
  onPlayerJoined?: (playerName: string) => void;
  onGameUpdated?: (gameState: PartidaDto) => void;
  onGameStarted?: (gameData: { salaId: string; nivel: string; redirectUrl: string }) => void;
  onTurnChanged?: (nextPlayerName: string) => void;
  onGameEnded?: (finalState: PartidaDto | GameEndedNotification) => void;
  onRankingUpdated?: (rankingData: { Ranking: PartidaJugadorDto[] }) => void;
};

export function useGameHub(events: GameHubEvents, roomId?: string) {
  useEffect(() => {
    const connection = getHubConnection();

    const setupConnection = async () => {
      try {
        if (connection.state === "Disconnected") {
          await connection.start();
        }

        // Verificar que la conexión esté realmente establecida antes de invocar
        if (connection.state === "Connected" && roomId) {
          await connection.invoke("JoinRoom", roomId);
        }
      } catch (error) {
        console.error("Error en conexión SignalR:", error);
      }

      // Configurar eventos
      if (events.onPlayerJoined)
        connection.on("PlayerJoined", events.onPlayerJoined);
      if (events.onGameUpdated)
        connection.on("GameUpdated", events.onGameUpdated);
      if (events.onGameStarted)
        connection.on("GameStarted", events.onGameStarted);
      if (events.onTurnChanged)
        connection.on("TurnChanged", events.onTurnChanged);
      if (events.onGameEnded) {
        connection.on("GameEnded", events.onGameEnded);
      }
      if (events.onRankingUpdated)
        connection.on("RankingUpdated", events.onRankingUpdated);
    };

    setupConnection().catch(console.error);

    return () => {
      connection.off("PlayerJoined");
      connection.off("GameUpdated");
      connection.off("GameStarted");
      connection.off("TurnChanged");
      connection.off("GameEnded");
      connection.off("RankingUpdated");
    };
  }, [events, roomId]);

  return { connection: getHubConnection() };
}
