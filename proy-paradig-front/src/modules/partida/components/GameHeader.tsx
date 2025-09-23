import React, { useEffect, useState } from "react";
import type { PartidaDto } from "../../../models/types/partida-types/PartidaDto.types";
import { CopyableCode } from "../../../components/CopyableCode";

interface GameHeaderProps {
  salaCodigo?: string | number | null;
  dificultadLabel?: string;
  dimension?: string;
  gameState: PartidaDto | null;
  jugadorActualNombre?: string;
}

// Cabecera del juego con estilo moderno (glass + neon accents)
export const GameHeader: React.FC<GameHeaderProps> = ({
  salaCodigo,
  dificultadLabel = "Nivel",
  dimension,
  gameState,
  jugadorActualNombre,
}) => {
  const jugadoresCount = gameState?.jugadores?.length || 0;
  const turno = gameState?.numeroTurno || 1;
  const dificultad = dificultadLabel;
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    if (!gameState?.iniciadaUtc || !gameState.duracionSegundos) {
      setRemaining(null);
      return;
    }
    const startMs = Date.parse(gameState.iniciadaUtc);
    if (isNaN(startMs)) {
      setRemaining(null);
      return;
    }

    const tick = () => {
      const elapsed = (Date.now() - startMs) / 1000;
      const rem = Math.max(0, Math.round(gameState.duracionSegundos - elapsed));
      setRemaining(rem);
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [gameState?.iniciadaUtc, gameState?.duracionSegundos]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="flex flex-col lg:flex-row items-stretch gap-4 w-full">
        {/* Sala & jugador */}
        <div className="flex-1 backdrop-blur-xl bg-gray-800/60 border border-white/10 shadow-inner rounded-2xl p-4 flex flex-col gap-4 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-medium text-cyan-300 tracking-wide">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-gradient-to-br from-cyan-500/30 to-cyan-700/40 text-cyan-200 text-xs shadow">🏠</span>
              <span className="uppercase">Sala</span>
            </div>
            <CopyableCode value={salaCodigo} label="Código" compact />
          </div>
          <h2 className="text-2xl font-bold text-white leading-none sr-only">{salaCodigo || '...'}</h2>
          {jugadorActualNombre && (
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-300 bg-emerald-500/10 px-2 py-1 rounded-lg w-fit">
              <span className="text-base">👤</span>{jugadorActualNombre}
            </div>
          )}
        </div>

        {/* Dificultad y dimensión */}
        <div className="flex flex-col md:flex-row flex-1 gap-4">
          <div className="flex-1 relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600/70 via-purple-600/60 to-fuchsia-600/60 border border-white/10 p-4 shadow-lg">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.15),transparent)]" />
            <h3 className="text-sm font-semibold tracking-wider text-fuchsia-200 uppercase mb-1">Dificultad</h3>
            <p className="text-xl font-extrabold text-white drop-shadow-sm">{dificultad}</p>
            {dimension && <p className="text-xs text-fuchsia-100/80 mt-1">Tablero {dimension}</p>}
          </div>
          <div className="flex-1 relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-700/70 via-slate-800/70 to-slate-900/70 border border-white/5 p-4 shadow-inner">
            <div className="absolute inset-0 pointer-events-none [mask-image:radial-gradient(circle_at_65%_35%,white,transparent)] bg-[linear-gradient(140deg,rgba(255,255,255,0.1),transparent)]" />
            <h3 className="text-sm font-semibold tracking-wider text-gray-300 uppercase mb-1">Estado</h3>
            <p className="text-lg font-bold text-emerald-300 flex items-center gap-2">Turno #{turno}</p>
            <div className="text-xs text-gray-400 mt-1 flex items-center gap-1">👥 {jugadoresCount} jugadores</div>
            {remaining !== null && (
              <div className="mt-2">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-gray-400 mb-1">
                  <span className="flex items-center gap-1">⏳ Tiempo</span>
                  <span className={`font-semibold ${remaining <= 10 ? 'text-red-400 animate-pulse' : 'text-gray-300'}`}>{formatTime(remaining)}</span>
                </div>
                <div className="h-2 w-full bg-gray-700/60 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-fuchsia-500 transition-all duration-1000"
                    style={{
                      width: `${Math.min(100, Math.max(0, (remaining / (gameState?.duracionSegundos || 1)) * 100))}%`
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameHeader;
