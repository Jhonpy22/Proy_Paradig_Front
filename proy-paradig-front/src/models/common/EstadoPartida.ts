export const EstadoPartida = {
    EnProgreso: 0,
    Finalizada: 1,
} as const;

export type EstadoPartida = typeof EstadoPartida[keyof typeof EstadoPartida];

export const EstadoPartidaNombre: Record<EstadoPartida, string> = {
    [EstadoPartida.EnProgreso]: 'En progreso',
    [EstadoPartida.Finalizada]: 'Finalizada',
};
