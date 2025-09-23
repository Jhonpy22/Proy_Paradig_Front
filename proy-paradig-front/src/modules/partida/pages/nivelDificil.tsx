import { PlayerCard } from '../components/PlayerCard'
import GameHeader from '../components/GameHeader'
import GameResults from '../components/GameResults'
import TableroDificilConectado from '../../turnos/hooks/tableroDificilConectado'
import { useGameHub } from '../../../hooks/useSignalR'
import { useParams, useNavigate } from '@tanstack/react-router'
import { useEffect, useState, useCallback } from 'react'
import api from '../../../api/apiConfig'
import { getHubConnection } from '../../../api//signalr'
import type { PartidaDto } from '../../../models/types/partida-types/PartidaDto.types'
import type { PartidaJugadorDto } from '../../../models/types/partida-types/PartidaJugadorDto.types'

const NivelDificil = () => {
  const { salaId } = useParams({ from: '/nivel-dificil/$salaId' })
  const navigate = useNavigate()
  const [partidaId, setPartidaId] = useState<number | null>(null)
  const [gameState, setGameState] = useState<PartidaDto | null>(null)
  const [, setSalaIdFromAPI] = useState<number | null>(null)
  const [currentUserId, setCurrentUserId] = useState<number | null>(null)
  const [nombreJugadorActual, setNombreJugadorActual] = useState<string>('')
  const [showResults, setShowResults] = useState(false)
  const [finalRanking, setFinalRanking] = useState<PartidaJugadorDto[]>([])
  const [gameEndReason, setGameEndReason] = useState<string>('')

  const cargarJugadores = useCallback(async () => {
    if (!salaId) return
    try {
      const salaResponse = await api.get(`/api/salas/codigo/${salaId}`)
      if (salaResponse.data?.salaId) setSalaIdFromAPI(salaResponse.data.salaId)
      const storedUserId = localStorage.getItem('currentUserId')
      const storedPlayerName = localStorage.getItem('currentPlayerName')
      if (storedUserId) setCurrentUserId(parseInt(storedUserId))
      if (storedPlayerName) setNombreJugadorActual(storedPlayerName)
    } catch (e) { console.error('Error al cargar datos de sala (difícil):', e) }
  }, [salaId])

  useGameHub({
    onPlayerJoined: () => cargarJugadores(),
    onGameUpdated: (updated) => { setGameState(updated); if (updated?.partidaId) setPartidaId(updated.partidaId) },
    onGameEnded: (finalState) => {
      if (typeof finalState === 'object' && 'jugadores' in finalState) {
        const ranking = finalState.jugadores?.sort((a,b)=> b.puntaje - a.puntaje) || []
        setFinalRanking(ranking); setGameEndReason('¡Todas las parejas encontradas!'); setShowResults(true)
      }
    },
    onRankingUpdated: (r) => { if (r.Ranking) { setFinalRanking(r.Ranking); setGameEndReason('¡Juego completado!'); setShowResults(true) } }
  })

  useEffect(() => {
    const conn = getHubConnection()
    const joinRoom = async () => {
      try { if (conn.state === 'Connected') await conn.invoke('JoinRoom', salaId); await cargarJugadores() } catch (e) { console.error('Error al unirse sala difícil:', e) }
    }
    if (conn.state === 'Disconnected') conn.start().then(joinRoom); else joinRoom()
  }, [salaId, cargarJugadores])

  useEffect(() => { if (gameState && currentUserId && !nombreJugadorActual) { const j = gameState.jugadores?.find(x => x.jugadorId === currentUserId); if (j) setNombreJugadorActual(j.nombre) } }, [gameState, currentUserId, nombreJugadorActual])

  const handleCloseResults = () => { setShowResults(false); navigate({ to: '/' }) }

  return (
    <div className='min-h-screen w-full flex flex-col items-center gap-6 bg-gradient-to-br from-gray-950 via-slate-900 to-gray-900 text-white px-4 py-6'>
      <div className='w-full max-w-7xl flex flex-col gap-8'>
        <GameHeader salaCodigo={salaId} dificultadLabel='Nivel Difícil' dimension='4 x 6' gameState={gameState} jugadorActualNombre={nombreJugadorActual} />
        <div className='w-full overflow-x-auto pb-2'>
          <div className='flex gap-4 min-w-max'>
            {gameState?.jugadores?.map(j => (
              <PlayerCard key={j.jugadorId} jugador={j} gameState={gameState} />
            ))}
          </div>
        </div>
        <div className='flex justify-center'>
          {partidaId && nombreJugadorActual && (
            <TableroDificilConectado partidaId={partidaId} nombreJugador={nombreJugadorActual} gameState={gameState} />
          )}
        </div>
      </div>
      {showResults && finalRanking.length > 0 && (
        <GameResults ranking={finalRanking} motivo={gameEndReason} onClose={handleCloseResults} />
      )}
    </div>
  )
}

export default NivelDificil

