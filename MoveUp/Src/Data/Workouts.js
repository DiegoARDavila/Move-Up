// Dados de exemplo compartilhados por Home, Treinos, Busca e Detalhe.
// Depois podem ser trocados por armazenamento local ou API.

const raw = [
  {
    id: 'forca-superior',
    title: 'Força Superior',
    category: 'Musculação',
    minutes: 42,
    level: 'Intermediário',
    muscles: 'Peito • Costas • Ombros',
    exercises: [
      { id: 'supino-reto', name: 'Supino Reto', prescription: '4 × 10–12', muscle: 'Peitoral' },
      { id: 'remada-curvada', name: 'Remada Curvada', prescription: '4 × 10–12', muscle: 'Costas' },
      { id: 'desenvolvimento', name: 'Desenvolvimento', prescription: '3 × 12', muscle: 'Deltóide' },
      { id: 'crucifixo-reto', name: 'Crucifixo Reto', prescription: '3 × 15', muscle: 'Peitoral' },
      { id: 'puxada-frontal', name: 'Puxada Frontal', prescription: '4 × 10', muscle: 'Latíssimo' },
      { id: 'rosca-direta', name: 'Rosca Direta', prescription: '3 × 12', muscle: 'Bíceps' },
      { id: 'triceps-pulley', name: 'Tríceps Pulley', prescription: '3 × 12', muscle: 'Tríceps' },
      { id: 'elevacao-lateral', name: 'Elevação Lateral', prescription: '3 × 15', muscle: 'Deltóide' },
    ],
  },
  {
    id: 'hiit-cardio',
    title: 'HIIT Cardio 20min',
    category: 'Cardio',
    minutes: 22,
    level: 'Avançado',
    muscles: 'Corpo todo',
    exercises: [
      { id: 'polichinelo', name: 'Polichinelo', prescription: '4 × 30s', muscle: 'Corpo todo' },
      { id: 'burpee', name: 'Burpee', prescription: '4 × 30s', muscle: 'Corpo todo' },
      { id: 'joelho-alto', name: 'Joelho Alto', prescription: '4 × 30s', muscle: 'Pernas' },
      { id: 'escalador', name: 'Escalador', prescription: '4 × 30s', muscle: 'Core' },
      { id: 'agachamento-salto', name: 'Agachamento com Salto', prescription: '4 × 30s', muscle: 'Pernas' },
      { id: 'pular-corda', name: 'Pular Corda', prescription: '4 × 30s', muscle: 'Cardio' },
    ],
  },
  {
    id: 'mobilidade',
    title: 'Mobilidade e Flexibilidade',
    category: 'Mobilidade',
    minutes: 30,
    level: 'Iniciante',
    muscles: 'Coluna • Quadril • Ombros',
    exercises: [
      { id: 'gato-vaca', name: 'Gato-Vaca', prescription: '2 × 10', muscle: 'Coluna' },
      { id: 'rotacao-toracica', name: 'Rotação Torácica', prescription: '2 × 10', muscle: 'Coluna' },
      { id: 'rotacao-ombros', name: 'Rotação de Ombros', prescription: '2 × 10', muscle: 'Ombros' },
      { id: 'alongamento-peitoral', name: 'Alongamento de Peitoral', prescription: '2 × 30s', muscle: 'Peitoral' },
      { id: 'circulos-quadril', name: 'Círculos de Quadril', prescription: '2 × 10', muscle: 'Quadril' },
      { id: 'afundo-alongamento', name: 'Afundo com Alongamento', prescription: '2 × 30s', muscle: 'Quadril' },
      { id: 'alongamento-posteriores', name: 'Alongamento de Posteriores', prescription: '2 × 30s', muscle: 'Posteriores' },
      { id: 'cachorro-olhando-baixo', name: 'Cachorro Olhando p/ Baixo', prescription: '2 × 30s', muscle: 'Corpo todo' },
      { id: 'rotacao-tronco', name: 'Rotação de Tronco', prescription: '2 × 10', muscle: 'Core' },
      { id: 'postura-crianca', name: 'Postura da Criança', prescription: '2 × 40s', muscle: 'Costas' },
    ],
  },
  {
    id: 'pernas-gluteos',
    title: 'Pernas e Glúteos',
    category: 'Musculação',
    minutes: 50,
    level: 'Intermediário',
    muscles: 'Quadríceps • Glúteos • Posteriores',
    exercises: [
      { id: 'agachamento-livre', name: 'Agachamento Livre', prescription: '4 × 12', muscle: 'Quadríceps' },
      { id: 'leg-press', name: 'Leg Press', prescription: '4 × 12', muscle: 'Quadríceps' },
      { id: 'stiff', name: 'Stiff', prescription: '3 × 12', muscle: 'Posteriores' },
      { id: 'afundo', name: 'Afundo', prescription: '3 × 12', muscle: 'Glúteos' },
      { id: 'elevacao-pelvica', name: 'Elevação Pélvica', prescription: '4 × 12', muscle: 'Glúteos' },
      { id: 'cadeira-extensora', name: 'Cadeira Extensora', prescription: '3 × 15', muscle: 'Quadríceps' },
      { id: 'mesa-flexora', name: 'Mesa Flexora', prescription: '3 × 15', muscle: 'Posteriores' },
      { id: 'abducao-quadril', name: 'Abdução de Quadril', prescription: '3 × 15', muscle: 'Glúteos' },
      { id: 'panturrilha-em-pe', name: 'Panturrilha em Pé', prescription: '4 × 15', muscle: 'Panturrilha' },
    ],
  },
];

// Adiciona exerciseCount para as telas não precisarem contar
export const workouts = raw.map((w) => ({ ...w, exerciseCount: w.exercises.length }));

export const categories = ['Todos', 'Musculação', 'Cardio', 'Mobilidade'];

export function getWorkoutById(id) {
  return workouts.find((w) => w.id === id);
}

export function getExerciseById(id) {
  for (const w of workouts) {
    const found = w.exercises.find((e) => e.id === id);
    if (found) return { ...found, workoutId: w.id };
  }
  return undefined;
}