import { parsePhoneNumber, isValidPhoneNumber, AsYouType } from 'libphonenumber-js';

export interface ValidationResult {
  isValid: boolean;
  formattedNumber?: string;
  errorMessage?: string;
}

/**
 * Nettoie le numéro en supprimant tous les caractères non-numériques
 */
export function cleanPhoneNumber(phoneNumber: string): string {
  return phoneNumber.replace(/[^\d]/g, '');
}

/**
 * Valide un numéro de téléphone selon le pays sélectionné
 */
export function validatePhoneNumber(phoneNumber: string, countryCode: string): ValidationResult {
  try {
    // Nettoyer le numéro
    const cleanNumber = cleanPhoneNumber(phoneNumber);
    
    if (cleanNumber.length === 0) {
      return {
        isValid: false,
        errorMessage: 'Veuillez saisir un numéro de téléphone'
      };
    }

    // Parser le numéro avec le code pays
    const parsedNumber = parsePhoneNumber(cleanNumber, countryCode as any);
    
    if (!parsedNumber) {
      return {
        isValid: false,
        errorMessage: 'Format de numéro invalide'
      };
    }

    // Vérifier la validité
    const isValid = parsedNumber.isValid();
    
    if (!isValid) {
      return {
        isValid: false,
        errorMessage: 'Numéro de téléphone invalide pour ce pays'
      };
    }

    return {
      isValid: true,
      formattedNumber: parsedNumber.formatInternational()
    };

  } catch (error) {
    return {
      isValid: false,
      errorMessage: 'Format de numéro invalide'
    };
  }
}

/**
 * Formate un numéro en temps réel pendant la saisie
 */
export function formatAsYouType(phoneNumber: string, countryCode: string): string {
  const formatter = new AsYouType(countryCode as any);
  return formatter.input(phoneNumber);
}

/**
 * Convertit un numéro validé au format WhatsApp (sans espaces ni tirets)
 */
export function formatForWhatsApp(phoneNumber: string, countryCode: string): string | null {
  try {
    const parsedNumber = parsePhoneNumber(phoneNumber, countryCode as any);
    if (parsedNumber && parsedNumber.isValid()) {
      return parsedNumber.format('E.164').replace('+', '');
    }
    return null;
  } catch {
    return null;
  }
}