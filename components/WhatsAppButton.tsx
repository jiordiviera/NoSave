import React from 'react';
import { Text, TouchableOpacity, Alert } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withSequence
} from 'react-native-reanimated';
import * as Linking from 'expo-linking';
import * as Haptics from 'expo-haptics';
import { formatForWhatsApp } from '@/utils/phoneValidation';
import { addToHistory } from '@/utils/historyManager';
import { type Country } from '@/constants/Countries';

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

interface WhatsAppButtonProps {
  phoneNumber: string;
  selectedCountry: Country;
  isValid: boolean;
  className?: string;
}

export default function WhatsAppButton({
  phoneNumber,
  selectedCountry,
  isValid,
  className = ''
}: WhatsAppButtonProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    'worklet';
    return {
      transform: [{ scale: scale.value }],
    };
  }, []);

  const handlePress = async () => {
    // Animation de press
    scale.value = withSequence(
      withSpring(0.95, { duration: 100 }),
      withSpring(1, { duration: 100 })
    );

    // Haptic feedback
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    if (!isValid || !phoneNumber.trim()) {
      Alert.alert(
        'Numéro invalide',
        'Veuillez saisir un numéro de téléphone valide avant de continuer.',
        [{ text: 'OK' }]
      );
      return;
    }

    try {
      // Formater le numéro pour WhatsApp
      const whatsappNumber = formatForWhatsApp(phoneNumber, selectedCountry.code);
      
      if (!whatsappNumber) {
        throw new Error('Impossible de formater le numéro');
      }

      // Construire l'URL WhatsApp
      const whatsappUrl = `whatsapp://send?phone=${whatsappNumber}`;
      const webUrl = `https://wa.me/${whatsappNumber}`;

      // Vérifier si WhatsApp est installé
      const canOpenWhatsApp = await Linking.canOpenURL(whatsappUrl);

      if (canOpenWhatsApp) {
        await Linking.openURL(whatsappUrl);
        // Ajouter à l'historique après succès
        await addToHistory(phoneNumber, `+${whatsappNumber}`, selectedCountry);
      } else {
        // Fallback vers la version web
        Alert.alert(
          'WhatsApp non trouvé',
          'WhatsApp n\'est pas installé. Voulez-vous ouvrir WhatsApp Web ?',
          [
            { text: 'Annuler', style: 'cancel' },
            { 
              text: 'Ouvrir Web', 
              onPress: async () => {
                await Linking.openURL(webUrl);
                // Ajouter à l'historique après succès
                await addToHistory(phoneNumber, `+${whatsappNumber}`, selectedCountry);
              }
            }
          ]
        );
      }
    } catch (error) {
      console.error('Erreur lors de l\'ouverture de WhatsApp:', error);
      Alert.alert(
        'Erreur',
        'Impossible d\'ouvrir WhatsApp. Veuillez réessayer.',
        [{ text: 'OK' }]
      );
    }
  };

  return (
    <AnimatedTouchableOpacity
      className={`bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl p-6 shadow-lg ${className} ${
        isValid ? 'opacity-100' : 'opacity-50'
      }`}
      style={animatedStyle}
      onPress={handlePress}
      disabled={!isValid}
      activeOpacity={0.8}
    >
      <Text className="text-white text-center text-xl font-bold">
        🚀 Ouvrir WhatsApp
      </Text>
      <Text className="text-white/90 text-center text-sm mt-1">
        Commencer la conversation
      </Text>
    </AnimatedTouchableOpacity>
  );
}