# RemindRx 💊

A modern, cross-platform medicine reminder application built with React Native and Expo. RemindRx helps users keep track of their medications and sends timely notifications so they never miss a dose.

## 🚀 Features

- **Cross-Platform:** Works seamlessly on both iOS and Android.
- **Reliable Notifications:** Uses local push notifications to alert you when it's time to take your medication.
- **Secure Storage:** Safely stores your medication schedule and data on your device.
- **Beautiful & Intuitive UI:** Designed with a clean, modern interface using NativeWind (Tailwind CSS) and React Native Paper.
- **Type-Safe:** Built entirely with TypeScript for robust and maintainable code.

## 🛠️ Tech Stack

- **Framework:** [React Native](https://reactnative.dev/) & [Expo](https://expo.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Navigation:** [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
- **Styling:** [NativeWind](https://www.nativewind.dev/) (Tailwind CSS for React Native) & [React Native Paper](https://callstack.github.io/react-native-paper/)
- **State Management:** [Zustand](https://zustand-demo.pmnd.rs/)
- **Storage:** Expo Secure Store & Async Storage
- **Notifications:** Expo Notifications

## 📦 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- [npm](https://www.npmjs.com/) or [Yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/more/expo-cli/) (`npm install -g expo-cli`)
- Expo Go app installed on your physical device, or an iOS Simulator / Android Emulator setup.

## 🏃‍♂️ Getting Started

1. **Clone the repository** (if applicable):
   ```bash
   git clone <repository-url>
   cd Medicine_reminder_Application
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```
   *Alternatively, you can run:*
   - `npm run android` (to open directly in Android emulator)
   - `npm run ios` (to open directly in iOS simulator)
   - `npm run web` (to run in a web browser)

4. **Run on your device:**
   Scan the QR code displayed in your terminal using the **Expo Go** app on your phone (Android) or the default Camera app (iOS).

## 📱 Permissions Required

The app requests the following permissions to function correctly:
- `POST_NOTIFICATIONS`: To send alerts when it's time to take your medicine.
- `SCHEDULE_EXACT_ALARM`: To ensure notifications are delivered at the precise time scheduled.

## 📜 License

This project is licensed under the MIT License.
