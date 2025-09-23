import { useState } from "react";
import { crearSala } from "../modules/sala/services/salaService";
import { useNavigate } from "@tanstack/react-router";

const CrearSalaPage = () => {
  const [nombreJugador, setNombreJugador] = useState("");
  const [maxJugadores, setMaxJugadores] = useState(4);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const sala = await crearSala({
        nombreJugador,
        maxJugadores,
      });
      navigate({ to: `/lobby/${sala.codigoIngreso}` });
    } catch (error) {
      console.error("Error al crear sala:", error);
      alert("Error al crear la sala");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-10 bg-gradient-to-br from-gray-950 via-slate-900 to-gray-900 text-white">
      <div className="max-w-2xl w-full flex flex-col items-center gap-10">
        <header className="text-center space-y-4">
          <h1 className="text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-cyan-400 to-fuchsia-400 drop-shadow">Memory Fruits</h1>
          <p className="text-gray-300 max-w-lg mx-auto leading-relaxed">Crea una sala, comparte el código y reta a tus amigos a encontrar las parejas de frutas más rápido. ¡Que gane la mejor memoria! 🍉🍒</p>
        </header>
        <form onSubmit={handleSubmit} className="relative overflow-hidden backdrop-blur-xl bg-gray-800/60 border border-white/10 shadow-2xl rounded-3xl p-10 w-full max-w-lg flex flex-col gap-6">
          <div className="absolute -top-24 -right-10 w-72 h-72 bg-fuchsia-500/20 blur-3xl rounded-full" />
          <div className="absolute -bottom-32 -left-10 w-80 h-80 bg-emerald-500/10 blur-3xl rounded-full" />
          <div>
            <label htmlFor="name" className="block mb-2 text-xs font-bold tracking-wider uppercase text-gray-400">Tu Nombre</label>
            <input id="name" type="text" required value={nombreJugador} onChange={(e) => setNombreJugador(e.target.value)} placeholder="Ingresa tu nombre" className="w-full bg-gray-900/60 border border-white/10 focus:border-emerald-400/60 focus:ring-emerald-400/30 outline-none px-4 py-3 rounded-xl text-white placeholder-gray-500 transition" />
          </div>
          <div>
            <label htmlFor="max" className="block mb-2 text-xs font-bold tracking-wider uppercase text-gray-400">Máx. Jugadores</label>
            <select id="max" value={maxJugadores} onChange={(e) => setMaxJugadores(Number(e.target.value))} className="w-full bg-gray-900/60 border border-white/10 focus:border-cyan-400/60 focus:ring-cyan-400/30 outline-none px-4 py-3 rounded-xl text-white transition">
              {[2,3,4].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          <button type="submit" disabled={loading} className="relative overflow-hidden bg-gradient-to-r from-emerald-500 via-cyan-500 to-fuchsia-500 w-full py-4 rounded-xl font-semibold tracking-wide shadow-xl hover:shadow-emerald-500/30 hover:from-emerald-400 hover:via-cyan-400 hover:to-fuchsia-400 transition disabled:opacity-60">
            <span className="relative z-10">{loading ? 'Creando sala...' : 'Crear Sala'}</span>
            <div className="absolute inset-0 opacity-0 hover:opacity-20 transition bg-[radial-gradient(circle_at_center,white,transparent)]" />
          </button>
          <div className="flex justify-center text-xs text-gray-500 mt-2">Al crear aceptas las reglas del juego amistoso 😄</div>
        </form>
        <div className="text-center text-sm text-gray-500">
          ¿Ya tienes un código? <a href="/unirse-sala" className="text-cyan-400 hover:underline">Únete a una sala</a>
        </div>
      </div>
    </div>
  );
};

export default CrearSalaPage;
