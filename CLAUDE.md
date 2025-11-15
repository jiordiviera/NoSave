# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React Native mobile application built with Expo called "NoSave" (or "WhatsApp Direct"). The app allows users to open WhatsApp conversations with phone numbers without saving them to contacts first. It's designed for the Cameroon context and follows Cameroon lifestyle patterns.

## Build System and Commands

This project uses **bun** as the package manager (bun.lock file is present). Always use bun commands when available.

### Development Commands
- `bun start` - Start Expo development server
- `bun run android` - Start development server for Android
- `bun run ios` - Start development server for iOS  
- `bun run web` - Start development server for web
- `bun run lint` - Run ESLint linting
- `bun run reset-project` - Reset starter project (moves current to app-example, creates blank app/)

### Testing
No test setup is currently configured. If adding tests, consider using Jest with React Native Testing Library.

## Architecture

### Framework Stack
- **React Native 0.79.5** with **React 19.0.0**
- **Expo SDK ~53.0.20** with file-based routing via **expo-router**
- **TypeScript ~5.8.3** with strict mode enabled
- **ESLint** with expo configuration for code quality

### Project Structure
```
app/                    # File-based routing (expo-router)
├── _layout.tsx        # Root layout with theme provider
├── (tabs)/            # Tab navigation group
│   ├── _layout.tsx    # Tab layout configuration
│   ├── index.tsx      # Home tab
│   └── explore.tsx    # Explore tab
└── +not-found.tsx     # 404 page

components/            # Reusable UI components
├── ui/               # Platform-specific UI components
└── themed components # Theme-aware components

hooks/                # Custom React hooks
constants/            # App constants and configuration
assets/               # Static assets (images, fonts)
```

### Key Features (from features.md)
- Phone number input with country code picker
- Real-time phone number validation
- WhatsApp deep linking without saving contacts
- Modern design with animations using react-native-reanimated
- Cameroon locale support

### Navigation
Uses Expo Router with file-based routing. The app has:
- Stack navigation at root level
- Tab navigation for main screens (Home, Explore)
- Platform-specific tab bar styling (iOS blur effects)

### Styling and Theming
- **React Navigation** theme provider with dark/light mode support
- Custom color scheme hook: `@/hooks/useColorScheme`
- Platform-specific styling patterns
- SF Symbols integration via `expo-symbols`

### TypeScript Configuration
- Extends `expo/tsconfig.base`
- Strict mode enabled
- Path mapping configured (`@/*` maps to project root)
- Includes all TypeScript files and Expo type definitions

## Development Guidelines

### Component Development
- Follow existing component patterns in `components/` directory
- Use theme-aware components (`ThemedText`, `ThemedView`)
- Implement platform-specific variants when needed (see `IconSymbol` component)
- Use haptic feedback for interactive elements (`expo-haptics`)

### Routing
- Use Expo Router file-based routing
- Group related routes using parentheses: `(tabs)/`
- Configure navigation options in layout files
- Use typed routes (enabled in app.json experiments)

### State Management
- No global state management setup currently
- Use React hooks for local state
- Consider adding Zustand or Redux Toolkit if complex state needed

### Animations
- Use `react-native-reanimated` for performant animations
- Follow existing animation patterns in the codebase

### Icons and Assets
- Use `@expo/vector-icons` and `expo-symbols` for icons
- Store static assets in `assets/` directory
- Configure adaptive icons for Android in app.json

## Cameroon Context Considerations

When developing features:
- Default to Cameroon country code (+237) for phone inputs
- Consider local mobile network patterns and behaviors
- Use French language strings where appropriate
- Account for local WhatsApp usage patterns