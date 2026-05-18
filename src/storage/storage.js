import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  HIGH_SCORES: 'high_scores',
  HISTORY: 'history',
};

// Guarda un nuevo resultado en el historial
export const saveResult = async (result) => {
  try {
    const existing = await getHistory();
    const updated = [result, ...existing].slice(0, 50); // máximo 50 registros
    await AsyncStorage.setItem(KEYS.HISTORY, JSON.stringify(updated));
  } catch (e) {
    console.error('Error guardando resultado:', e);
  }
};

// Obtiene el historial completo
export const getHistory = async () => {
  try {
    const data = await AsyncStorage.getItem(KEYS.HISTORY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
};

// Guarda o actualiza el mejor puntaje por dificultad y modo
export const saveHighScore = async (difficulty, mode, score) => {
  try {
    const existing = await getHighScores();
    const key = `${difficulty}_${mode}`;
    if (!existing[key] || score > existing[key]) {
      existing[key] = score;
      await AsyncStorage.setItem(KEYS.HIGH_SCORES, JSON.stringify(existing));
    }
  } catch (e) {
    console.error('Error guardando high score:', e);
  }
};

// Obtiene todos los mejores puntajes
export const getHighScores = async () => {
  try {
    const data = await AsyncStorage.getItem(KEYS.HIGH_SCORES);
    return data ? JSON.parse(data) : {};
  } catch (e) {
    return {};
  }
};

// Borra todo el historial y puntajes
export const clearAll = async () => {
  try {
    await AsyncStorage.multiRemove([KEYS.HIGH_SCORES, KEYS.HISTORY]);
  } catch (e) {
    console.error('Error borrando datos:', e);
  }
};