export interface Country {
  name: string;
  code: string; // ISO 2-letter country code
  callingCode: string;
  flag: string;
}

export const countries: Country[] = [
  // Cameroun en premier (priorité)
  { name: 'Cameroun', code: 'CM', callingCode: '+237', flag: '🇨🇲' },
  
  // Autres pays africains courants
  { name: 'France', code: 'FR', callingCode: '+33', flag: '🇫🇷' },
  { name: 'Côte d\'Ivoire', code: 'CI', callingCode: '+225', flag: '🇨🇮' },
  { name: 'Sénégal', code: 'SN', callingCode: '+221', flag: '🇸🇳' },
  { name: 'Mali', code: 'ML', callingCode: '+223', flag: '🇲🇱' },
  { name: 'Burkina Faso', code: 'BF', callingCode: '+226', flag: '🇧🇫' },
  { name: 'Niger', code: 'NE', callingCode: '+227', flag: '🇳🇪' },
  { name: 'Tchad', code: 'TD', callingCode: '+235', flag: '🇹🇩' },
  { name: 'République Centrafricaine', code: 'CF', callingCode: '+236', flag: '🇨🇫' },
  { name: 'Gabon', code: 'GA', callingCode: '+241', flag: '🇬🇦' },
  { name: 'République du Congo', code: 'CG', callingCode: '+242', flag: '🇨🇬' },
  { name: 'République Démocratique du Congo', code: 'CD', callingCode: '+243', flag: '🇨🇩' },
  { name: 'Guinée Équatoriale', code: 'GQ', callingCode: '+240', flag: '🇬🇶' },
];

export const defaultCountry: Country = countries[0]; // Cameroun