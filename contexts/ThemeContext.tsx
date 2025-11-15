import React, { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme as useSystemColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type ThemeMode = 'light' | 'dark' | 'system';
export type ActualTheme = 'light' | 'dark';

interface ThemeColors {
  // Arrière-plans
  background: string;
  surface: string;
  card: string;
  modal: string;
  
  // Textes
  text: string;
  textSecondary: string;
  textMuted: string;
  
  // Couleurs primaires
  primary: string;
  primaryHover: string;
  
  // Bordures
  border: string;
  borderFocus: string;
  
  // États
  success: string;
  error: string;
  warning: string;
  
  // Éléments spéciaux
  shadow: string;
  overlay: string;
}

const lightTheme: ThemeColors = {
  background: '#f9fafb',
  surface: '#ffffff',
  card: '#ffffff',
  modal: '#ffffff',
  
  text: '#111827',
  textSecondary: '#6b7280',
  textMuted: '#9ca3af',
  
  primary: '#22c55e',
  primaryHover: '#16a34a',
  
  border: '#e5e7eb',
  borderFocus: '#22c55e',
  
  success: '#059669',
  error: '#dc2626',
  warning: '#d97706',
  
  shadow: 'rgba(0, 0, 0, 0.1)',
  overlay: 'rgba(0, 0, 0, 0.5)',
};

const darkTheme: ThemeColors = {
  background: '#0f172a',
  surface: '#1e293b',
  card: '#334155',
  modal: '#1e293b',
  
  text: '#f8fafc',
  textSecondary: '#cbd5e1',
  textMuted: '#64748b',
  
  primary: '#22c55e',
  primaryHover: '#16a34a',
  
  border: '#475569',
  borderFocus: '#22c55e',
  
  success: '#10b981',
  error: '#ef4444',
  warning: '#f59e0b',
  
  shadow: 'rgba(0, 0, 0, 0.3)',
  overlay: 'rgba(0, 0, 0, 0.7)',
};

interface ThemeContextType {
  themeMode: ThemeMode;
  actualTheme: ActualTheme;
  colors: ThemeColors;
  setThemeMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = 'app_theme_preference';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemColorScheme = useSystemColorScheme();
  const [themeMode, setThemeModeState] = useState<ThemeMode>('system');

  // Déterminer le thème réel basé sur le mode et le système
  const actualTheme: ActualTheme = 
    themeMode === 'system' 
      ? (systemColorScheme === 'dark' ? 'dark' : 'light')
      : themeMode;

  const colors = actualTheme === 'dark' ? darkTheme : lightTheme;

  // Charger la préférence sauvegardée
  useEffect(() => {
    loadThemePreference();
  }, []);

  const loadThemePreference = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme && ['light', 'dark', 'system'].includes(savedTheme)) {
        setThemeModeState(savedTheme as ThemeMode);
      }
    } catch (error) {
      console.warn('Erreur lors du chargement de la préférence de thème:', error);
    }
  };

  const setThemeMode = async (mode: ThemeMode) => {
    setThemeModeState(mode);
    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch (error) {
      console.warn('Erreur lors de la sauvegarde de la préférence de thème:', error);
    }
  };

  const toggleTheme = () => {
    const newMode = actualTheme === 'light' ? 'dark' : 'light';
    setThemeMode(newMode);
  };

  return (
    <ThemeContext.Provider
      value={{
        themeMode,
        actualTheme,
        colors,
        setThemeMode,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}