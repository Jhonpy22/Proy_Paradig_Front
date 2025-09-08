import { useEffect } from 'react';
import { getHubConnection } from '../api/signalr';
import type{PartidaDto, PartidaJugadorDto} from '../models/Index';

type GameHubEvents = {
    onPlayerJoined?: (playerName: string) => void;
    onGameUpdated?: (gameState: PartidaDto) => void;
    onTurnChanged?: (nextPlayerName: string) => void;
    onGameEnded?: (finalState: PartidaDto) => void;
    onRankingUpdated?: (rankingData: { Ranking: PartidaJugadorDto[] }) => void;
};

export function useGameHub(events: GameHubEvents) {
    useEffect(() => {
        const connection = getHubConnection();
        
        if (events.onPlayerJoined)
            connection.on('PlayerJoined', events.onPlayerJoined);
        if (events.onGameUpdated)
            connection.on('GameUpdated', events.onGameUpdated);
        if (events.onTurnChanged)
            connection.on('TurnChanged', events.onTurnChanged);
        if (events.onGameEnded)
            connection.on('GameEnded', events.onGameEnded);
        if (events.onRankingUpdated)
            connection.on('RankingUpdated', events.onRankingUpdated);
    
        if (connection.state === 'Disconnected') {
            connection.start().catch(console.error);
        }
    
        return () => {
            connection.off('PlayerJoined');
            connection.off('GameUpdated');
            connection.off('TurnChanged');
            connection.off('GameEnded');
            connection.off('RankingUpdated');
        };
    }, [events]);
}
