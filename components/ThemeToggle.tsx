import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/contexts/ThemeContext';

interface ThemeToggleProps {
  className?: string;
}

export default function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const { actualTheme, toggleTheme } = useTheme();

  const handleToggle = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleTheme();
  };

  return (
    <TouchableOpacity
      onPress={handleToggle}
      className={`bg-gray-200 dark:bg-gray-700 rounded-full p-3 ${className}`}
      style={{
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      }}
    >
      <Text className="text-2xl">
        {actualTheme === 'dark' ? '☀️' : '🌙'}
      </Text>
    </TouchableOpacity>
  );
}