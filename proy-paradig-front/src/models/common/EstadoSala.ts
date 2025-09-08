export const EstadoSala = {
    Lobby: 0,
    EnJuego: 1,
    Finalizada: 2,
} as const;

export type EstadoSala = typeof EstadoSala[keyof typeof EstadoSala];

export const EstadoSalaNombre: Record<EstadoSala, string> = {
    [EstadoSala.Lobby]: 'En Lobby',
    [EstadoSala.EnJuego]: 'En Juego',
    [EstadoSala.Finalizada]: 'Finalizada',
};
