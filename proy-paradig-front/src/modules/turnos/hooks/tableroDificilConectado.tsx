import { useState, useEffect, useRef } from 'react'
import { useCambiarTurno } from '../../partida/hooks/usePartida'
import type { CartaTableroDto } from '../../../models/types/partida-types/CartaTableroDto.types'
import type { PartidaDto } from '../../../models/types/partida-types/PartidaDto.types'

interface Props {
  partidaId: number
  nombreJugador: string
  gameState: PartidaDto | null
}

// Tablero conectado para dificultad: 4 x 6 (24 cartas)
const TableroDificilConectado = ({ partidaId, nombreJugador, gameState }: Props) => {
  const [cartas, setCartas] = useState<CartaTableroDto[]>([])
  const [cartasTemporales, setCartasTemporales] = useState<Set<number>>(new Set())
  const [bloqueado, setBloqueado] = useState(false)
  const cambiarTurnoMutation = useCambiarTurno()

  // Mapeo emojis (0..17) aunque difícil sólo necesita hasta 11
  const emojis: Record<number, string> = {
    0: '🍎', 1: '🍉', 2: '🍒', 3: '🍑', 4: '🥝', 5: '🍇', 6: '🍍', 7: '🍌', 8: '🍊', 9: '🍋', 10: '🍐', 11: '🥥', 12: '🥭', 13: '🫐', 14: '🍓', 15: '🍈', 16: '🍅', 17: '🌰'
  }

  useEffect(() => { if (gameState?.tablero) setCartas(gameState.tablero) }, [gameState])

  const jugadorActualGlobal = gameState?.jugadores?.find(j => j.jugadorId === gameState.jugadorActualId)
  const myIdStr = typeof window !== 'undefined' ? localStorage.getItem('currentUserId') : null
  const myId = myIdStr ? parseInt(myIdStr) : undefined
  const jugadorPorNombreGlobal = gameState?.jugadores?.find(j => j.nombre?.toLowerCase().trim() === nombreJugador?.toLowerCase().trim())
  const esMiTurnoGlobal = Boolean(
    (myId && gameState?.jugadorActualId === myId) ||
    (jugadorActualGlobal && jugadorPorNombreGlobal && jugadorActualGlobal.jugadorId === jugadorPorNombreGlobal.jugadorId)
  )

  const lastClickRef = useRef<number>(0)
  const manejarClickCarta = async (indice: number) => {
    if (!gameState || bloqueado) return
    const now = Date.now(); if (now - lastClickRef.current < 120) return; lastClickRef.current = now
    if (!esMiTurnoGlobal) return
    const carta = cartas.find(c => c.indice === indice)
    if (!carta || carta.estaEmparejada || cartasTemporales.has(indice) || cartasTemporales.size >= 2) return

    setCartasTemporales(prev => new Set([...prev, indice]))
    const seraSegunda = cartasTemporales.size === 1
    if (seraSegunda) setBloqueado(true)
    const nombreParaEnviar = jugadorPorNombreGlobal?.nombre || jugadorActualGlobal?.nombre || nombreJugador
    try {
      await cambiarTurnoMutation.mutateAsync({ partidaId, nombreJugador: nombreParaEnviar, indice })
    } catch {
      setCartasTemporales(prev => { const n = new Set(prev); n.delete(indice); return n })
      if (seraSegunda) setBloqueado(false)
    }
  }

  useEffect(() => {
    if (!gameState) return
    const current = cartasTemporales.size
    if (current > 0) {
      const arr = Array.from(cartasTemporales)
      const todasParejas = arr.every(i => cartas.find(c => c.indice === i)?.estaEmparejada)
      if (todasParejas) { setCartasTemporales(new Set()); setBloqueado(false); }
      else if (current === 2) { setTimeout(() => { setCartasTemporales(new Set()); setBloqueado(false) }, 1400) }
      else setBloqueado(false)
    } else setBloqueado(false)
  }, [gameState, gameState?.numeroTurno, cartas, cartasTemporales])

  const renderizarCarta = (carta: CartaTableroDto) => {
    const estaTemp = cartasTemporales.has(carta.indice)
    const estaVolteada = carta.estaEmparejada || estaTemp
    const puedeClickear = esMiTurnoGlobal && !carta.estaEmparejada && !bloqueado
    const contenido = emojis[carta.clavePareja] ?? '❔'
    return (
      <button key={carta.indice} disabled={!puedeClickear} onClick={() => puedeClickear && manejarClickCarta(carta.indice)} className={`group relative w-[95px] h-[95px] [perspective:900px] focus:outline-none select-none`}>
        <div className={`relative size-full rounded-xl transition-all duration-500 [transform-style:preserve-3d] ${estaVolteada ? '[transform:rotateY(180deg)]' : ''} ${puedeClickear ? 'cursor-pointer' : 'cursor-default'}`}>
          <div className={`absolute inset-0 rounded-xl border border-white/10 flex items-center justify-center text-3xl font-bold backface-hidden bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 shadow-lg group-hover:from-slate-600 group-hover:via-slate-700 group-hover:to-slate-800 ${puedeClickear ? 'ring-1 ring-red-400/30 hover:ring-red-300/50' : ''}`}>
            <span className='text-red-300/60 text-4xl select-none'>❓</span>
            <div className='absolute inset-0 rounded-xl opacity-20 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.4),transparent)]' />
          </div>
          <div className={`absolute inset-0 rounded-xl border-2 flex flex-col items-center justify-center text-3xl font-bold [transform:rotateY(180deg)] backface-hidden ${carta.estaEmparejada ? 'bg-gradient-to-br from-rose-500 via-pink-500 to-fuchsia-600 text-white border-pink-300 shadow-[0_0_15px_-2px_rgba(244,114,182,0.7)]' : 'bg-gradient-to-br from-indigo-600 via-purple-600 to-rose-500 text-white border-fuchsia-300'}`}>
            <span className='drop-shadow-md'>{contenido}</span>
            <div className='text-[9px] mt-1 tracking-wider font-semibold uppercase opacity-80'>{carta.estaEmparejada ? 'Match' : 'Fruta'}</div>
            {carta.estaEmparejada && <div className='absolute inset-0 rounded-xl animate-ping bg-pink-400/20' />}
          </div>
        </div>
      </button>
    )
  }

  const juegoTerminado = gameState?.ganadorId !== null && gameState?.ganadorId !== undefined
  const ganador = juegoTerminado ? gameState?.jugadores?.find(j => j.jugadorId === gameState.ganadorId) : null

  return (
    <div className='flex flex-col items-center gap-8'>
      <div className={`relative rounded-3xl px-10 py-6 text-center shadow-2xl overflow-hidden transition-all duration-500 ${esMiTurnoGlobal ? 'bg-gradient-to-br from-rose-600 via-pink-700 to-fuchsia-800 ring-2 ring-pink-400/50' : 'bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 ring-1 ring-white/10'}`}>
        <div className='absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.4),transparent)]' />
        <h3 className='text-2xl font-extrabold tracking-tight text-white drop-shadow mb-2'>{esMiTurnoGlobal ? '🔥 ¡Tu turno!' : `⏳ Turno de ${jugadorActualGlobal?.nombre || '...'}`}</h3>
        <div className='flex items-center justify-center gap-4 text-sm text-gray-100 font-medium'>
          <span className='inline-flex items-center gap-1'>👤 <strong className='font-semibold text-white/90'>{nombreJugador}</strong></span>
          <span className='opacity-30'>•</span>
          <span className='inline-flex items-center gap-1'>🔁 Turno <strong className='text-white/90'>#{gameState?.numeroTurno || 1}</strong></span>
        </div>
        {esMiTurnoGlobal && <p className='text-xs mt-3 text-pink-100/90 animate-pulse tracking-wide uppercase font-semibold'>Selecciona dos cartas</p>}
      </div>
      <div className='relative'>
        <div className='bg-gradient-to-br from-slate-800 via-slate-900 to-black p-8 rounded-[2.5rem] shadow-[0_0_35px_-5px_rgba(0,0,0,0.8)] border border-white/10'>
          <div className='grid grid-cols-6 gap-4 w-fit mx-auto'>
            {cartas.map(c => renderizarCarta(c))}
          </div>
        </div>
        {juegoTerminado && (
          <div className='absolute inset-0 rounded-[2.5rem] flex flex-col items-center justify-center bg-black/60 backdrop-blur-md p-8 gap-6'>
            <div className='text-center'>
              <h2 className='text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-fuchsia-400 mb-2'>¡Partida Terminada!</h2>
              {ganador ? (
                <p className='text-lg text-white font-semibold'>🏆 Ganador: <span className='text-rose-300'>{ganador.nombre}</span> con <span className='text-amber-300'>{ganador.puntaje}</span> puntos</p>
              ) : <p className='text-white'>Fin de la partida</p>}
            </div>
            <div className='w-full max-w-sm bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-xl'>
              <h3 className='text-sm font-bold text-gray-300 mb-2'>Marcador final</h3>
              <ul className='space-y-1 text-sm'>
                {gameState?.jugadores?.slice().sort((a,b)=> (b.puntaje||0)-(a.puntaje||0)).map(j => (
                  <li key={j.jugadorId} className='flex justify-between text-gray-200'>
                    <span className={j.jugadorId === ganador?.jugadorId ? 'font-semibold text-rose-300' : ''}>{j.nombre}</span>
                    <span className='font-mono'>{j.puntaje}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
        {bloqueado && (
          <div className='absolute top-3 right-4 text-xs text-pink-300/80 flex items-center gap-2'>
            <span className='inline-block size-2 rounded-full bg-pink-400 animate-pulse' />
            Procesando...
          </div>
        )}
      </div>
    </div>
  )
}

export default TableroDificilConectado
