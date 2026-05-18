import { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, TextInput, StyleSheet, Alert,
} from 'react-native';
import { colors } from '../theme';
import { generateOperation, generateChoices, calculateScore, DIFFICULTY_CONFIG,
} from '../logic/gameLogic';
import { saveResult, saveHighScore } from '../storage/storage';

export default function GameScreen({ route, navigation }) {
  const { difficulty, mode, rounds } = route.params;
  const timeLimit = DIFFICULTY_CONFIG[difficulty].timePerQuestion;

  const [operation, setOperation] = useState(null);
  const [choices, setChoices] = useState([]);
  const [userInput, setUserInput] = useState('');
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const [currentRound, setCurrentRound] = useState(1);
  const [totalScore, setTotalScore] = useState(0);
  const [results, setResults] = useState([]);
  const [answered, setAnswered] = useState(false);

  const timerRef = useRef(null);
  const startTimeRef = useRef(null);

  useEffect(() => {
    loadNextQuestion();
    return () => clearInterval(timerRef.current);
  }, []);

  const loadNextQuestion = () => {
    const op = generateOperation(difficulty);
    setOperation(op);
    setUserInput('');
    setAnswered(false);
    setTimeLeft(timeLimit);
    startTimeRef.current = Date.now();

    if (mode === 'multiple_choice') {
      setChoices(generateChoices(op.result));
    }
    if (mode === 'contra_reloj') {
      setChoices(generateChoices(op.result));
    }

    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleAnswer(null, op);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleAnswer = (answer, currentOp = operation) => {
    if (answered) return;
    clearInterval(timerRef.current);
    setAnswered(true);

    const timeUsed = (Date.now() - startTimeRef.current) / 1000;
    let isCorrect = false;

    if (answer === null) {
      isCorrect = false;
    } else if (mode === 'verdadero_falso') {
      isCorrect = answer === (currentOp.result === currentOp.shownResult);
    } else {
      isCorrect = Number(answer) === currentOp.result;
    }

    const points = answer === null
      ? -50
      : calculateScore(isCorrect, timeUsed, timeLimit);

    const newScore = totalScore + points;
    setTotalScore(newScore);

    const newResult = {
      question: currentOp.question,
      correctAnswer: currentOp.result,
      userAnswer: answer,
      isCorrect,
      points,
      timeUsed: timeUsed.toFixed(1),
    };

    const updatedResults = [...results, newResult];
    setResults(updatedResults);

    const isLastRound = currentRound >= rounds;

    if (mode === 'contra_reloj' && !isCorrect) {
      finishGame(updatedResults, newScore);
      return;
    }

    if (isLastRound) {
      finishGame(updatedResults, newScore);
    } else {
      setTimeout(() => {
        setCurrentRound((prev) => prev + 1);
        loadNextQuestion();
      }, 800);
    }
  };

  const finishGame = async (finalResults, finalScore) => {
    await saveHighScore(difficulty, mode, finalScore);
    await saveResult({
      difficulty,
      mode,
      score: finalScore,
      rounds: finalResults.length,
      date: new Date().toLocaleDateString(),
    });
    navigation.replace('Result', {
      results: finalResults,
      score: finalScore,
      difficulty,
      mode,
    });
  };

  const handleVFAnswer = (answer) => {
    handleAnswer(answer);
  };

  if (!operation) return null;

  // Modo verdadero/falso: para mostrar resultado incorrecto a veces
  const shownResult = mode === 'verdadero_falso'
    ? (Math.random() > 0.5
      ? operation.result
      : operation.result + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 5 + 1))
    : operation.result;

  if (operation && !operation.shownResult) {
    operation.shownResult = shownResult;
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.roundText}>
          {mode === 'contra_reloj' ? `Ronda ${currentRound}` : `${currentRound} / ${rounds}`}
        </Text>
        <Text style={styles.scoreText}>Puntaje: {totalScore}</Text>
      </View>

      {/* Timer */}
      <View style={[styles.timerBar, { backgroundColor: timeLeft > 3 ? colors.primary : '#e74c3c' }]}>
        <Text style={styles.timerText}>{timeLeft}s</Text>
      </View>

      {/* Pregunta */}
      <View style={styles.questionCard}>
        <Text style={styles.questionText}>
          {mode === 'verdadero_falso'
            ? `${operation.question} = ${operation.shownResult}`
            : `${operation.question} = ?`}
        </Text>
      </View>

      {/* Respuesta según modo */}
      {mode === 'clasico' && (
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={userInput}
            onChangeText={setUserInput}
            placeholder="Tu respuesta..."
            placeholderTextColor={colors.accent}
            editable={!answered}
          />
          <TouchableOpacity
            style={styles.confirmButton}
            onPress={() => handleAnswer(userInput)}
            disabled={answered}
          >
            <Text style={styles.confirmText}>Confirmar</Text>
          </TouchableOpacity>
        </View>
      )}

      {mode === 'verdadero_falso' && (
        <View style={styles.row}>
          <TouchableOpacity
            style={[styles.vfButton, { backgroundColor: '#27ae60' }]}
            onPress={() => handleVFAnswer(true)}
            disabled={answered}
          >
            <Text style={styles.vfText}>✓ Verdadero</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.vfButton, { backgroundColor: '#e74c3c' }]}
            onPress={() => handleVFAnswer(false)}
            disabled={answered}
          >
            <Text style={styles.vfText}>✗ Falso</Text>
          </TouchableOpacity>
        </View>
      )}

      {(mode === 'multiple_choice' || mode === 'contra_reloj') && (
        <View style={styles.choicesGrid}>
          {choices.map((choice, i) => (
            <TouchableOpacity
              key={i}
              style={styles.choiceButton}
              onPress={() => handleAnswer(choice)}
              disabled={answered}
            >
              <Text style={styles.choiceText}>{choice}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {answered && (
        <Text style={styles.feedbackText}>
          {results[results.length - 1]?.isCorrect ? 'Correcto!' : 'Incorrecto'}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  roundText: {
    color: colors.accent,
    fontSize: 16,
    fontWeight: 'bold',
  },
  scoreText: {
    color: colors.secondary,
    fontSize: 16,
    fontWeight: 'bold',
  },
  timerBar: {
    width: '100%',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  timerText: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  questionCard: {
    backgroundColor: colors.card,
    padding: 32,
    borderRadius: 16,
    width: '100%',
    alignItems: 'center',
  },
  questionText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  inputContainer: {
    width: '100%',
    gap: 12,
  },
  input: {
    backgroundColor: colors.card,
    color: colors.text,
    fontSize: 24,
    padding: 16,
    borderRadius: 12,
    textAlign: 'center',
    borderWidth: 2,
    borderColor: colors.primary,
  },
  confirmButton: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  confirmText: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',
    gap: 16,
    width: '100%',
  },
  vfButton: {
    flex: 1,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  vfText: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  choicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'center',
    width: '100%',
  },
  choiceButton: {
    backgroundColor: colors.card,
    padding: 20,
    borderRadius: 12,
    width: '45%',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.primary,
  },
  choiceText: {
    color: colors.text,
    fontSize: 24,
    fontWeight: 'bold',
  },
  feedbackText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.secondary,
  },
});