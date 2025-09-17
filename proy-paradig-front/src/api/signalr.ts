
import { HubConnectionBuilder, LogLevel, HubConnection,
} from '@microsoft/signalr';

let connection: HubConnection | null = null;

export const getHubConnection = (): HubConnection => {
    if (!connection) {
        connection = new HubConnectionBuilder()
        .withUrl('https://localhost:7132/hubs/game', {
            withCredentials: false ,
        })
        .configureLogging(LogLevel.Information)
        .withAutomaticReconnect()
        .build();
    }
    return connection;
};
