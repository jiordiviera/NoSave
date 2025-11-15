import AsyncStorage from '@react-native-async-storage/async-storage';
import { type Country } from '@/constants/Countries';

export interface HistoryEntry {
  id: string;
  phoneNumber: string;
  formattedNumber: string;
  country: Country;
  timestamp: number;
  displayName?: string; // Pour plus tard si on veut permettre de nommer les contacts
}

const HISTORY_KEY = 'whatsapp_history';
const MAX_HISTORY_ENTRIES = 50; // Limite du nombre d'entrées

/**
 * Ajoute un numéro à l'historique
 */
export async function addToHistory(
  phoneNumber: string,
  formattedNumber: string,
  country: Country
): Promise<void> {
  try {
    const history = await getHistory();
    
    // Vérifier si le numéro existe déjà (éviter les doublons)
    const existingIndex = history.findIndex(
      entry => entry.formattedNumber === formattedNumber
    );

    const newEntry: HistoryEntry = {
      id: `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      phoneNumber,
      formattedNumber,
      country,
      timestamp: Date.now()
    };

    let updatedHistory: HistoryEntry[];

    if (existingIndex !== -1) {
      // Mettre à jour l'entrée existante et la remonter en haut
      updatedHistory = [
        { ...history[existingIndex], timestamp: Date.now() },
        ...history.filter((_, index) => index !== existingIndex)
      ];
    } else {
      // Ajouter une nouvelle entrée en haut
      updatedHistory = [newEntry, ...history];
    }

    // Limiter le nombre d'entrées
    if (updatedHistory.length > MAX_HISTORY_ENTRIES) {
      updatedHistory = updatedHistory.slice(0, MAX_HISTORY_ENTRIES);
    }

    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
  } catch (error) {
    console.warn('Erreur lors de l\'ajout à l\'historique:', error);
  }
}

/**
 * Récupère l'historique complet
 */
export async function getHistory(): Promise<HistoryEntry[]> {
  try {
    const historyData = await AsyncStorage.getItem(HISTORY_KEY);
    if (historyData) {
      const history: HistoryEntry[] = JSON.parse(historyData);
      // Trier par timestamp décroissant (plus récent en premier)
      return history.sort((a, b) => b.timestamp - a.timestamp);
    }
    return [];
  } catch (error) {
    console.warn('Erreur lors de la récupération de l\'historique:', error);
    return [];
  }
}

/**
 * Supprime une entrée de l'historique
 */
export async function removeFromHistory(entryId: string): Promise<void> {
  try {
    const history = await getHistory();
    const updatedHistory = history.filter(entry => entry.id !== entryId);
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
  } catch (error) {
    console.warn('Erreur lors de la suppression de l\'historique:', error);
  }
}

/**
 * Vide complètement l'historique
 */
export async function clearHistory(): Promise<void> {
  try {
    await AsyncStorage.removeItem(HISTORY_KEY);
  } catch (error) {
    console.warn('Erreur lors de la suppression de l\'historique:', error);
  }
}

/**
 * Récupère les derniers numéros (pour suggestion rapide)
 */
export async function getRecentNumbers(limit: number = 5): Promise<HistoryEntry[]> {
  try {
    const history = await getHistory();
    return history.slice(0, limit);
  } catch (error) {
    console.warn('Erreur lors de la récupération des numéros récents:', error);
    return [];
  }
}

/**
 * Formate la date d'une entrée pour l'affichage
 */
export function formatHistoryDate(timestamp: number): string {
  const now = Date.now();
  const diff = now - timestamp;
  
  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (minutes < 1) return 'À l\'instant';
  if (minutes < 60) return `Il y a ${minutes} min`;
  if (hours < 24) return `Il y a ${hours}h`;
  if (days < 7) return `Il y a ${days} jour${days > 1 ? 's' : ''}`;
  
  // Pour les dates plus anciennes, afficher la date complète
  return new Date(timestamp).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}