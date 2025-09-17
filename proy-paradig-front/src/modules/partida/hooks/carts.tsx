/*import { useGameHub } from "../../../hooks/useSignalR";
import { useState } from "react";*/

const Carts = () => {
  /*
  // Estado para datos del jugador actual
  const [jugadorActual, setJugadorActual] = useState<{
    nombre: string;
    puntaje: number;
  } | null>(null);
  const [turno, setTurno] = useState<number | null>(null);

  /*
  // Suscribirse al evento GameUpdated
  useGameHub({
    onGameUpdated: (partidaActualizada) => {
      alert("Evento GameUpdated recibido");
      const jugador = partidaActualizada.jugadores.find(
        (j) => j.jugadorId === partidaActualizada.jugadorActualId
      );
      console.log("Datos del gamehub actual:", partidaActualizada);

      if (jugador) {
        setJugadorActual({ nombre: jugador.nombre, puntaje: jugador.puntaje });
        setTurno(partidaActualizada.numeroTurno);
      }
    },
  });*/

  return (
    <div className="border hover:scale-105 hover:bg-gray-500 border-gray-700 h-20 w-48 rounded-2xl flex flex-col items-center justify-center bg-gray-800 shadow-md hover:shadow-xl transition-all duration-300">
      <h1 className="text-lg font-bold text-green-400">🎮 Jugador:1</h1>
      <h2 className="text-sm text-gray-300">🏆 Puntaje:1 </h2>
      <h2 className="text-sm text-gray-300">⏳ Turno:1</h2>
    </div>
  );
};

export default Carts;
