import * as Linking from 'expo-linking';
import { formatForWhatsApp } from './phoneValidation';
import { type Country } from '@/constants/Countries';

export interface WhatsAppLinkResult {
  success: boolean;
  errorMessage?: string;
}

/**
 * Ouvre WhatsApp avec le numéro spécifié
 */
export async function openWhatsApp(
  phoneNumber: string, 
  selectedCountry: Country,
  message?: string
): Promise<WhatsAppLinkResult> {
  try {
    // Formater le numéro pour WhatsApp
    const whatsappNumber = formatForWhatsApp(phoneNumber, selectedCountry.code);
    
    if (!whatsappNumber) {
      return {
        success: false,
        errorMessage: 'Impossible de formater le numéro de téléphone'
      };
    }

    // Construire l'URL avec message optionnel
    const encodedMessage = message ? encodeURIComponent(message) : '';
    const whatsappUrl = `whatsapp://send?phone=${whatsappNumber}${encodedMessage ? `&text=${encodedMessage}` : ''}`;
    
    // Vérifier si WhatsApp est installé
    const canOpenWhatsApp = await Linking.canOpenURL(whatsappUrl);

    if (canOpenWhatsApp) {
      await Linking.openURL(whatsappUrl);
      return { success: true };
    } else {
      return {
        success: false,
        errorMessage: 'WhatsApp n\'est pas installé sur cet appareil'
      };
    }

  } catch (error) {
    console.error('Erreur lors de l\'ouverture de WhatsApp:', error);
    return {
      success: false,
      errorMessage: 'Erreur technique lors de l\'ouverture de WhatsApp'
    };
  }
}

/**
 * Ouvre WhatsApp Web en fallback
 */
export async function openWhatsAppWeb(
  phoneNumber: string, 
  selectedCountry: Country,
  message?: string
): Promise<WhatsAppLinkResult> {
  try {
    const whatsappNumber = formatForWhatsApp(phoneNumber, selectedCountry.code);
    
    if (!whatsappNumber) {
      return {
        success: false,
        errorMessage: 'Impossible de formater le numéro de téléphone'
      };
    }

    const encodedMessage = message ? encodeURIComponent(message) : '';
    const webUrl = `https://wa.me/${whatsappNumber}${encodedMessage ? `?text=${encodedMessage}` : ''}`;
    
    await Linking.openURL(webUrl);
    return { success: true };

  } catch (error) {
    console.error('Erreur lors de l\'ouverture de WhatsApp Web:', error);
    return {
      success: false,
      errorMessage: 'Impossible d\'ouvrir WhatsApp Web'
    };
  }
}

/**
 * Vérifie si WhatsApp est installé
 */
export async function isWhatsAppInstalled(): Promise<boolean> {
  try {
    return await Linking.canOpenURL('whatsapp://send');
  } catch {
    return false;
  }
}