import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, FlatList, TextInput } from 'react-native';
import { countries, type Country } from '@/constants/Countries';
import { useTheme } from '@/contexts/ThemeContext';

interface CountryPickerProps {
  selectedCountry: Country;
  onCountrySelect: (country: Country) => void;
  className?: string;
}

export default function CountryPicker({ 
  selectedCountry, 
  onCountrySelect, 
  className = '' 
}: CountryPickerProps) {
  const { colors } = useTheme();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Filtrer les pays selon la recherche
  const filteredCountries = countries.filter(country =>
    country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    country.callingCode.includes(searchQuery)
  );

  const handleCountrySelect = (country: Country) => {
    onCountrySelect(country);
    setIsModalVisible(false);
    setSearchQuery('');
  };

  const renderCountryItem = ({ item }: { item: Country }) => (
    <TouchableOpacity
      className="flex-row items-center p-4 border-b border-gray-100"
      onPress={() => handleCountrySelect(item)}
    >
      <Text className="text-2xl mr-3">{item.flag}</Text>
      <View className="flex-1">
        <Text className="text-gray-900 font-medium">{item.name}</Text>
        <Text className="text-gray-500 text-sm">{item.callingCode}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <>
      {/* Bouton pour ouvrir le picker */}
      <TouchableOpacity
        className={`flex-row items-center bg-white border border-gray-200 rounded-2xl p-4 ${className}`}
        onPress={() => setIsModalVisible(true)}
      >
        <Text className="text-2xl mr-2">{selectedCountry.flag}</Text>
        <Text className="text-gray-900 font-medium flex-1">{selectedCountry.callingCode}</Text>
        <Text className="text-gray-400">▼</Text>
      </TouchableOpacity>

      {/* Modal avec la liste des pays */}
      <Modal
        visible={isModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View className="flex-1 bg-gray-50">
          {/* Header */}
          <View className="bg-white border-b border-gray-200 pt-12 pb-4">
            <View className="flex-row items-center justify-between px-4">
              <TouchableOpacity onPress={() => setIsModalVisible(false)}>
                <Text className="text-primary-500 font-medium text-lg">Annuler</Text>
              </TouchableOpacity>
              <Text className="text-gray-900 font-semibold text-lg">Choisir un pays</Text>
              <View className="w-16" />
            </View>
            
            {/* Barre de recherche */}
            <View className="px-4 mt-4">
              <TextInput
                className="bg-gray-100 rounded-xl p-3 text-gray-900"
                placeholder="Rechercher un pays..."
                placeholderTextColor="#9CA3AF"
                value={searchQuery}
                onChangeText={setSearchQuery}
                autoCorrect={false}
              />
            </View>
          </View>

          {/* Liste des pays */}
          <FlatList
            data={filteredCountries}
            renderItem={renderCountryItem}
            keyExtractor={(item) => item.code}
            className="flex-1 bg-white"
            showsVerticalScrollIndicator={false}
          />
        </View>
      </Modal>
    </>
  );
}