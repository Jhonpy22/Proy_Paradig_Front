import api from "../../../api/apiConfig";

interface JugadorSalaBasic {
  jugadorId: number;
  nombre: string;
}

export interface CrearSalaRequest {
  nombreJugador: string;
  maxJugadores: number;
}

export const crearSala = async (payload: CrearSalaRequest) => {
  // Limpiar cualquier sesión anterior
  localStorage.removeItem("currentUserId");
  localStorage.removeItem("currentPlayerName");

  const { data } = await api.post("/api/salas", payload);

  // Guardar el jugadorId del anfitrión (el que crea la sala)
  if (data && data.anfitrionId) {
    localStorage.setItem("currentUserId", data.anfitrionId.toString());
    localStorage.setItem("currentPlayerName", payload.nombreJugador);
    console.log("💾 Guardado creador sala:", {
      userId: data.anfitrionId,
      nombre: payload.nombreJugador,
    });
  }

  return data;
};

export async function unirseSala(data: {
  nombreJugador: string;
  codigoIngreso: string;
}) {
  // Limpiar cualquier sesión anterior
  localStorage.removeItem("currentUserId");
  localStorage.removeItem("currentPlayerName");

  const response = await api.post("/api/salas/unirse", data);

  console.log("🔍 Respuesta del servidor al unirse:", response.data);

  // Buscar el jugador por nombre para obtener su jugadorId
  if (response.data && response.data.jugadores) {
    console.log("👥 Jugadores en la respuesta:", response.data.jugadores);

    const jugadorActual = (response.data.jugadores as JugadorSalaBasic[]).find(
      (jugador) => jugador.nombre === data.nombreJugador
    );

    console.log("🔍 Buscando jugador:", data.nombreJugador);
    console.log("✅ Jugador encontrado:", jugadorActual);

    if (jugadorActual) {
      localStorage.setItem("currentUserId", jugadorActual.jugadorId.toString());
      localStorage.setItem("currentPlayerName", data.nombreJugador);
      console.log("💾 Datos guardados en primer intento (POST)");
    } else {
      console.warn(
        "⚠️ Jugador no encontrado en POST. Intentando re-consultar sala..."
      );
      try {
        const retry = await api.get(`/api/salas/codigo/${data.codigoIngreso}`);
        const jugadorRetry = (
          retry.data?.jugadores as JugadorSalaBasic[] | undefined
        )?.find((j) => j.nombre === data.nombreJugador);
        if (jugadorRetry) {
          localStorage.setItem(
            "currentUserId",
            jugadorRetry.jugadorId.toString()
          );
          localStorage.setItem("currentPlayerName", data.nombreJugador);
          console.log("✅ Jugador encontrado en retry GET y guardado");
        } else {
          console.error("❌ Tampoco se encontró en retry GET");
        }
      } catch (e) {
        console.error("❌ Error en retry GET:", e);
      }
    }
  } else {
    console.error("❌ Respuesta del servidor no contiene jugadores");
    console.error("📋 Estructura de respuesta:", response.data);
  }

  return response.data;
}
