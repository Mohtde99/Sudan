# Sadaka Jaria (صدقة جارية) - Islamic Companion App

## Overview
An Islamic mobile app dedicated as continuous charity (Sadaka Jaria) for the souls of **مصطفى المهدي وفتح الرحمن مصطفى المهدي**. Built with Expo (React Native) and FastAPI backend.

## Core Features Implemented

### 1. Splash Screen (✅ Complete)
- Beautiful gradient splash with Arabic dedication text
- Exactly 5-second display before auto-navigation
- Located: `/app/frontend/app/index.tsx`

### 2. Home Dashboard (✅ Complete)
- Grid-based card layout with 6 main feature cards
- Daily Hadith card with live API integration
- Dedication footer on every screen
- Arabic RTL support throughout

### 3. Prayer Times (✅ Complete)
- GPS-based location detection (with Mecca fallback)
- Real-time prayer times calculation (Muslim World League method)
- Live countdown to next prayer
- Beautiful gradient cards with active prayer highlighting
- Backend: `/api/prayer-times` (POST)

### 4. The Holy Quran (✅ Complete)
- Full surah listing (114 surahs) via Al-Quran Cloud API
- Live search with Arabic/English support
- Surah reader with:
  - Uthmanic script
  - Adjustable font size (18-40px)
  - Audio playback per ayah (Mishary Al-Afasy recitation)
  - Pause/play controls
- Bismillah display for non-Tawbah surahs

### 5. Athkar & Tasbih (✅ Complete)
- Three tabs: Morning Athkar, Evening Athkar, Tasbih Counter
- Digital Tasbih with haptic feedback (vibration on each count)
- Individual dhikr cards with progress tracking
- Completion celebration with success haptic
- Quick reference for Subhan Allah/Alhamdulillah/Allahu Akbar (33/33/34)

### 6. Qibla Finder (✅ Complete)
- Real-time compass using magnetometer
- Accurate Kaaba direction calculation
- Animated needle rotation
- Located in "More" tab

### 7. Backend APIs (✅ Complete)
- `/api/prayer-times` - Calculate prayer times for any location
- `/api/quran/surahs` - Get all surahs
- `/api/quran/surah/{id}` - Get surah with audio
- `/api/hadith/daily` - Get daily rotating hadith
- `/api/tasbih/save` & `/api/tasbih/stats/{user_id}` - Track tasbih counts
- `/api/progress/save` & `/api/progress/{user_id}` - Track reading progress

## Tech Stack
- **Frontend**: Expo 54, React Native, expo-router, TypeScript
- **Backend**: FastAPI, MongoDB, aiohttp
- **APIs**: Al-Quran Cloud, Hadith Gading
- **Sensors**: expo-location, expo-sensors (magnetometer), expo-haptics
- **Audio**: expo-av for Quran playback

## Android Permissions Configured
- `ACCESS_FINE_LOCATION` & `ACCESS_COARSE_LOCATION`
- `POST_NOTIFICATIONS`
- `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS`
- `VIBRATE`, `WAKE_LOCK`

## Features Pending (Roadmap)
- 🔔 30-minute background voice reminders (requires native build with WorkManager + Foreground Service)
- 📤 "Share the Reward" - Export Hadith as shareable images
- 📊 Statistics dashboard with charts
- 🎧 Islamic lectures streaming section
- 📅 Smart notifications (Friday Surah Al-Kahf, White Days fasting)

## Design Highlights
- Dark theme with Islamic green accent (#2ECC71)
- Beautiful linear gradients throughout
- Card-based layout suitable for all age groups
- RTL Arabic text support
- Haptic feedback for tactile interactions

## Note on Background Reminders
The "30-minute voice reminder" feature with bypass of battery optimization requires a native Android build with WorkManager + Foreground Service. This functionality CANNOT be tested in Expo Go and requires building an APK using EAS Build.
