import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, Alert } from 'react-native';
import Animated, { FadeInDown, FadeOutLeft } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { 
  getHistory, 
  removeFromHistory, 
  clearHistory,
  formatHistoryDate,
  type HistoryEntry 
} from '@/utils/historyManager';
import { type Country } from '@/constants/Countries';

interface HistoryListProps {
  onSelectNumber: (phoneNumber: string, country: Country) => void;
  className?: string;
}

export default function HistoryList({ onSelectNumber, className = '' }: HistoryListProps) {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Charger l'historique au montage du composant
  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    setIsLoading(true);
    try {
      const historyData = await getHistory();
      setHistory(historyData);
    } catch (error) {
      console.warn('Erreur lors du chargement de l\'historique:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectNumber = async (entry: HistoryEntry) => {
    await Haptics.selectionAsync();
    onSelectNumber(entry.phoneNumber, entry.country);
  };

  const handleRemoveEntry = async (entryId: string) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    Alert.alert(
      'Supprimer de l\'historique',
      'Voulez-vous supprimer ce numéro de l\'historique ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: async () => {
            await removeFromHistory(entryId);
            await loadHistory(); // Recharger la liste
          }
        }
      ]
    );
  };

  const handleClearHistory = () => {
    Alert.alert(
      'Vider l\'historique',
      'Voulez-vous supprimer tout l\'historique ? Cette action est irréversible.',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Tout supprimer',
          style: 'destructive',
          onPress: async () => {
            await clearHistory();
            await loadHistory();
            await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          }
        }
      ]
    );
  };

  const renderHistoryItem = ({ item, index }: { item: HistoryEntry; index: number }) => (
    <Animated.View
      entering={FadeInDown.delay(index * 50).springify()}
      exiting={FadeOutLeft.springify()}
      className="bg-white rounded-2xl mb-3 shadow-sm border border-gray-100"
    >
      <TouchableOpacity
        className="p-4"
        onPress={() => handleSelectNumber(item)}
        onLongPress={() => handleRemoveEntry(item.id)}
      >
        <View className="flex-row items-center">
          {/* Flag et info pays */}
          <View className="mr-3">
            <Text className="text-2xl">{item.country.flag}</Text>
          </View>

          {/* Détails du numéro */}
          <View className="flex-1">
            <Text className="text-gray-900 font-semibold text-lg">
              {item.formattedNumber}
            </Text>
            <View className="flex-row items-center mt-1">
              <Text className="text-gray-500 text-sm">
                {item.country.name} • {formatHistoryDate(item.timestamp)}
              </Text>
            </View>
          </View>

          {/* Indicateur de sélection */}
          <View className="ml-2">
            <Text className="text-gray-400 text-lg">→</Text>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  if (isLoading) {
    return (
      <View className={`${className}`}>
        <Text className="text-gray-500 text-center py-8">
          Chargement de l'historique...
        </Text>
      </View>
    );
  }

  if (history.length === 0) {
    return (
      <View className={`${className}`}>
        <View className="bg-gray-100 rounded-2xl p-6 items-center">
          <Text className="text-6xl mb-3">📞</Text>
          <Text className="text-gray-600 text-center font-medium">
            Aucun historique
          </Text>
          <Text className="text-gray-500 text-center text-sm mt-1">
            Les numéros contactés apparaîtront ici
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View className={className}>
      {/* Header avec bouton clear */}
      <View className="flex-row items-center justify-between mb-4">
        <Text className="text-gray-900 font-semibold text-lg">
          📋 Historique récent
        </Text>
        <TouchableOpacity
          onPress={handleClearHistory}
          className="bg-red-50 px-3 py-1 rounded-full"
        >
          <Text className="text-red-600 text-sm font-medium">Vider</Text>
        </TouchableOpacity>
      </View>

      {/* Liste des entrées */}
      <FlatList
        data={history}
        renderItem={renderHistoryItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        scrollEnabled={true}
        nestedScrollEnabled={true}
      />

      {/* Info pour la suppression */}
      <Text className="text-gray-400 text-xs text-center mt-3">
        Appui long pour supprimer une entrée
      </Text>
    </View>
  );
}