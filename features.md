# Cahier des charges - WhatsApp Direct

## 📋 Vue d'ensemble

**Application mobile** permettant d'ouvrir une conversation WhatsApp avec un numéro de téléphone **sans l'enregistrer dans les contacts**.

### 🎯 Objectif principal
Simplifier l'envoi de messages WhatsApp à des contacts temporaires (livreurs, services clients, numéros ponctuels) sans polluer le répertoire.

---

## 🛠️ Stack technique

### Framework et outils

- **Expo** avec Expo Router (Page Router)
- **NativeWind** pour le styling Tailwind
- **React Native Reanimated** pour les animations
- **TypeScript** pour le typage

### Dépendances principales
```json
{
  "expo"
  "expo-router"
  "nativewind"
  "react-native-reanimated"
  "expo-linking"
  "expo-localization"
  "expo-device"
  "@expo/vector-icons"
  "react-native-country-picker-modal"
  "libphonenumber-js"
  "@react-native-async-storage/async-storage"
}
```

---

## ⚡ Fonctionnalités MVP

### 🎯 Fonctionnalité principale

1. **Saisie numéro** avec sélecteur d'indicatif pays
2. **Validation** du format du numéro en temps réel
3. **Redirection** vers WhatsApp avec le numéro pré-rempli

### 🌍 Gestion indicatifs pays

- **Détection automatique** du pays utilisateur via `expo-localization`
- **Sélecteur pays** avec liste déroulante/modale
- **Mémorisation** du dernier indicatif choisi
- **Format d'affichage** : "🇫🇷 Cameroun (+237)"

### ✅ Validation numéros

- **Nettoyage automatique** des caractères non-numériques
- **Validation** selon les règles du pays sélectionné
- **Format final** : `+indicatif + numéro saisi`
- **Feedback visuel** en temps réel (erreur/succès)

### 🔗 Redirection WhatsApp

- **Vérification** si WhatsApp est installé (`expo-linking`)
- **URL scheme** : `whatsapp://send?phone=NUMERO`
- **Fallback web** : `https://wa.me/NUMERO`
- **Gestion erreurs** si redirection échoue

---

## 🎨 Design moderne

### Style général

- **Minimaliste épuré** avec espaces généreux
- **Coins arrondis** (rounded-2xl, rounded-3xl)
- **Ombres douces** pour la profondeur
- **Gradients subtils** pour les boutons

### Palette couleurs

- **Fond** : `bg-gray-50` (clair) / `bg-gray-900` (sombre)
- **Bouton principal** : `bg-gradient-to-r from-green-500 to-emerald-600`
- **Input** : `bg-white` avec `border-gray-200`
- **Texte** : `text-gray-900` / `text-white`

### Animations (React Native Reanimated)

- **Entrée de page** : FadeIn
- **Bouton WhatsApp** : Scale animation au press
- **Input focus** : Border color transition
- **Feedback** : Success/error micro-animations

---

## 🏗️ Structure projet

```
app/
├── _layout.tsx          // Root layout avec NativeWind
├── index.tsx           // Page principale
└── +not-found.tsx     // 404 page

components/
├── CountryPicker.tsx   // Sélecteur pays avec modale
├── PhoneInput.tsx     // Input numéro avec validation
├── WhatsAppButton.tsx // Bouton avec animation
└── Animated/
    ├── FadeIn.tsx     // Animation entrée
    └── ScaleButton.tsx // Animation bouton

utils/
├── phoneValidation.ts  // Validation avec libphonenumber-js
├── whatsappLinking.ts // Gestion redirection WhatsApp
└── countryDetection.ts // Détection pays automatique

constants/
├── Countries.ts       // Liste pays/indicatifs
└── Colors.ts         // Palette couleurs
```

---

## 🔄 Flux utilisateur

1. **Ouverture app** → Détection pays automatique → Affichage indicatif par défaut
2. **Sélection indicatif** (optionnel) → Sélecteur pays avec recherche
3. **Saisie numéro** → Validation temps réel → Nettoyage automatique
4. **Clic "Ouvrir WhatsApp"** → Vérification installation → Redirection
5. **Succès** → WhatsApp s'ouvre avec numéro pré-rempli

---

## ⚙️ Configuration

### app.config.js
```javascript
export default {
  expo: {
    name: "WhatsApp Direct",
    slug: "whatsapp-direct",
    scheme: "whatsapp-direct",
    platforms: ["ios", "android"],
    plugins: [
      "expo-router",
      "react-native-reanimated/plugin"
    ],
    ios: {
      infoPlist: {
        LSApplicationQueriesSchemes: ["whatsapp"]
      }
    }
  }
}
```

### NativeWind (tailwind.config.js)
```javascript
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}", 
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {}
  },
  plugins: []
}
```

---

## 🚫 Gestion d'erreurs

### Cas d'erreur à gérer

- **Numéro invalide** → Message d'erreur sous l'input
- **WhatsApp non installé** → Proposition d'installation ou ouverture web
- **Échec redirection** → Message d'erreur générique
- **Absence connexion** → Message informatif

### Messages utilisateur

- **Succès** : Animation de confirmation
- **Erreur format** : "Format de numéro invalide"
- **WhatsApp manquant** : "WhatsApp n'est pas installé"

---

## 📱 Compatibilité

- **iOS** : 13.0+
- **Android** : API 21+ (Android 5.0)
- **Orientation** : Portrait uniquement
- **Langues** : Français (extensible)

---

## 🎯 Objectifs techniques

### Performance

- **Temps de lancement** < 2 secondes
- **Animations fluides** 60fps
- **Taille app** < 50MB

### Qualité

- **TypeScript** strict
- **ESLint + Prettier** configurés
- **Tests unitaires** pour utils/
- **Pas de crash** sur les cas d'usage principaux

---

## 🚀 Déploiement

### Build
```bash
eas build --platform all
```

### Stores

- **Google Play Store** (Android)
- **Apple App Store** (iOS)

### Assets requis

- Icônes app (toutes tailles)
- Screenshots stores
- Description app
- Politique confidentialité