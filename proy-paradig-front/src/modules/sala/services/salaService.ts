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

  // Buscar el jugador por nombre (case-insensitive y trim) para obtener su jugadorId
  if (response.data && response.data.jugadores) {
    console.log("👥 Jugadores en la respuesta:", response.data.jugadores);

    const normalize = (s: string) => s?.toLowerCase().trim();
    const nombreIngresadoNorm = normalize(data.nombreJugador);

    const jugadores = response.data.jugadores as JugadorSalaBasic[];
    let jugadorActual = jugadores.find(
      (j) => normalize(j.nombre) === nombreIngresadoNorm
    );

    // Fallback: si no hay coincidencia exacta, intentar startsWith (por si backend formatea capitalización)
    if (!jugadorActual) {
      jugadorActual = jugadores.find((j) =>
        normalize(j.nombre).startsWith(nombreIngresadoNorm)
      );
    }

    console.log(
      "🔍 Buscando jugador (normalizado):",
      nombreIngresadoNorm,
      "=> encontrado:",
      jugadorActual
    );

    if (jugadorActual) {
      localStorage.setItem("currentUserId", jugadorActual.jugadorId.toString());
      // Guardamos el nombre tal como viene del backend (forma canónica)
      localStorage.setItem("currentPlayerName", jugadorActual.nombre);
      console.log("💾 Datos guardados (POST, case-insensitive)");
    } else {
      console.warn(
        "⚠️ Jugador no encontrado en POST. Intentando re-consultar sala (GET)..."
      );
      try {
        const retry = await api.get(`/api/salas/codigo/${data.codigoIngreso}`);
        const jugadoresRetry = retry.data?.jugadores as
          | JugadorSalaBasic[]
          | undefined;
        const jugadorRetry = jugadoresRetry?.find(
          (j) => normalize(j.nombre) === nombreIngresadoNorm
        );
        if (jugadorRetry) {
          localStorage.setItem(
            "currentUserId",
            jugadorRetry.jugadorId.toString()
          );
          localStorage.setItem("currentPlayerName", jugadorRetry.nombre);
          console.log(
            "✅ Jugador encontrado en retry GET y guardado (case-insensitive)"
          );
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
