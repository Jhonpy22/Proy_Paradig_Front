import { useState } from "react";
import type { PartidaJugadorDto } from "../../../models/types/partida-types/PartidaJugadorDto.types";

interface GameResultsProps {
  ranking: PartidaJugadorDto[];
  motivo?: string;
  onClose: () => void;
  onPlayAgain?: () => void;
}

const GameResults = ({ ranking, motivo = "¡Juego completado!", onClose, onPlayAgain }: GameResultsProps) => {
  const [showDetails, setShowDetails] = useState(false);
  const ganador = ranking[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-gradient-to-br from-gray-800 via-gray-900 to-black rounded-3xl p-8 max-w-md w-full mx-4 shadow-2xl border border-gray-600">

        {/* Header */}
        <div className="text-center mb-6">
          <div className="text-6xl mb-4">🏆</div>
          <h1 className="text-3xl font-bold text-white mb-2">¡Partida Finalizada!</h1>
          <p className="text-gray-300 text-sm">{motivo}</p>
        </div>

        {/* Ganador */}
        <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-2xl p-6 mb-6 border border-yellow-500/30">
          <div className="text-center">
            <div className="text-4xl mb-2">👑</div>
            <h2 className="text-xl font-bold text-yellow-400">¡GANADOR!</h2>
            <h3 className="text-2xl font-bold text-white mt-2">{ganador.nombre}</h3>
            <p className="text-lg text-yellow-300 font-semibold">
              {ganador.puntaje} {ganador.puntaje === 1 ? 'punto' : 'puntos'}
            </p>
          </div>
        </div>

        {/* Botón para mostrar ranking completo */}
        {ranking.length > 1 && (
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="w-full bg-gray-700 hover:bg-gray-600 rounded-xl p-3 mb-4 text-white font-semibold transition-colors"
          >
            {showDetails ? '▲ Ocultar Ranking' : '▼ Ver Ranking Completo'}
          </button>
        )}

        {/* Ranking completo */}
        {showDetails && ranking.length > 1 && (
          <div className="bg-gray-800/50 rounded-2xl p-4 mb-6 border border-gray-600">
            <h4 className="text-lg font-bold text-white mb-3 text-center">🏅 Ranking Final</h4>
            <div className="space-y-2">
              {ranking.map((jugador, index) => (
                <div
                  key={jugador.jugadorId}
                  className={`flex items-center justify-between p-3 rounded-lg ${
                    index === 0
                      ? 'bg-yellow-500/20 border border-yellow-500/40'
                      : 'bg-gray-700/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '🏅'}
                    </span>
                    <div>
                      <p className="font-semibold text-white">{jugador.nombre}</p>
                      <p className="text-xs text-gray-400">Posición #{index + 1}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-white">{jugador.puntaje}</p>
                    <p className="text-xs text-gray-400">puntos</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Botones de acción */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 bg-gray-600 hover:bg-gray-700 rounded-xl py-3 px-4 text-white font-semibold transition-colors"
          >
            🏠 Volver al Lobby
          </button>
        </div>

        {/* Estadísticas adicionales */}
        <div className="mt-6 text-center text-gray-400 text-xs">
          <p>👥 {ranking.length} jugador{ranking.length !== 1 ? 'es' : ''}</p>
          <p>🎯 Puntos totales: {ranking.reduce((sum, j) => sum + j.puntaje, 0)}</p>
        </div>
      </div>
    </div>
  );
};

export default GameResults;