export const EstadoDificultad = {
    Facil: 0,
    Medio: 1,
    Dificil: 2,
} as const;

export type Dificultad = typeof EstadoDificultad[keyof typeof EstadoDificultad];

export const DificultadNombre: Record<Dificultad, string> = {
    [EstadoDificultad.Facil]: 'Fácil',
    [EstadoDificultad.Medio]: 'Media',
    [EstadoDificultad.Dificil]: 'Difícil',
};