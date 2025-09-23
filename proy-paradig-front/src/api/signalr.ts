import {
  HubConnectionBuilder,
  LogLevel,
  HubConnection,
} from "@microsoft/signalr";

let connection: HubConnection | null = null;

export const getHubConnection = (): HubConnection => {
  if (!connection) {
    connection = new HubConnectionBuilder()
      .withUrl("http://localhost:5069/hubs/game", {
        withCredentials: false,
        skipNegotiation: false,
        transport: 1, // WebSockets
      })
      .configureLogging(LogLevel.Information)
      .withAutomaticReconnect()
      .build();
  }
  return connection;
};
