import { useState } from "react";
import { unirseSala } from "../modules/sala/services/salaService";
import { useNavigate } from "@tanstack/react-router";
import api from "../api/apiConfig";

const UnirseSalaPage = () => {
  const [nombreJugador, setNombreJugador] = useState("");
  const [codigoIngreso, setCodigoIngreso] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);
    try {
      console.log("🚀 Intentando unirse a sala:", { nombreJugador, codigoIngreso });

      await unirseSala({ nombreJugador, codigoIngreso });

      // Verificar que los datos se guardaron correctamente
      const storedUserId = localStorage.getItem('currentUserId');
      const storedPlayerName = localStorage.getItem('currentPlayerName');

      console.log("🔍 Verificación post-unión:", {
        storedUserId,
        storedPlayerName,
        nombreEsperado: nombreJugador
      });

      if (!storedUserId || !storedPlayerName) {
        console.warn("⚠️ Datos no presentes tras primer intento. Esperando 500ms y reintentando lectura...");
        await new Promise(r => setTimeout(r, 500));
        const retryId = localStorage.getItem('currentUserId');
        const retryName = localStorage.getItem('currentPlayerName');
        if (!retryId || !retryName) {
          setErrorMsg("No se pudo guardar la información del jugador. Intenta nuevamente.");
          return;
        }
      }

      console.log("✅ Unión exitosa, navegando al lobby");
      navigate({ to: `/lobby/${codigoIngreso}` });
    } catch (err: unknown) {
      console.error("Error al unirse a la sala:", err);
      let msg = "Error al unirse a la sala";
      if (typeof err === 'object' && err && 'response' in err) {
        interface ApiErrorLike { response?: { data?: { message?: string } }; message?: string }
        const apiErr = err as ApiErrorLike;
        msg = apiErr.response?.data?.message || apiErr.message || msg;
      } else if (err instanceof Error) {
        msg = err.message;
      }
      // Si el jugador ya está en la sala, intentamos verificar y redirigir automáticamente
      const lower = msg.toLowerCase();
      if (lower.includes('ya está en la sala') && codigoIngreso && nombreJugador) {
        try {
          const resp = await api.get<{ jugadores: { nombre: string }[] }>(`/api/salas/codigo/${codigoIngreso}`);
          const presente = resp.data.jugadores.some(j => j.nombre?.toLowerCase().trim() === nombreJugador.toLowerCase().trim());
          if (presente) {
            setErrorMsg("Ya estabas en la sala. Redirigiendo al lobby...");
            // Pequeño delay para que el usuario vea el mensaje
            setTimeout(() => {
              navigate({ to: `/lobby/${codigoIngreso}` });
            }, 800);
            return;
          }
        } catch (verifErr) {
          console.warn("No se pudo verificar la pertenencia a la sala antes de redirigir", verifErr);
        }
      }
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-950 via-slate-900 to-gray-900 px-4 text-white">
      <h1 className="text-4xl font-extrabold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400 drop-shadow">Unirse a Sala</h1>
      <form
        onSubmit={handleSubmit}
        className="relative overflow-hidden backdrop-blur-xl bg-gray-800/60 border border-white/10 shadow-2xl rounded-2xl p-8 w-full max-w-md flex flex-col gap-4"
      >
        <div className="absolute -top-20 -right-16 w-60 h-60 bg-emerald-500/20 rounded-full blur-3xl" />
        <div className="mb-4">
          <label htmlFor="name" className="block mb-1 font-semibold text-sm tracking-wide uppercase text-gray-300">Tu Nombre</label>
          <input
            id="name"
            type="text"
            required
            value={nombreJugador}
            onChange={(e) => setNombreJugador(e.target.value)}
            className="w-full bg-gray-900/60 border border-white/10 focus:border-emerald-400/60 focus:ring-emerald-400/30 outline-none px-4 py-2 rounded-lg text-white placeholder-gray-500 transition"
            placeholder="Ingresa tu nombre"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="code" className="block mb-1 font-semibold text-sm tracking-wide uppercase text-gray-300">Código de Sala</label>
          <input
            id="code"
            type="text"
            required
            value={codigoIngreso}
            onChange={(e) => setCodigoIngreso(e.target.value.toUpperCase())}
            className="w-full bg-gray-900/60 border border-white/10 focus:border-cyan-400/60 focus:ring-cyan-400/30 outline-none px-4 py-2 rounded-lg text-white placeholder-gray-500 transition tracking-widest uppercase"
            placeholder="Ej: ABC123"
          />
        </div>
        {errorMsg && (
          <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-md px-3 py-2">
            ❌ {errorMsg}
          </div>
        )}
        <button
          type="submit"
          disabled={loading}
          className="relative overflow-hidden bg-gradient-to-r from-emerald-500 to-cyan-600 w-full py-3 rounded-lg font-semibold tracking-wide shadow-lg hover:shadow-emerald-500/30 hover:from-emerald-400 hover:to-cyan-500 transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <span className="relative z-10">{loading ? "Uniéndose..." : "Unirse a Sala"}</span>
          <div className="absolute inset-0 opacity-0 hover:opacity-20 transition bg-[radial-gradient(circle_at_center,white,transparent)]" />
        </button>
      </form>
    </div>
  );
};

export default UnirseSalaPage;
