import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { colors } from '../theme';

const MODE_LABELS = {
  clasico: 'Clásico',
  verdadero_falso: 'Verdadero / Falso',
  multiple_choice: 'Múltiple Choice',
  contra_reloj: 'Contra Reloj',
};

export default function ResultScreen({ route, navigation }) {
  const { results, score, difficulty, mode } = route.params;

  const correct = results.filter((r) => r.isCorrect).length;
  const incorrect = results.filter((r) => !r.isCorrect).length;
  const avgTime =
    (results.reduce((acc, r) => acc + parseFloat(r.timeUsed), 0) / results.length).toFixed(1);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Resultado Final</Text>

      {/* Resumen */}
      <View style={styles.card}>
        <Text style={styles.scoreText}>{score} pts</Text>
        <Text style={styles.detail}>
          {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} · {MODE_LABELS[mode]}
        </Text>
      </View>

      {/* Estadísticas */}
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{correct}</Text>
          <Text style={styles.statLabel}>Correctas</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{incorrect}</Text>
          <Text style={styles.statLabel}>Incorrectas</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{avgTime}s</Text>
          <Text style={styles.statLabel}>Tiempo prom.</Text>
        </View>
      </View>

      {/* Detalle por pregunta */}
      <Text style={styles.sectionTitle}>Detalle</Text>
      {results.map((r, i) => (
        <View key={i} style={[styles.resultRow, { borderLeftColor: r.isCorrect ? '#27ae60' : '#e74c3c' }]}>
          <Text style={styles.resultQuestion}>{r.question} = {r.correctAnswer}</Text>
          <Text style={styles.resultInfo}>
            Tu respuesta: {r.userAnswer ?? 'Sin respuesta'} · {r.timeUsed}s · {r.points > 0 ? '+' : ''}{r.points} pts
          </Text>
        </View>
      ))}

      {/* Botones */}
      <TouchableOpacity
        style={styles.buttonPrimary}
        onPress={() => navigation.navigate('Config')}
      >
        <Text style={styles.buttonText}>Jugar de nuevo</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.buttonSecondary}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.buttonText}>Inicio</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    alignItems: 'center',
    padding: 24,
    gap: 16,
    minHeight: '100%',
    paddingBottom: 48,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.secondary,
    marginTop: 48,
  },
  card: {
    backgroundColor: colors.card,
    padding: 24,
    borderRadius: 16,
    width: '100%',
    alignItems: 'center',
  },
  scoreText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  detail: {
    color: colors.accent,
    fontSize: 15,
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  statBox: {
    flex: 1,
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
  },
  statLabel: {
    color: colors.text,
    fontSize: 12,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.accent,
    alignSelf: 'flex-start',
  },
  resultRow: {
    backgroundColor: colors.card,
    padding: 12,
    borderRadius: 10,
    width: '100%',
    borderLeftWidth: 4,
  },
  resultQuestion: {
    color: colors.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultInfo: {
    color: colors.accent,
    fontSize: 13,
    marginTop: 4,
  },
  buttonPrimary: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginTop: 8,
  },
  buttonSecondary: {
    backgroundColor: colors.card,
    paddingVertical: 16,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
});