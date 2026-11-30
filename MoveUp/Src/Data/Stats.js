// Dados de exemplo de histórico e progresso (vindos do protótipo).
// Depois serão calculados a partir dos treinos realmente concluídos.

// Treinos concluídos no mês atual (mais recente primeiro)
export const history = [
  { id: 'h3', day: 8, workoutId: 'forca-superior', minutes: 42 },
  { id: 'h2', day: 6, workoutId: 'mobilidade', minutes: 30 },
  { id: 'h1', day: 3, workoutId: 'pernas-gluteos', minutes: 50 },
];

// Meta e resultado da semana
export const weeklyGoal = 4;
export const workoutsThisWeek = 3;

// Treinos feitos em cada uma das últimas 7 semanas (da mais antiga à mais recente)
export const workoutsPerWeek = [2, 3, 1, 4, 3, 3, 4];

// Conquistas
export const streakDays = 7;
export const workoutsThisMonth = 20;
