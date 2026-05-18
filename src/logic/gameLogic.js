// Configuración por dificultad
export const DIFFICULTY_CONFIG = {
  facil: {
    maxNumber: 10,
    operations: ['+', '-'],
    timePerQuestion: 10,
  },
  medio: {
    maxNumber: 50,
    operations: ['+', '-', '*'],
    timePerQuestion: 8,
  },
  dificil: {
    maxNumber: 100,
    operations: ['+', '-', '*', '/'],
    timePerQuestion: 5,
  },
};

// Genera un número aleatorio entre min y max
const randomInt = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

// Genera una operación según la dificultad
export const generateOperation = (difficulty) => {
  const config = DIFFICULTY_CONFIG[difficulty];
  const operation =
    config.operations[randomInt(0, config.operations.length - 1)];

  let a = randomInt(1, config.maxNumber);
  let b = randomInt(1, config.maxNumber);

  // Evitar negativos en resta
  if (operation === '-' && b > a) [a, b] = [b, a];

  // División exacta
  if (operation === '/') {
    b = randomInt(1, 10);
    a = b * randomInt(1, 10);
  }

  const result = eval(`${a} ${operation} ${b}`);

  return {
    a,
    b,
    operation,
    result: Math.round(result),
    question: `${a} ${operation} ${b}`,
  };
};

// Genera opciones para múltiple choice
export const generateChoices = (correctResult) => {
  const choices = new Set([correctResult]);
  while (choices.size < 4) {
    const offset = randomInt(-10, 10);
    if (offset !== 0) choices.add(correctResult + offset);
  }
  return [...choices].sort(() => Math.random() - 0.5);
};

// Calcula el puntaje
export const calculateScore = (isCorrect, timeUsed, timeLimit) => {
  if (!isCorrect) return -30;
  const ratio = timeUsed / timeLimit;
  if (ratio < 0.75) return 100;
  return 70;
};