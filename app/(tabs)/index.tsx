import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { StatusBar } from 'expo-status-bar';

import CountryPicker from '@/components/CountryPicker';
import PhoneInput from '@/components/PhoneInput';
import WhatsAppButton from '@/components/WhatsAppButton';
import HistoryList from '@/components/HistoryList';
import ThemeToggle from '@/components/ThemeToggle';
import { detectUserCountry } from '@/utils/countryDetection';
import { defaultCountry, type Country } from '@/constants/Countries';
import { type ValidationResult } from '@/utils/phoneValidation';
import { useTheme } from '@/contexts/ThemeContext';

export default function HomeScreen() {
  const { colors } = useTheme();
  const [selectedCountry, setSelectedCountry] = useState<Country>(defaultCountry);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [validationResult, setValidationResult] = useState<ValidationResult>({ isValid: false });

  // Détection automatique du pays au démarrage
  useEffect(() => {
    const initializeCountry = async () => {
      const detectedCountry = await detectUserCountry();
      setSelectedCountry(detectedCountry);
    };
    initializeCountry();
  }, []);

  const handleCountrySelect = useCallback((country: Country) => {
    setSelectedCountry(country);
    // Optionnel: sauvegarder le choix
    // saveSelectedCountry(country);
  }, []);

  const handleValidationChange = useCallback((result: ValidationResult) => {
    setValidationResult(result);
  }, []);

  const handleSelectFromHistory = useCallback((phoneNumber: string, country: Country) => {
    setSelectedCountry(country);
    setPhoneNumber(phoneNumber);
  }, []);

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.background }}>
      <StatusBar style="auto" />
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView 
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View className="flex-1 px-6 pt-12">
            {/* Header avec bouton thème */}
            <Animated.View 
              entering={FadeInUp.delay(200).springify()}
              className="mb-12"
            >
              <View className="flex-row justify-between items-start mb-6">
                <View className="flex-1" />
                <ThemeToggle />
              </View>
              
              <View className="items-center">
                <Text 
                  className="text-4xl font-bold text-center"
                  style={{ color: colors.text }}
                >
                  WhatsApp Direct
                </Text>
                <Text 
                  className="text-lg text-center mt-2 leading-relaxed"
                  style={{ color: colors.textSecondary }}
                >
                  Démarrez une conversation WhatsApp{'\n'}sans enregistrer le contact
                </Text>
                <View 
                  className="w-16 h-1 rounded-full mt-6" 
                  style={{ backgroundColor: colors.primary }}
                />
              </View>
            </Animated.View>

            {/* Formulaire principal */}
            <View className="flex-1 justify-center space-y-6">
              {/* Sélection du pays */}
              <Animated.View entering={FadeInDown.delay(400).springify()}>
                <Text 
                  className="font-semibold text-lg mb-3"
                  style={{ color: colors.text }}
                >
                  🇨🇲 Pays / Indicatif
                </Text>
                <CountryPicker
                  selectedCountry={selectedCountry}
                  onCountrySelect={handleCountrySelect}
                />
              </Animated.View>

              {/* Saisie du numéro */}
              <Animated.View entering={FadeInDown.delay(600).springify()}>
                <Text 
                  className="font-semibold text-lg mb-3"
                  style={{ color: colors.text }}
                >
                  📱 Numéro de téléphone
                </Text>
                <PhoneInput
                  selectedCountry={selectedCountry}
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                  onValidationChange={handleValidationChange}
                />
              </Animated.View>

              {/* Bouton WhatsApp */}
              <Animated.View 
                entering={FadeInDown.delay(800).springify()}
                className="mt-8"
              >
                <WhatsAppButton
                  phoneNumber={phoneNumber}
                  selectedCountry={selectedCountry}
                  isValid={validationResult.isValid}
                />
              </Animated.View>

              {/* Historique des numéros */}
              <Animated.View 
                entering={FadeInDown.delay(1000).springify()}
                className="mt-8"
              >
                <HistoryList 
                  onSelectNumber={handleSelectFromHistory}
                  className="max-h-80"
                />
              </Animated.View>

              {/* Info supplémentaire */}
              <Animated.View 
                entering={FadeInDown.delay(1200).springify()}
                className="mt-8 rounded-2xl p-4"
                style={{ backgroundColor: colors.card }}
              >
                <Text 
                  className="text-center text-sm leading-relaxed"
                  style={{ color: colors.primary }}
                >
                  💡 <Text className="font-semibold">Astuce :</Text> Cette app vous permet de contacter 
                  des livreurs, services clients ou numéros temporaires sans encombrer votre répertoire.
                </Text>
              </Animated.View>
            </View>

            {/* Footer avec contexte camerounais */}
            <Animated.View 
              entering={FadeInDown.delay(1400).springify()}
              className="mt-12 mb-6"
            >
              <Text 
                className="text-center text-xs"
                style={{ color: colors.textMuted }}
              >
                🇨🇲 Fait pour le Cameroun • Version 1.0
              </Text>
            </Animated.View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
