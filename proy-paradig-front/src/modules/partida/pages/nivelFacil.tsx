import Carts from "../hooks/carts";
import TableroFacil from "../../turnos/hooks/tableroFacil";
import {
  useCambiarTurno,
  useCreatePartida,
  useGetPartida,
} from "../hooks/usePartida";
import { useGameHub } from "../../../hooks/useSignalR";
import { useEffect, useState } from "react";
import type { JugadorSalaDto } from "../../../models/Index";
import api from "../../../api/apiConfig";
import { getHubConnection } from "../../../api//signalr";
import type { PartidaDto } from "../../../models/types/partida-types/PartidaDto.types";
import { useSignalRContext } from "../../../providers/SignalRProvider";

interface SalaResponse {
  jugadores: JugadorSalaDto[];
}

const NivelFacil = () => {
  const { mutate: addPartida } = useCreatePartida();
  const { mutate: addTurno } = useCambiarTurno();
  const { data: partida } = useGetPartida(6);

  const [jugadores, setJugadores] = useState<JugadorSalaDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [gameState, setGameState] = useState<PartidaDto | null>(null);
  const [numeroDeJugadores2, setNumeroDeJugadores2] = useState(0);

  const { idSala, dificultad } = useSignalRContext(); // ← Cambiar 'id' por 'idSala'
  const [salaId] = useState(idSala); // Usar idSala del contexto o un valor por defecto

  // ✅ Mover los console.log dentro de useEffect para evitar repeticiones
  useEffect(() => {
    console.log("ID de sala recibido en NivelFacil:", salaId);
    console.log("Dificultad recibida en NivelFacil:", dificultad);
  }, [salaId, dificultad]); // Solo se ejecuta cuando cambien estos valores

  useEffect(() => {
    const nuevaPartida = {
      salaId: salaId || 0,
      dificultad: dificultad || 1,
    };
    console.log("🎯 Creando partida:", nuevaPartida);
    addPartida(nuevaPartida);
  }, []);

  useGameHub({
    onPlayerJoined: () => {
      cargarJugadores();
    },
    onGameUpdated: (updatedGameState) => {
      console.log(
        "Estado del juego gameupdated actualizado:",
        updatedGameState
      );
      setGameState(updatedGameState);
      const numeroDeJugadores = updatedGameState?.jugadores?.length || 0;
      console.log("Número de jugadores:", numeroDeJugadores);
      setNumeroDeJugadores2(numeroDeJugadores);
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
          console.log("Conectado al hub");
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

  const onClick = () => {
    const nuevaPartida = {
      salaId: 34,
      dificultad: 1,
    };
    console.log("🎯 Creando partida:", nuevaPartida);
    addPartida(nuevaPartida);
  };

  const onClickTurno = () => {
    const turno = {
      partidaId: 8,
      nombreJugador: "joe",
      indice: 1,
    };
    console.log("🎯 Enviando turno:", turno);
    addTurno(turno);
  };

  return (
    <>
      <div className="min-h-screen w-full flex flex-col items-center gap-2 bg-gray-900 text-white px-4 py-2">
        <div className="flex flex-col bg-gray-800/70 backdrop-blur-md rounded-2xl shadow-xl items-center justify-center w-full h-full max-w-7xl py-3 px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-6">
            {/* Usar datos REALES */}
            <div className="flex flex-col text-gray-300">
              <h1>
                🎮 Id de partida:{" "}
                <span className="font-bold text-white">
                  {gameState?.partidaId || "Cargando..."}
                </span>
              </h1>
              <h1>
                🏠 Código de sala:{" "}
                <span className="font-bold text-white">
                  {salaId || "Cargando..."}
                </span>
              </h1>
            </div>

            <div className="hover:scale-110 flex flex-col items-center justify-center bg-gray-700 rounded-xl px-4 py-2 shadow-md">
              <h1 className="text-lg font-bold text-green-400">Nivel Fácil</h1>
              <p className="text-sm text-gray-400">4X2</p>
            </div>

            <div className="flex flex-col text-gray-300 text-right">
              <h1>
                📊 Estado:{" "}
                <span className="font-bold text-white">
                  {partida?.estado || "Cargando..."}
                </span>
              </h1>
            </div>
          </div>

          <div className="flex mt-8">
            <div className="flex justify-center items-center gap-4 flex-wrap">
              {gameState?.jugadores?.map((jugador, idx) => (
                <Carts key={idx} jugador={jugador} />
              ))}
            </div>
          </div>
        </div>
        <TableroFacil />
      </div>
      <input type="number" />
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={onClick}
      >
        Crear Partida
      </button>
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={onClickTurno}
        disabled={!partida} // Deshabilitar hasta tener partida
      >
        Turno {partida ? `(ID: ${partida.partidaId})` : "(Sin partida)"}
      </button>
    </>
  );
};

export default NivelFacil;
