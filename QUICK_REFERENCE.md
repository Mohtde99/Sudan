# QUICK REFERENCE - SADAKA JARIA CODEBASE

## 🎯 CRITICAL ISSUES

### 🔴 BUG #1: Surah Reader Crash
```
File: frontend/app/surah/[id].tsx (Line 80)
Issue: playerRef is undefined (should be soundRef)
Impact: Crashes when leaving surah screen
Fix: 1 line change
```

### 🟠 BUG #2: Outdated Dependencies  
```
File: backend/requirements.txt
Issue: 58 packages 6+ months old
Impact: Security vulnerabilities
Fix: pip install --upgrade all
```

### 🟡 ISSUE #3: Unused Backend API
```
File: frontend/app/(tabs)/prayer.tsx (Line 62)
Issue: Uses external api.aladhan.com instead of /api/prayer-times
Impact: Dependent on 3rd party, no caching
Fix: Switch to backend endpoint (1 screen)
```

---

## 📊 FEATURES MATRIX

| Feature | Frontend | Backend | Working |
|---------|----------|---------|---------|
| Quran (114 surahs) | ✅ | ✅ | ✅ |
| Quran Search | ✅ | ✅ | ✅ |
| Surah Reader | ✅ | ✅ | ❌ BUG |
| Prayer Times | ✅ | ✅ | ✅ (wrong API) |
| Daily Questions | ✅ | ✅ | ✅ |
| Daily Hadith | ✅ | ✅ | ✅ |
| Lectures | ✅ | ✅ | ✅ |
| Athkar/Tasbih | ✅ | ✅ | ✅ |
| Qibla Compass | ✅ | ✅ | ✅ |
| Asma Allah (99 Names) | ❌ | ✅ | ❌ |
| Statistics | ❌ | ✅ | ❌ |
| User Profiles | ❌ | ❌ | ❌ |

---

## 🔌 API ENDPOINTS (13 Total)

### Core Features
```
GET    /api/                         ← Health check
POST   /api/prayer-times             ← Prayer calculation (UNUSED)
GET    /api/quran/surahs             ← All 114 surahs
GET    /api/quran/surah/{id}         ← Specific surah + audio
```

### Content
```
GET    /api/daily-question           ← Rotates 30 questions
GET    /api/hadith/daily             ← Daily hadith
GET    /api/asma-allah               ← 99 Names (not in UI)
GET    /api/lectures                 ← 10 lectures + filter
GET    /api/lectures/{id}            ← Single lecture
```

### User Data
```
POST   /api/tasbih/save              ← Store counter
GET    /api/tasbih/stats/{user_id}   ← Counter stats
POST   /api/progress/save            ← Store reading progress
GET    /api/progress/{user_id}       ← Reading history
```

---

## 📦 CORE SCREENS (8 screens + routes)

### Tab Navigation (Bottom Tabs)
```
🏠 Home          → Featured + Daily Hadith
📖 Quran         → Search + 114 Surahs
🕌 Prayer        → Prayer Times + Location
📿 Athkar        → Tasbih + Morning/Evening
⋯ More           → Compass + Menu
```

### Standalone Routes
```
/daily-question  → Question with reveal answer
/lectures        → Audio playback + categories
/surah/[id]      → Quran reader with pages
```

### Root
```
/ (index.tsx)    → Splash screen (5 seconds)
```

---

## 💾 DATABASE (MongoDB)

Only 2 collections used:
```
tasbih_counts
├── user_id: string
├── count: number
├── dhikr_type: string
└── date: YYYY-MM-DD

reading_progress
├── user_id: string
├── surah: number
├── ayah: number
├── pages_read: number
└── date: YYYY-MM-DD
```

---

## 🔑 EXTERNAL DEPENDENCIES

| Service | Purpose | Risk | Fallback |
|---------|---------|------|----------|
| alquran.cloud | Quran text + surahs | HIGH | None |
| api.aladhan.com | Prayer times | MEDIUM | None (backend calc exists) |
| hadith.sutanlab.id | Hadith API | LOW | Local static hadith |
| hadith.gading.dev | Hadith fallback | LOW | Local static hadith |
| cdn.islamic.network | Quran page images | LOW | Text fallback |

---

## 📈 CODE STATISTICS

**Backend**:
- Python: ~1000 lines (server + utils)
- 13 API endpoints
- MongoDB integration
- Async/await throughout
- 8 test cases

**Frontend**:
- TypeScript: ~2000 lines
- React Native + Expo
- 8 tab/main screens
- 1 dynamic route (/surah/[id])
- Strict TypeScript (no 'any')
- Dark theme + RTL support

**Data**:
- 30 daily questions
- 99 names of Allah
- 10 featured lectures
- 114 Quran surahs (from API)

**Config**:
- 1 backend (.env)
- 2 frontend (tsconfig, .env)
- 3 build configs (metro, eslint, app.json)

---

## 🚀 DEPENDENCIES STATUS

