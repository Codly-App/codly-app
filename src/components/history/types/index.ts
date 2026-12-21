// Formato do histórico de estudo que a API devolve: uma entrada por lição concluída.

export interface HistoryEntry {
    courseId: string;
    lessonId: string;
    xp: number;
    /** Acertos e total de exercícios, ou null quando não foram relatados. */
    hits: number | null;
    total: number | null;
    completedAt: string;
}
