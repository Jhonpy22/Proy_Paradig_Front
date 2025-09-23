import { Link, useParams, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import api from "../../../api/apiConfig";
import type { JugadorSalaDto } from "../../../models/Index";
import { useGameHub } from "../../../hooks/useSignalR";
import { createPartida } from "../services/PartidaService";
import { showLocalStorageState } from "../../../utils/localStorageDebug";

interface SalaResponse {
  salaId: number;
  codigoIngreso: string;
  estado: number;
  maxJugadores: number;
  anfitrionId: number;
  partidaActualId: number | null;
  jugadores: JugadorSalaDto[];
}

const SeleccionNivel = () => {
  const { salaId } = useParams({ from: "/seleccion-nivel/$salaId" });
  const navigate = useNavigate();
  const [salaData, setSalaData] = useState<SalaResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);
  const [iniciandoPartida, setIniciandoPartida] = useState(false);

  // Hook para escuchar eventos de SignalR
  useGameHub({
    onGameStarted: (gameData) => {
      // Redirigir automáticamente cuando el administrador inicie la partida
      console.log("Evento GameStarted recibido:", gameData);
      if (gameData?.redirectUrl) {
        navigate({ to: gameData.redirectUrl });
      }
    },
    onGameUpdated: (gameData) => {
      console.log("Evento GameUpdated recibido:", gameData);
      // Si recibimos datos de la partida iniciada, redirigir según dificultad
      if (gameData?.dificultad !== undefined) {
        let redirectUrl = '';
        switch (gameData.dificultad) {
          case 0:
            redirectUrl = `/nivel-facil/${salaId}`;
            break;
          case 1:
            redirectUrl = `/nivel-medio/${salaId}`;
            break;
          case 2:
            redirectUrl = `/nivel-dificil/${salaId}`;
            break;
          default:
            console.error("Dificultad no reconocida:", gameData.dificultad);
            return;
        }
        console.log("Redirigiendo a:", redirectUrl);
        navigate({ to: redirectUrl });
      }
    },
  }, salaId);

  const handleIniciarPartida = async (dificultad: number) => {
    if (!salaData?.salaId) {
      console.error("No se pudo obtener el ID de la sala");
      return;
    }

    setIniciandoPartida(true);
    try {
      await createPartida({
        salaId: salaData.salaId,
        dificultad: dificultad
      });

      // La redirección será manejada por el evento SignalR onGameStarted
      console.log("Partida iniciada correctamente");
    } catch (error) {
      console.error("Error al iniciar partida:", error);
      alert("Error al iniciar la partida");
      setIniciandoPartida(false);
    }
  };

  useEffect(() => {
    const cargarSala = async () => {
      if (!salaId) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.get<SalaResponse>(`/api/salas/codigo/${salaId}`);
        setSalaData(response.data);

        // Obtener ID del usuario actual desde localStorage
        const storedUserId = localStorage.getItem('currentUserId');
        const storedPlayerName = localStorage.getItem('currentPlayerName');

        console.log("🔍 SeleccionNivel - Verificando datos:", {
          storedUserId,
          storedPlayerName,
          jugadoresEnSala: response.data.jugadores?.length || 0,
          jugadores: response.data.jugadores?.map((j: any) => ({ id: j.jugadorId, nombre: j.nombre }))
        });

        if (storedUserId) {
          setCurrentUserId(parseInt(storedUserId));
        } else {
          console.log("⚠️ No se encontró currentUserId, intentando recuperar...");

          // Intentar recuperar usando el nombre del jugador y la lista de jugadores
          if (storedPlayerName && response.data.jugadores) {
            const jugadorEncontrado = response.data.jugadores.find(
              (jugador: any) => jugador.nombre === storedPlayerName
            );
            if (jugadorEncontrado) {
              console.log("🔄 Recuperando ID desde nombre:", jugadorEncontrado);
              localStorage.setItem('currentUserId', jugadorEncontrado.jugadorId.toString());
              setCurrentUserId(jugadorEncontrado.jugadorId);
            } else {
              console.error("❌ No se pudo recuperar - nombre no coincide");
            }
          } else {
            console.error("❌ No se puede recuperar - falta nombre o jugadores");

            // Último intento: si solo hay 2 jugadores y uno es el anfitrión, el otro debe ser este usuario
            if (response.data.jugadores && response.data.jugadores.length === 2) {
              const otroJugador = response.data.jugadores.find(
                (jugador: any) => jugador.jugadorId !== response.data.anfitrionId
              );
              if (otroJugador) {
                console.log("🆘 Último intento - asumiendo que eres el otro jugador:", otroJugador);
                localStorage.setItem('currentUserId', otroJugador.jugadorId.toString());
                localStorage.setItem('currentPlayerName', otroJugador.nombre);
                setCurrentUserId(otroJugador.jugadorId);
              }
            }
          }
        }
      } catch (error) {
        console.error("Error al cargar sala:", error);
      } finally {
        setLoading(false);
      }
    };

    cargarSala();
  }, [salaId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
        <p className="text-xl">Cargando...</p>
      </div>
    );
  }

  if (!salaData) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
        <p className="text-xl text-red-400">Error: Sala no encontrada</p>
      </div>
    );
  }

  if (currentUserId === null) {
    const storedPlayerName = localStorage.getItem('currentPlayerName');
    const storedUserId = localStorage.getItem('currentUserId');

    const intentarRecuperarManual = () => {
      if (salaData?.jugadores && salaData.jugadores.length === 2) {
        const otroJugador = salaData.jugadores.find(
          (jugador: any) => jugador.jugadorId !== salaData.anfitrionId
        );
        if (otroJugador) {
          localStorage.setItem('currentUserId', otroJugador.jugadorId.toString());
          localStorage.setItem('currentPlayerName', otroJugador.nombre);
          window.location.reload();
        }
      }
    };

    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white px-4">
        <div className="bg-red-900/50 rounded-lg p-6 max-w-md text-center">
          <h1 className="text-xl text-red-400 font-bold mb-4">⚠️ Error de Identificación</h1>
          <p className="text-gray-300 mb-4">No se pudo identificar al usuario actual.</p>

          <div className="bg-gray-800 rounded p-3 text-sm text-left mb-4">
            <p><strong>Debug Info:</strong></p>
            <p>👤 Nombre guardado: {storedPlayerName || 'No encontrado'}</p>
            <p>🆔 ID guardado: {storedUserId || 'No encontrado'}</p>
            <p>🏠 Sala: {salaId}</p>
            <p>👥 Jugadores en sala: {salaData?.jugadores?.length || 0}</p>
            {salaData?.jugadores && (
              <div className="mt-2">
                <p><strong>Jugadores disponibles:</strong></p>
                {salaData.jugadores.map((j: any, idx: number) => (
                  <p key={idx} className="text-xs">
                    {idx + 1}. {j.nombre} (ID: {j.jugadorId})
                    {j.jugadorId === salaData.anfitrionId && " 👑"}
                  </p>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3">
            {salaData?.jugadores?.length === 2 && (
              <button
                onClick={intentarRecuperarManual}
                className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg text-white font-semibold transition-colors"
              >
                🔧 Recuperar Automáticamente
              </button>
            )}
            <button
              onClick={() => window.location.reload()}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg text-white font-semibold transition-colors"
            >
              🔄 Recargar Página
            </button>
            <button
              onClick={() => window.location.href = '/'}
              className="bg-gray-600 hover:bg-gray-700 px-6 py-3 rounded-lg text-white font-semibold transition-colors"
            >
              🏠 Volver al Inicio
            </button>
          </div>
        </div>
      </div>
    );
  }

  const isAdmin = currentUserId === salaData.anfitrionId;

  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white text-center px-4">
        <h1 className="text-3xl font-bold mb-4">Esperando al Administrador</h1>
        <p className="text-xl mb-6">El administrador de la sala está seleccionando el nivel del juego.</p>
        <div className="bg-gray-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold mb-2">🏠 Sala: {salaId}</h2>
          <p className="text-gray-300">👥 Jugadores conectados: {salaData.jugadores.length}/{salaData.maxJugadores}</p>
        </div>
        <div className="mt-6 animate-pulse">
          <p className="text-gray-400">Esperando selección de nivel...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-gray-900 min-h-screen">
      <h1 className="text-3xl font-bold text-white mb-6">Seleccionar Nivel</h1>
      <div className="bg-gray-800 rounded-lg p-4 mb-6">
        <p className="text-white">🏠 Sala: {salaId}</p>
        <p className="text-green-400">👑 Eres el administrador</p>
      </div>
      <button
        className="bg-green-500 hover:bg-green-600 hover:scale-110 px-8 py-4 rounded-lg text-white font-bold text-lg shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        onClick={() => handleIniciarPartida(0)}
        disabled={iniciandoPartida}
      >
        🚀 Nivel Fácil (4x2)
      </button>
      <button
        className="bg-yellow-400 hover:bg-yellow-500 hover:scale-110 px-8 py-4 rounded-lg text-white font-bold text-lg shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        onClick={() => handleIniciarPartida(1)}
        disabled={iniciandoPartida}
      >
        ⚡ Nivel Medio (6x3)
      </button>
      <button
        className="bg-red-500 hover:bg-red-600 hover:scale-110 px-8 py-4 rounded-lg text-white font-bold text-lg shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        onClick={() => handleIniciarPartida(2)}
        disabled={iniciandoPartida}
      >
        🔥 Nivel Difícil (8x4)
      </button>
      {iniciandoPartida && (
        <p className="text-yellow-400 text-lg animate-pulse">
          Iniciando partida...
        </p>
      )}
    </div>
  );
};

export default SeleccionNivel;
