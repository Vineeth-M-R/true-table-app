# The True Table - Mobile App

A React Native mobile application for The True Table quick commerce platform, built with Expo.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Expo Go app on your phone (for testing)
- Xcode (for iOS development on Mac)
- Android Studio (for Android development)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   - Copy `.env.example` to `.env`
   - Fill in your Supabase credentials from your Supabase project dashboard

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Run on device/simulator:**
   - **iOS:** Press `i` or run `npm run ios`
   - **Android:** Press `a` or run `npm run android`
   - **Web:** Press `w` or run `npm run web`
   - **Expo Go:** Scan the QR code with your phone

## 📁 Project Structure

```
true-table-app/
├── src/
│   ├── screens/          # Screen components
│   ├── components/       # Reusable UI components
│   ├── navigation/       # Navigation configuration
│   ├── services/         # API services (Supabase, etc.)
│   ├── store/            # State management (Zustand)
│   ├── utils/            # Utility functions
│   ├── constants/        # Constants (theme, config)
│   └── types/            # TypeScript types (if using TS)
├── assets/               # Images, fonts, etc.
├── App.js                # Root component
└── package.json
```

## 🛠️ Tech Stack

- **Framework:** React Native (Expo)
- **Navigation:** React Navigation
- **State Management:** Zustand
- **UI Library:** React Native Paper
- **Backend:** Supabase
- **Payments:** Razorpay (to be integrated)

## 📱 Features (Planned)

### Phase 1 - Foundation ✅
- [x] Project setup
- [x] Navigation structure
- [x] Design system (colors, spacing, typography)
- [x] Supabase integration
- [x] Basic screens (Home, Products, Profile)

### Phase 2 - Core Features (In Progress)
- [ ] User authentication (Phone OTP)
- [ ] Product catalog with categories
- [ ] Shopping cart
- [ ] Checkout flow
- [ ] Payment integration (Razorpay)
- [ ] Order management

### Phase 3 - Advanced Features
- [ ] Real-time order tracking
- [ ] Push notifications
- [ ] Location services
- [ ] Address management
- [ ] Order history
- [ ] Ratings & reviews

## 🎨 Design System

The app uses the same design system as the website:
- **Primary Color:** #c28305 (Orange/Gold)
- **Background:** #FAFAF8 (Off-white)
- **Typography:** System fonts
- **Spacing:** 8px base unit

## 🔧 Development

### Adding a new screen:
1. Create screen file in `src/screens/`
2. Add route in `src/navigation/AppNavigator.js`
3. Use the design system constants from `src/constants/theme.js`

### Adding a new component:
1. Create component file in `src/components/`
2. Import and use in screens
3. Follow the existing styling patterns

## 📝 Environment Variables

Required environment variables (in `.env`):
- `EXPO_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `EXPO_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anonymous key

## 🚢 Deployment

### Building for Production

**iOS:**
```bash
eas build --platform ios
```

**Android:**
```bash
eas build --platform android
```

### App Store Submission
- Follow Expo's EAS Submit documentation
- Ensure all app store assets are ready (icons, screenshots, descriptions)

## 📚 Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Supabase Docs](https://supabase.com/docs)
- [React Native Paper](https://callstack.github.io/react-native-paper/)

## 🤝 Contributing

This is a private project for The True Table.

## 📄 License

Proprietary - All rights reserved.
