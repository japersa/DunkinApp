# DonkinApp 🍩

A modern **React Native** application built with TypeScript, Redux Toolkit, and multi-environment support.

## 📋 Table of Contents

- [Overview](#overview)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Configuration](#environment-configuration)
- [Available Scripts](#available-scripts)
- [Development](#development)
- [Testing](#testing)
- [Build](#build)
- [CI/CD](#cicd)
- [Contributing](#contributing)

## 🚀 Overview

DonkinApp is a React Native application featuring:

- ⚡ **React Native 0.80.2** with TypeScript
- 🏗️ **Redux Toolkit** for state management
- 🧭 **React Navigation** for routing
- 🎨 **Reanimated** for smooth animations
- 🔧 **Multi-environment** configuration support
- 🧪 **Jest** for testing
- 📱 **Cross-platform** iOS and Android support

## 📁 Project Structure

```
src/
├── app/                    # Main application logic
├── config/                 # Configuration files and scripts
├── features/               # Feature-specific containers and components
│   ├── components/         # Reusable components shared across features
│   ├── detail/            # Detail feature implementations
│   └── home/              # Home feature implementations
├── navigation/             # Navigation-related logic
├── shared/                 # Utilities and shared codebase
│   ├── components/         # Shared components
│   ├── hooks/             # Custom React hooks
│   ├── services/          # Services such as API clients
│   └── types/             # TypeScript types
├── theme/                  # Application theming and styling
└── types/                  # Application-wide type declarations
```

## 🔧 Prerequisites

Before you begin, ensure you have met the following requirements:

- **Node.js** >= 18.0.0
- **npm** or **yarn**
- **React Native CLI**
- **iOS**: Xcode 14+ and CocoaPods
- **Android**: Android Studio with SDK

> **Note**: Make sure you have completed the [React Native Environment Setup](https://reactnative.dev/docs/set-up-your-environment) guide.

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd DonkinApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **iOS Setup** (macOS only)
   ```bash
   cd ios && pod install && cd ..
   ```

## 🔐 Environment Configuration

The application uses environment-specific configurations managed with `react-native-dotenv`.

### Environment Files

Create the following `.env` files in the project root:

- `.env.dev` - Development environment
- `.env.qa` - QA/Staging environment  
- `.env.prod` - Production environment

### Required Variables

```env
# Environment identifier
ENV=development

# API Configuration
API_BASE_URL=https://api.example.com
API_TIMEOUT=15000

# Logging
ENABLE_LOGGING=true
LOG_LEVEL=debug

# App Metadata
APP_NAME=DonkinApp
APP_VERSION=1.0.0
BUNDLE_ID=com.donkinapp
```

## 🛠️ Available Scripts

### Development
```bash
# Start Metro bundler
npm start

# Run on Android (default env)
npm run android

# Run on iOS (default env)
npm run ios
```

### Environment-Specific
```bash
# Development
npm run android:dev
npm run ios:dev
npm start:dev

# QA/Staging
npm run android:qa
npm run ios:qa
npm start:qa

# Production
npm run android:prod
npm run ios:prod
npm start:prod
```

### Code Quality
```bash
# Lint code
npm run lint

# Run tests
npm test

# Type checking
npx tsc --noEmit
```

## 💻 Development

1. **Start the Metro bundler**
   ```bash
   npm start
   ```

2. **Run the app** (in a new terminal)
   ```bash
   # For development environment
   npm run android:dev  # or ios:dev
   ```

3. **Hot Reload**
   - **Android**: Press `R` twice or `Ctrl/Cmd + M` → Reload
   - **iOS**: Press `R` in the simulator

## 🧪 Testing

Run the test suite:

```bash
# Run all tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run tests in watch mode
npm test -- --watch
```

## 🏗️ Build

### Android
```bash
# Debug build
cd android && ./gradlew assembleDebug

# Release build
cd android && ./gradlew assembleRelease
```

### iOS
```bash
# Build for simulator
xcodebuild -workspace ios/dunkin.xcworkspace -scheme dunkin -configuration Debug

# Build for device/release
xcodebuild -workspace ios/dunkin.xcworkspace -scheme dunkin -configuration Release
```

## 🚀 CI/CD

The project includes a comprehensive GitHub Actions pipeline that:

- ✅ Runs linting and code formatting checks
- ✅ Executes the test suite with coverage
- ✅ Performs TypeScript type checking
- ✅ Builds Android APK
- ✅ Builds iOS app for simulator
- ✅ Caches dependencies for faster builds

The pipeline runs on:
- Push to `main` or `develop` branches
- Pull requests to these branches

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📚 Learn More

- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [TypeScript React Native Guide](https://reactnative.dev/docs/typescript)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [React Navigation](https://reactnavigation.org/)

---

**Happy coding!** 🎉
