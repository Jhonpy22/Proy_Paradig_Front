import React from "react";
import type { PartidaJugadorDto } from "../../../models/types/partida-types/PartidaJugadorDto.types";
import type { PartidaDto } from "../../../models/types/partida-types/PartidaDto.types";

interface PlayerCardProps {
  jugador: PartidaJugadorDto;
  gameState: PartidaDto | null;
}

const randomGradient = (seed: number) => {
  const gradients = [
    'from-cyan-500/40 to-blue-700/50',
    'from-emerald-500/40 to-teal-700/50',
    'from-amber-500/40 to-orange-700/50',
    'from-fuchsia-500/40 to-purple-700/50',
    'from-pink-500/40 to-rose-700/50'
  ];
  return gradients[seed % gradients.length];
};

export const PlayerCard: React.FC<PlayerCardProps> = ({ jugador, gameState }) => {
  const esTurno = gameState?.jugadorActualId === jugador.jugadorId;
  const gradient = randomGradient(jugador.jugadorId || 0);
  return (
    <div className={`group relative w-52 rounded-2xl p-[2px] transition-all duration-300 ${esTurno ? 'scale-105' : 'opacity-90 hover:opacity-100'} `}>
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${gradient} blur-xl opacity-40 group-hover:opacity-60 transition-opacity`} />
      <div className={`relative h-full w-full rounded-2xl backdrop-blur-xl bg-gray-800/70 border border-white/10 shadow-lg overflow-hidden flex flex-col`}>
        <div className="flex items-center gap-2 px-3 pt-3">
          <div className="w-10 h-10 rounded-xl bg-gray-700/60 border border-white/10 flex items-center justify-center text-xl">
            {jugador.nombre.charAt(0).toUpperCase()}
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-semibold text-white text-sm truncate max-w-[110px]">{jugador.nombre}</span>
            <span className={`text-[10px] tracking-wider font-bold uppercase ${esTurno ? 'text-emerald-300' : 'text-gray-400'}`}>{esTurno ? 'Tu turno' : 'Jugador'}</span>
          </div>
        </div>
        <div className="flex flex-1 items-end justify-between px-4 py-3 text-center text-xs">
          <div className="flex flex-col items-center">
            <span className="font-black text-lg text-amber-300 drop-shadow">{jugador.puntaje}</span>
            <span className="text-[10px] tracking-wide text-gray-400">Puntos</span>
          </div>
          <div className="w-px h-10 bg-gradient-to-b from-transparent via-white/10 to-transparent" />
            <div className="flex flex-col items-center">
              <span className="font-black text-lg text-sky-300">{jugador.ordenTurno}</span>
              <span className="text-[10px] tracking-wide text-gray-400">Turno</span>
            </div>
        </div>
        {esTurno && (
          <div className="absolute inset-0 rounded-2xl ring-2 ring-emerald-400/60 animate-pulse pointer-events-none" />
        )}
      </div>
    </div>
  );
};

export default PlayerCard;
