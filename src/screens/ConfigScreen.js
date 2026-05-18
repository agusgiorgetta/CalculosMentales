import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../theme';

const DIFFICULTIES = ['facil', 'medio', 'dificil'];
const MODES = [
  { key: 'clasico', label: 'Clásico' },
  { key: 'verdadero_falso', label: 'Verdadero / Falso' },
  { key: 'multiple_choice', label: 'Múltiple Choice' },
  { key: 'contra_reloj', label: 'Contra Reloj' },
];
const ROUNDS = [5, 10, 15, 20];

export default function ConfigScreen({ navigation }) {
  const [difficulty, setDifficulty] = useState('facil');
  const [mode, setMode] = useState('clasico');
  const [rounds, setRounds] = useState(10);

  const handleStart = () => {
    navigation.navigate('Game', { difficulty, mode, rounds });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Configuración</Text>

      <Text style={styles.sectionTitle}>Dificultad</Text>
      <View style={styles.row}>
        {DIFFICULTIES.map((d) => (
          <TouchableOpacity
            key={d}
            style={[styles.chip, difficulty === d && styles.chipSelected]}
            onPress={() => setDifficulty(d)}
          >
            <Text style={[styles.chipText, difficulty === d && styles.chipTextSelected]}>
              {d.charAt(0).toUpperCase() + d.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Modo de juego</Text>
      <View style={styles.column}>
        {MODES.map((m) => (
          <TouchableOpacity
            key={m.key}
            style={[styles.modeButton, mode === m.key && styles.modeButtonSelected]}
            onPress={() => setMode(m.key)}
          >
            <Text style={[styles.modeText, mode === m.key && styles.modeTextSelected]}>
              {m.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Cantidad de preguntas</Text>
      <View style={styles.row}>
        {ROUNDS.map((r) => (
          <TouchableOpacity
            key={r}
            style={[styles.chip, rounds === r && styles.chipSelected]}
            onPress={() => setRounds(r)}
          >
            <Text style={[styles.chipText, rounds === r && styles.chipTextSelected]}>
              {r}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.startButton} onPress={handleStart}>
        <Text style={styles.startText}>Comenzar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>Volver</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 16,
    color: colors.accent,
    fontWeight: 'bold',
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  column: {
    width: '100%',
    gap: 8,
  },
  chip: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  chipSelected: {
    borderColor: colors.secondary,
    backgroundColor: colors.dark,
  },
  chipText: {
    color: colors.text,
    fontSize: 14,
  },
  chipTextSelected: {
    color: colors.secondary,
    fontWeight: 'bold',
  },
  modeButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  modeButtonSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.dark,
  },
  modeText: {
    color: colors.text,
    fontSize: 15,
  },
  modeTextSelected: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  startButton: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 60,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginTop: 16,
  },
  startText: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  backText: {
    color: colors.accent,
    fontSize: 15,
    marginTop: 8,
  },
});