### Frontend (JavaScript) - ✅ UP TO DATE
- React 19.1.0 ← Latest
- React Native 0.81.5 ← Current
- Expo 54.0.34 ← Current
- TypeScript 5.9.3 ← Latest
- Zustand 5.0.13 ← Latest
- All other deps recent

### Backend (Python) - ❌ OUTDATED
- fastapi 0.110.1 ← 5mo old (latest 0.115)
- aiohttp 3.13.5 ← 6mo old (latest 3.14)
- pydantic, motor, google-genai ← All dated
- **58 packages total**
- Need: `pip install --upgrade -r requirements.txt`

---

## 🎨 DESIGN SYSTEM

**Color Scheme**:
```
Dark backgrounds:  #000000, #1C1C1E, #1a1410
Accent colors:     #2ECC71 (green), #3498DB (blue)
Warning:          #E74C3C (red), #F39C12 (orange)
Headers:          Linear gradients
```

**Typography**:
- Arabic-first (RTL support)
- Font sizes: 11px (labels) → 42px (splash)
- Weights: 600 (nav), 700 (headers), 400 (body)

**Components**:
- Linear gradients for buttons/headers
- TouchableOpacity for interactions
- FlatList for lists (performance)
- SafeAreaView for notch handling

---

## 🔐 SECURITY NOTES

**Good**:
✅ No sensitive data hardcoded
✅ Environment variables for secrets
✅ No API keys in frontend
✅ Async password handling in backend

**Needs Work**:
⚠️ CORS allows all origins
⚠️ No user authentication
⚠️ No input validation on user_id
⚠️ No rate limiting

---

## 📋 STATIC CONTENT

### 30 Daily Questions
Topics: Fiqh, Aqeedah, Salah, Zakat, Fasting, Hadith, Arabic, more...
Rotates: `(day_of_year - 1) % 30`

### 99 Names of Allah
- Arabic name + transliteration + meaning
- Complete Islamic list
- **NOT USED in UI** (missing screen)

### 10 Featured Lectures
- Scholars: Shaarawy, Al-Uthaymeen, Ibn Baz, more...
- Categories: Tafseer, Fiqh, Aqeedah, Sira, etc.
- Audio URLs from archive.org + mp3quran.net

---

## 🔄 USER FLOWS

### Quran Reading
1. User taps Quran tab
2. Frontend fetches 114 surahs from `/api/quran/surahs`
3. User searches or scrolls
4. User taps surah → navigates to `/surah/[id]`
5. Frontend fetches surah data from `/api/quran/surah/{id}`
6. Shows pages with images (fallback to text)
7. User can play full audio or individual ayahs
8. **❌ BUG**: Unmounting crashes app

### Prayer Times
1. User taps Prayer tab
2. Requests location permission
3. Fetches from `api.aladhan.com` (external)
4. Shows 6 prayer times + countdown
5. Real-time clock updates every 1 second
6. **Issue**: Should use `/api/prayer-times` (backend)

### Daily Content
1. Home screen loads
2. Fetches `/api/hadith/daily`
3. Shows random hadith from rotation
4. Tap Daily Question → `/daily-question` route
5. Fetches `/api/daily-question`
6. Show question, reveal answer button

---

## 🛠️ FIXES IN PRIORITY ORDER

### Priority 1 - CRITICAL (1-2 hours)
```
[ ] Fix playerRef bug in surah/[id].tsx:80
    Change: playerRef.current → soundRef.current
    Impact: Prevents app crashes
    
[ ] Update Python dependencies
    Run: pip list --outdated | pip install --upgrade
    Impact: Security + performance
```

### Priority 2 - HIGH (2-3 hours)
```
[ ] Switch prayer.tsx to use /api/prayer-times
    Location: prayer.tsx line 62
    Impact: Remove external dependency
    
[ ] Create Asma Allah screen
    Location: Add to (tabs)/asma.tsx
    Impact: Show 99 Names feature
    
[ ] Complete More screen menu
    Location: more.tsx
    Impact: Enable disabled menu items
```

### Priority 3 - MEDIUM (3-4 hours)
```
[ ] Add data caching with Zustand
    Location: Create store/api.ts
    Impact: Reduce API calls
    
[ ] Write frontend tests
    Location: Create __tests__ directory
    Impact: Prevent regression
    
[ ] Add error boundaries
    Location: Create ErrorBoundary.tsx
    Impact: Better error handling
```

---

## ✅ READY FOR PRODUCTION?

**Current Status**: 75% - MVP Feature Complete

**Blockers**:
- [ ] Fix playerRef crash bug
- [ ] Update outdated dependencies

**Nice to Have**:
- [ ] Complete all screens
- [ ] Add caching
- [ ] Implement auth

**Timeline to Production**: 
- Critical fixes: 1 day
- Feature completion: 2-3 days
- Full polish: 5-7 days

---

## 📞 QUICK LINKS

Full analysis: [CODEBASE_ANALYSIS.md](CODEBASE_ANALYSIS.md)
Backend: `/app/backend/`
Frontend: `/app/frontend/`
Tests: `/app/backend/tests/`

---

Last Updated: May 23, 2026
Analysis Depth: Complete (all files explored)
Status: Analysis Complete ✅
