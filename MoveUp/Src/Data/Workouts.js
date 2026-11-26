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
    tags: ['treino em casa'],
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
    tags: ['treino em casa'],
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

// Instruções de execução de cada exercício
const howTo = {
  // Força Superior
  'supino-reto': 'Deite-se no banco, mantenha os pés apoiados e execute o movimento de forma controlada.',
  'remada-curvada': 'Incline o tronco à frente com a coluna neutra, puxe a barra em direção ao abdômen e retorne devagar.',
  desenvolvimento: 'Sentado ou em pé, empurre os pesos acima da cabeça sem arquear a lombar e desça com controle.',
  'crucifixo-reto': 'Deitado, abra os braços com leve flexão nos cotovelos e traga os pesos de volta acima do peito.',
  'puxada-frontal': 'Sentado, puxe a barra até a altura do peito, aproximando as escápulas, e retorne de forma controlada.',
  'rosca-direta': 'Em pé, com os cotovelos junto ao corpo, flexione os braços e desça devagar, sem balançar o tronco.',
  'triceps-pulley': 'Em pé, com os cotovelos fixos ao lado do corpo, estenda os braços para baixo e retorne com controle.',
  'elevacao-lateral': 'Em pé, eleve os braços para os lados até a altura dos ombros, com os cotovelos levemente flexionados.',
  // HIIT Cardio
  polichinelo: 'Salte abrindo pernas e braços ao mesmo tempo e retorne à posição inicial em ritmo constante.',
  burpee: 'Agache, apoie as mãos no chão, leve os pés para trás, volte e finalize com um salto.',
  'joelho-alto': 'Corra no lugar elevando os joelhos até a altura do quadril, com o tronco ereto.',
  escalador: 'Na posição de prancha, alterne levando cada joelho em direção ao peito em ritmo acelerado.',
  'agachamento-salto': 'Agache com a coluna neutra e salte com força, aterrissando de forma suave.',
  'pular-corda': 'Faça pequenos saltos em ritmo constante, girando a corda com os punhos.',
  // Mobilidade
  'gato-vaca': 'Em quatro apoios, alterne arredondar e arquear a coluna, acompanhando a respiração.',
  'rotacao-toracica': 'Em quatro apoios, com uma mão atrás da cabeça, gire o tronco abrindo o cotovelo em direção ao teto.',
  'rotacao-ombros': 'Faça círculos amplos e lentos com os ombros, para frente e depois para trás.',
  'alongamento-peitoral': 'Apoie o antebraço em uma parede e gire o tronco para o lado oposto até sentir o alongamento.',
  'circulos-quadril': 'Em pé, com as mãos na cintura, faça círculos amplos com o quadril nos dois sentidos.',
  'afundo-alongamento': 'Em posição de afundo, leve o quadril à frente até sentir o alongamento na frente da coxa de trás.',
  'alongamento-posteriores': 'Estenda uma perna e incline o tronco à frente com a coluna reta, sem forçar.',
  'cachorro-olhando-baixo': 'Apoie mãos e pés no chão, eleve o quadril formando um V invertido e alongue pernas e costas.',
  'rotacao-tronco': 'Sentado ou em pé, gire o tronco devagar para cada lado, mantendo o quadril estável.',
  'postura-crianca': 'Ajoelhado, sente sobre os calcanhares e estenda os braços à frente, apoiando a testa no chão.',
  // Pernas e Glúteos
  'agachamento-livre': 'Com os pés na largura dos ombros, desça o quadril para trás e para baixo, com a coluna neutra, e suba empurrando o chão.',
  'leg-press': 'Apoie os pés na plataforma, desça os joelhos de forma controlada e empurre sem travar os joelhos no topo.',
  stiff: 'Com leve flexão nos joelhos, incline o tronco à frente levando o quadril para trás e retorne contraindo os glúteos.',
  afundo: 'Dê um passo à frente e desça até os dois joelhos dobrarem, mantendo o tronco ereto, e volte à posição inicial.',
  'elevacao-pelvica': 'Deitado com os pés no chão, eleve o quadril contraindo os glúteos e desça devagar.',
  'cadeira-extensora': 'Sentado, estenda os joelhos até quase a extensão completa e retorne com controle.',
  'mesa-flexora': 'Deitado de bruços, flexione os joelhos levando os calcanhares em direção aos glúteos e desça devagar.',
  'abducao-quadril': 'Afaste a perna para o lado de forma controlada, sem girar o tronco, e retorne devagar.',
  'panturrilha-em-pe': 'Em pé, eleve os calcanhares o máximo possível, pause no topo e desça com controle.',
};

const GENERIC_HOW_TO = 'Execute o movimento de forma controlada, respeitando seus limites.';

function withDetails(exercise, workout) {
  return {
    ...exercise,
    howTo: howTo[exercise.id] ?? GENERIC_HOW_TO,
    workoutId: workout.id,
    workoutCategory: workout.category,
    workoutTags: workout.tags ?? [],
  };
}

export function getExerciseById(id) {
  for (const w of workouts) {
    const found = w.exercises.find((e) => e.id === id);
    if (found) return withDetails(found, w);
  }
  return undefined;
}

export function getAllExercises() {
  return workouts.flatMap((w) => w.exercises.map((e) => withDetails(e, w)));
}

// "4 × 10–12" -> { totalSets: 4, reps: '10–12', unit: 'repetições' }
export function parsePrescription(prescription) {
  const [setsPart, repsPart = ''] = prescription.split('×').map((s) => s.trim());
  return {
    totalSets: parseInt(setsPart, 10) || 1,
    reps: repsPart,
    unit: /s$/.test(repsPart) ? 'segundos' : 'repetições',
  };
}