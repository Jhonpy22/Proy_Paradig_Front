import { useState, useEffect, useRef } from "react";
import { useCambiarTurno } from "../../partida/hooks/usePartida";
import type { CartaTableroDto } from "../../../models/types/partida-types/CartaTableroDto.types";
import type { PartidaDto } from "../../../models/types/partida-types/PartidaDto.types";

interface Props {
  partidaId: number;
  nombreJugador: string;
  gameState: PartidaDto | null;
}

// Tablero para nivel medio (más parejas, grid de 6x6)
const TableroMedioConectado = ({ partidaId, nombreJugador, gameState }: Props) => {
  const [cartas, setCartas] = useState<CartaTableroDto[]>([]);
  const [cartasTemporales, setCartasTemporales] = useState<Set<number>>(new Set());
  const [bloqueado, setBloqueado] = useState(false);
  const cambiarTurnoMutation = useCambiarTurno();

  // Ampliamos el set de emojis hasta 18 posibles claves de pareja
  const emojis: Record<number, string> = {
    1: "🍎",  // Manzana
    2: "🍉",  // Sandía
    3: "🍒",  // Cereza
    4: "🍑",  // Durazno
    5: "🥝",  // Kiwi
    6: "🍇",  // Uvas
    7: "🍍",  // Piña
    8: "🍌",  // Banana
    9: "🍊",  // Naranja
    10: "🍋", // Limón
    11: "🍐", // Pera
    12: "🥥", // Coco
    13: "🥭", // Mango
    14: "🫐", // Arándanos
    15: "🍓", // Fresa
    16: "🍈", // Melón
    17: "🍅", // Tomate (botánicamente fruta 😄)
    18: "🌰", // Castaña
  };

  useEffect(() => {
    if (gameState?.tablero) {
      setCartas(gameState.tablero);
    }
  }, [gameState]);

  const jugadorActualGlobal = gameState?.jugadores?.find(j => j.jugadorId === gameState.jugadorActualId);
  const myIdStr = typeof window !== 'undefined' ? localStorage.getItem('currentUserId') : null;
  const myId = myIdStr ? parseInt(myIdStr) : undefined;
  const jugadorPorNombreGlobal = gameState?.jugadores?.find(j => j.nombre?.toLowerCase().trim() === nombreJugador?.toLowerCase().trim());
  const esMiTurnoGlobal = Boolean(
    (myId && gameState?.jugadorActualId === myId) ||
    (jugadorActualGlobal && jugadorPorNombreGlobal && jugadorActualGlobal.jugadorId === jugadorPorNombreGlobal.jugadorId)
  );

  const lastClickRef = useRef<number>(0);
  const manejarClickCarta = async (indice: number) => {
    if (!gameState) return;
    if (bloqueado) return;

    const now = Date.now();
    if (now - lastClickRef.current < 120) return;
    lastClickRef.current = now;

    if (!esMiTurnoGlobal) return;

    const carta = cartas.find(c => c.indice === indice);
    if (!carta || carta.estaEmparejada) return;
    if (cartasTemporales.has(indice)) return; // ya seleccionada
    if (cartasTemporales.size >= 2) return;

    setCartasTemporales(prev => new Set([...prev, indice]));
    const seraSegunda = cartasTemporales.size === 1;
    if (seraSegunda) setBloqueado(true);

    const nombreParaEnviar = jugadorPorNombreGlobal?.nombre || jugadorActualGlobal?.nombre || nombreJugador;
    try {
      await cambiarTurnoMutation.mutateAsync({ partidaId, nombreJugador: nombreParaEnviar, indice });
    } catch (error) {
      console.error('Error al voltear carta medio:', error);
      setCartasTemporales(prev => {
        const nuevo = new Set(prev);
        nuevo.delete(indice);
        return nuevo;
      });
      if (seraSegunda) setBloqueado(false);
    }
  };

  useEffect(() => {
    if (!gameState) return;

    const currentCartasTemporales = cartasTemporales.size;
    if (currentCartasTemporales > 0) {
      const cartasTemporalesArray = Array.from(cartasTemporales);
      const todasSonParejas = cartasTemporalesArray.every(indice =>
        cartas.find(c => c.indice === indice)?.estaEmparejada
      );

      if (todasSonParejas) {
        setCartasTemporales(new Set());
        setBloqueado(false);
      } else if (currentCartasTemporales === 2) {
        setTimeout(() => {
          setCartasTemporales(new Set());
          setBloqueado(false);
        }, 1200); // un poco más rápido para mantener dinamismo
      } else {
        setBloqueado(false);
      }
    } else {
      setBloqueado(false);
    }
  }, [gameState, gameState?.numeroTurno, cartas, cartasTemporales]);

  const renderizarCarta = (carta: CartaTableroDto) => {
    const estaVolteadaTemp = cartasTemporales.has(carta.indice);
    const estaVolteada = carta.estaEmparejada || estaVolteadaTemp;
    const puedeClickear = esMiTurnoGlobal && !carta.estaEmparejada && !bloqueado;

    const fruta = emojis[carta.clavePareja];
    const contenido = fruta || '❔';

    return (
      <button
        key={carta.indice}
        onClick={() => puedeClickear && manejarClickCarta(carta.indice)}
        disabled={!puedeClickear}
        className={`group relative w-[90px] h-[90px] [perspective:900px] focus:outline-none select-none`}
      >
        <div className={`relative size-full rounded-2xl transition-all duration-500 [transform-style:preserve-3d]
          ${estaVolteada ? '[transform:rotateY(180deg)]' : ''}
          ${puedeClickear ? 'cursor-pointer' : 'cursor-default'}
        `}>
          <div className={`absolute inset-0 rounded-2xl border border-white/10 flex items-center justify-center text-3xl font-bold backface-hidden
            bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 shadow-lg
            group-hover:from-slate-600 group-hover:via-slate-700 group-hover:to-slate-800
            ${puedeClickear ? 'ring-1 ring-cyan-400/30 hover:ring-cyan-300/50' : ''}
          `}>
            <span className="text-cyan-300/60 text-4xl select-none">❓</span>
            <div className="absolute inset-0 rounded-2xl opacity-20 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.4),transparent)]" />
          </div>
          <div className={`absolute inset-0 rounded-2xl border-2 flex flex-col items-center justify-center text-3xl font-bold [transform:rotateY(180deg)] backface-hidden
            ${carta.estaEmparejada
              ? 'bg-gradient-to-br from-emerald-400 via-emerald-500 to-emerald-600 text-white border-emerald-300 shadow-[0_0_15px_-2px_rgba(16,185,129,0.7)]'
              : 'bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-500 text-white border-fuchsia-300'}
          `}>
            <span className="drop-shadow-md">{contenido}</span>
            <div className="text-[9px] mt-1 tracking-wider font-semibold uppercase opacity-80">
              {carta.estaEmparejada ? 'Match' : 'Fruta'}
            </div>
            {carta.estaEmparejada && <div className="absolute inset-0 rounded-2xl animate-ping bg-emerald-400/20" />}
          </div>
        </div>
      </button>
    );
  };

  const jugadorActual = jugadorActualGlobal;
  const esMiTurno = esMiTurnoGlobal;
  const juegoTerminado = gameState?.ganadorId !== null && gameState?.ganadorId !== undefined;
  const ganador = juegoTerminado ? gameState?.jugadores?.find(j => j.jugadorId === gameState.ganadorId) : null;

  return (
    <div className="flex flex-col items-center gap-8">
      {typeof window !== 'undefined' && window.location.search.includes('debug') && (
        <div className="fixed bottom-4 left-4 z-50 text-[10px] font-mono bg-black/70 text-emerald-200 p-2 rounded shadow border border-emerald-500/30 space-y-1 max-w-xs">
          <div className="font-bold text-emerald-300">DEBUG TURN (MEDIO)</div>
          <div>myId: {myId ?? 'null'} | jugadorActualId: {gameState?.jugadorActualId ?? 'null'}</div>
          <div>jugadorActualNombre: {jugadorActual?.nombre || '---'}</div>
          <div>propNombre: {nombreJugador}</div>
          <div>esMiTurno: {esMiTurno ? 'si' : 'no'}</div>
          <div>bloqueado: {bloqueado ? 'si' : 'no'}</div>
          <div>tempCards: {Array.from(cartasTemporales).join(',') || '[]'}</div>
        </div>
      )}
      <div className={`relative rounded-3xl px-10 py-6 text-center shadow-2xl overflow-hidden transition-all duration-500
        ${esMiTurno ? 'bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-800 ring-2 ring-emerald-400/50' : 'bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 ring-1 ring-white/10'}
      `}>
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.4),transparent)]" />
        <h3 className="text-2xl font-extrabold tracking-tight text-white drop-shadow mb-2">
          {esMiTurno ? '🎮 ¡Tu turno!' : `⏳ Turno de ${jugadorActual?.nombre || '...'}`}
        </h3>
        <div className="flex items-center justify-center gap-4 text-sm text-gray-100 font-medium">
          <span className="inline-flex items-center gap-1">👤 <strong className="font-semibold text-white/90">{nombreJugador}</strong></span>
          <span className="opacity-30">•</span>
          <span className="inline-flex items-center gap-1">🔁 Turno <strong className="text-white/90">#{gameState?.numeroTurno || 1}</strong></span>
        </div>
        {esMiTurno && <p className="text-xs mt-3 text-emerald-100/90 animate-pulse tracking-wide uppercase font-semibold">Selecciona dos cartas</p>}
      </div>

      <div className="relative">
        <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-black p-8 rounded-[2.5rem] shadow-[0_0_35px_-5px_rgba(0,0,0,0.8)] border border-white/10">
          <div className="grid grid-cols-6 gap-4 w-fit mx-auto">
            {cartas.map(carta => renderizarCarta(carta))}
          </div>
        </div>
        {juegoTerminado && (
          <div className="absolute inset-0 rounded-[2.5rem] flex flex-col items-center justify-center bg-black/60 backdrop-blur-md p-8 gap-6">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 mb-2">¡Partida Terminada!</h2>
              {ganador ? (
                <p className="text-lg text-white font-semibold">🏆 Ganador: <span className="text-emerald-300">{ganador.nombre}</span> con <span className="text-amber-300">{ganador.puntaje}</span> puntos</p>
              ) : (
                <p className="text-white">Fin de la partida</p>
              )}
            </div>
            <div className="w-full max-w-sm bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-xl">
              <h3 className="text-sm font-bold text-gray-300 mb-2">Marcador final</h3>
              <ul className="space-y-1 text-sm">
                {gameState?.jugadores?.slice().sort((a,b)=> (b.puntaje||0)-(a.puntaje||0)).map(j => (
                  <li key={j.jugadorId} className="flex justify-between text-gray-200">
                    <span className={j.jugadorId === ganador?.jugadorId ? 'font-semibold text-emerald-300' : ''}>{j.nombre}</span>
                    <span className="font-mono">{j.puntaje}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
        {bloqueado && (
          <div className="absolute top-3 right-4 text-xs text-emerald-300/80 flex items-center gap-2">
            <span className="inline-block size-2 rounded-full bg-emerald-400 animate-pulse" />
            Procesando...
          </div>
        )}
      </div>
    </div>
  );
};

export default TableroMedioConectado;
