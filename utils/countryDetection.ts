import * as Localization from 'expo-localization';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { countries, defaultCountry, type Country } from '@/constants/Countries';

const LAST_COUNTRY_KEY = 'lastSelectedCountry';

/**
 * Détecte automatiquement le pays de l'utilisateur
 */
export async function detectUserCountry(): Promise<Country> {
  try {
    // 1. Vérifier s'il y a un pays sauvegardé précédemment
    const savedCountry = await getSavedCountry();
    if (savedCountry) {
      return savedCountry;
    }

    // 2. Utiliser la localisation du device
    const deviceLocale = Localization.getLocales()[0];
    const deviceCountryCode = deviceLocale?.regionCode;

    if (deviceCountryCode) {
      const detectedCountry = countries.find(
        country => country.code === deviceCountryCode
      );
      
      if (detectedCountry) {
        return detectedCountry;
      }
    }

    // 3. Fallback vers le Cameroun par défaut
    return defaultCountry;

  } catch (error) {
    console.warn('Erreur lors de la détection du pays:', error);
    return defaultCountry;
  }
}

/**
 * Sauvegarde le pays sélectionné par l'utilisateur
 */
export async function saveSelectedCountry(country: Country): Promise<void> {
  try {
    await AsyncStorage.setItem(LAST_COUNTRY_KEY, JSON.stringify(country));
  } catch (error) {
    console.warn('Erreur lors de la sauvegarde du pays:', error);
  }
}

/**
 * Récupère le pays sauvegardé précédemment
 */
export async function getSavedCountry(): Promise<Country | null> {
  try {
    const savedData = await AsyncStorage.getItem(LAST_COUNTRY_KEY);
    if (savedData) {
      const parsedCountry = JSON.parse(savedData);
      // Vérifier que le pays existe toujours dans la liste
      const validCountry = countries.find(
        country => country.code === parsedCountry.code
      );
      return validCountry || null;
    }
    return null;
  } catch (error) {
    console.warn('Erreur lors de la récupération du pays sauvegardé:', error);
    return null;
  }
}