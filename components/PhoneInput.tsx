import React, { useState, useEffect } from 'react';
import { View, Text, TextInput } from 'react-native';
import { validatePhoneNumber, formatAsYouType, type ValidationResult } from '@/utils/phoneValidation';
import { type Country } from '@/constants/Countries';

interface PhoneInputProps {
  selectedCountry: Country;
  value: string;
  onChangeText: (text: string) => void;
  onValidationChange: (result: ValidationResult) => void;
  className?: string;
}

export default function PhoneInput({
  selectedCountry,
  value,
  onChangeText,
  onValidationChange,
  className = ''
}: PhoneInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [validationResult, setValidationResult] = useState<ValidationResult>({ isValid: false });

  // Valider le numéro à chaque changement
  useEffect(() => {
    const result = validatePhoneNumber(value, selectedCountry.code);
    setValidationResult(result);
    onValidationChange(result);
  }, [value, selectedCountry.code, onValidationChange]);

  const handleTextChange = (text: string) => {
    // Formater le texte en temps réel
    const formattedText = formatAsYouType(text, selectedCountry.code);
    onChangeText(formattedText);
  };

  const getBorderColor = () => {
    if (!isFocused && value.length === 0) {
      return 'border-gray-200';
    }
    if (isFocused) {
      return 'border-primary-500';
    }
    if (value.length > 0) {
      return validationResult.isValid ? 'border-green-500' : 'border-red-500';
    }
    return 'border-gray-200';
  };

  const getTextColor = () => {
    if (value.length > 0) {
      return validationResult.isValid ? 'text-green-600' : 'text-red-600';
    }
    return 'text-gray-900';
  };

  return (
    <View className={className}>
      {/* Input principal */}
      <View className={`bg-white rounded-2xl border-2 ${getBorderColor()} transition-colors duration-200`}>
        <TextInput
          className={`p-4 text-lg font-medium ${getTextColor()}`}
          placeholder="Numéro de téléphone"
          placeholderTextColor="#9CA3AF"
          value={value}
          onChangeText={handleTextChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          keyboardType="phone-pad"
          autoCorrect={false}
          textContentType="telephoneNumber"
          dataDetectorTypes="phoneNumber"
        />
      </View>

      {/* Message de validation */}
      {value.length > 0 && (
        <View className="mt-2 px-2">
          {validationResult.isValid ? (
            <View className="flex-row items-center">
              <Text className="text-green-600 text-sm">✓</Text>
              <Text className="text-green-600 text-sm ml-1">
                Numéro valide
              </Text>
            </View>
          ) : (
            validationResult.errorMessage && (
              <View className="flex-row items-center">
                <Text className="text-red-600 text-sm">⚠</Text>
                <Text className="text-red-600 text-sm ml-1">
                  {validationResult.errorMessage}
                </Text>
              </View>
            )
          )}
        </View>
      )}

      {/* Numéro formaté (pour debug/info) */}
      {validationResult.isValid && validationResult.formattedNumber && (
        <View className="mt-1 px-2">
          <Text className="text-gray-500 text-xs">
            Format international: {validationResult.formattedNumber}
          </Text>
        </View>
      )}
    </View>
  );
}