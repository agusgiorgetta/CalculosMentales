import { useState, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, StyleSheet, Alert,
} from 'react-native';
import { colors } from '../theme';
import { getHistory, getHighScores, clearAll } from '../storage/storage';

const MODE_LABELS = {
  clasico: 'Clásico',
  verdadero_falso: 'V / F',
  multiple_choice: 'M. Choice',
  contra_reloj: 'Contra Reloj',
};

export default function HistoryScreen({ navigation }) {
  const [history, setHistory] = useState([]);
  const [highScores, setHighScores] = useState({});

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const h = await getHistory();
    const hs = await getHighScores();
    setHistory(h);
    setHighScores(hs);
  };

  const handleClear = () => {
    Alert.alert(
      'Borrar todo',
      '¿Estás seguro que querés borrar el historial y puntajes?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Borrar',
          style: 'destructive',
          onPress: async () => {
            await clearAll();
            loadData();
          },
        },
      ]
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Historial</Text>

      {/* Mejores puntajes */}
      <Text style={styles.sectionTitle}>Mejores Puntajes</Text>
      {Object.keys(highScores).length === 0 ? (
        <Text style={styles.emptyText}>Sin puntajes aún</Text>
      ) : (
        Object.entries(highScores).map(([key, score]) => {
          const [diff, ...modeParts] = key.split('_');
          const mode = modeParts.join('_');
          return (
            <View key={key} style={styles.scoreRow}>
              <Text style={styles.scoreKey}>
                {diff.charAt(0).toUpperCase() + diff.slice(1)} · {MODE_LABELS[mode] ?? mode}
              </Text>
              <Text style={styles.scoreValue}>{score} pts</Text>
            </View>
          );
        })
      )}

      {/* Historial */}
      <Text style={styles.sectionTitle}>Partidas recientes</Text>
      {history.length === 0 ? (
        <Text style={styles.emptyText}>Sin partidas aún</Text>
      ) : (
        history.map((item, i) => (
          <View key={i} style={styles.historyRow}>
            <View>
              <Text style={styles.historyMode}>
                {item.difficulty.charAt(0).toUpperCase() + item.difficulty.slice(1)} · {MODE_LABELS[item.mode] ?? item.mode}
              </Text>
              <Text style={styles.historyDetail}>
                {item.rounds} preguntas · {item.date}
              </Text>
            </View>
            <Text style={styles.historyScore}>{item.score} pts</Text>
          </View>
        ))
      )}

      {/* Botones */}
      <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
        <Text style={styles.clearText}>Borrar todo</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>Volver</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    alignItems: 'center',
    padding: 24,
    gap: 12,
    minHeight: '100%',
    paddingBottom: 48,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.secondary,
    marginTop: 48,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.accent,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  emptyText: {
    color: colors.text,
    opacity: 0.5,
    fontSize: 14,
  },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: 10,
    width: '100%',
  },
  scoreKey: {
    color: colors.text,
    fontSize: 15,
  },
  scoreValue: {
    color: colors.secondary,
    fontWeight: 'bold',
    fontSize: 15,
  },
  historyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: 10,
    width: '100%',
  },
  historyMode: {
    color: colors.text,
    fontSize: 15,
    fontWeight: 'bold',
  },
  historyDetail: {
    color: colors.accent,
    fontSize: 13,
    marginTop: 2,
  },
  historyScore: {
    color: colors.secondary,
    fontWeight: 'bold',
    fontSize: 18,
  },
  clearButton: {
    backgroundColor: colors.card,
    paddingVertical: 14,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e74c3c',
    marginTop: 8,
  },
  clearText: {
    color: '#e74c3c',
    fontSize: 16,
    fontWeight: 'bold',
  },
  backText: {
    color: colors.accent,
    fontSize: 15,
    marginTop: 4,
  },
});