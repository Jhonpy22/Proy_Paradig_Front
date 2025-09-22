import { useState } from "react";
import { SignalRContext } from "../contexts/SignalRContext";
import { useGameHub } from "../hooks/useSignalR";
import type { PropsWithChildren } from "react";

export const SignalRProvider = ({ children }: PropsWithChildren) => {
  const [connectionId] = useState<string | null>(null);
  const [idSala, setIdSala] = useState<number | null>(null);
  const [dificultad, setDificultad] = useState<number | null>(null);
  const [codigoSala, setCodigoSala] = useState<string | null>(null);

  useGameHub({
    onPlayerJoined: (player) => {
      console.log(`${player} se ha unido`);
    },
    onGameUpdated: (partida) => {
      console.log("Partida actualizada", partida);
    },
    onTurnChanged: (jugador) => {
      console.log("Turno de:", jugador);
    },
    onGameEnded: (estado) => {
      console.log("Partida terminada", estado);
    },
    onRankingUpdated: ({ Ranking }) => {
      console.log("Ranking actualizado", Ranking);
    },
  });

  return (
    <SignalRContext.Provider
      value={{
        connectionId,
        idSala,
        setIdSala,
        dificultad,
        setDificultad,
        setCodigoSala,
        codigoSala,
      }}
    >
      {children}
    </SignalRContext.Provider>
  );
};

// Exportar el hook para consumir el contexto
export { useSignalRContext } from "../contexts/SignalRContext";
