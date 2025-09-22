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
  onTurnChanged?: (nextPlayerName: string) => void;
  onGameEnded?: (finalState: PartidaDto | GameEndedNotification) => void;
  onRankingUpdated?: (rankingData: { Ranking: PartidaJugadorDto[] }) => void;
};

export function useGameHub(events: GameHubEvents, roomId?: string) {
  useEffect(() => {
    const connection = getHubConnection();

    const setupConnection = async () => {
      if (connection.state === "Disconnected") {
        await connection.start();
      }

      // Unirse al grupo de la sala si se proporciona roomId
      if (roomId) {
        await connection.invoke("JoinRoom", roomId);
      }

      // Configurar eventos
      if (events.onPlayerJoined)
        connection.on("PlayerJoined", events.onPlayerJoined);
      if (events.onGameUpdated)
        connection.on("GameUpdated", events.onGameUpdated);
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
      connection.off("TurnChanged");
      connection.off("GameEnded");
      connection.off("RankingUpdated");
    };
  }, [events, roomId]);

  return { connection: getHubConnection() };
}
