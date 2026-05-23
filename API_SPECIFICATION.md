# API SPECIFICATION - Sadaka Jaria Backend

**Base URL**: `${EXPO_PUBLIC_BACKEND_URL}/api`  
**Version**: 1.0.0  
**Authentication**: None (public API)  
**CORS**: Enabled for all origins

---

## 🏥 HEALTH CHECK

### GET `/api/`

Health check endpoint.

**Response** (200 OK):
```json
{
  "message": "Sadaka Jaria API",
  "version": "1.0.0"
}
```

**Example cURL**:
```bash
curl -X GET "http://localhost:8000/api/"
```

---

## 🕌 PRAYER TIMES

### POST `/api/prayer-times`

Calculate Islamic prayer times for a given location and date using the Muslim World League (MWL) method.

**Request Body**:
```json
{
  "latitude": 21.4225,
  "longitude": 39.8262,
  "timezone": 3,           // Optional, defaults to longitude/15
  "date": "2026-05-23"     // Optional, defaults to today (YYYY-MM-DD)
}
```

**Response** (200 OK):
```json
{
  "date": "2026-05-23",
  "location": {
    "latitude": 21.4225,
    "longitude": 39.8262
  },
  "times": {
    "fajr": "04:45",
    "sunrise": "06:15",
    "dhuhr": "12:34",
    "asr": "15:58",
    "maghrib": "18:54",
    "isha": "20:20"
  }
}
```

**Error Responses**:
- `400 Bad Request`: Missing required fields
- `500 Internal Server Error`: Invalid date format or calculation error

**Algorithm Details**:
- Fajr: -18° sun depression
- Isha: -17° sun depression
- Asr: Shafi method (shadow = height + 1 × noon shadow)
- Sunrise/Maghrib: -0.833° (refraction correction)

**Example cURL**:
```bash
curl -X POST "http://localhost:8000/api/prayer-times" \
  -H "Content-Type: application/json" \
  -d '{"latitude": 21.4225, "longitude": 39.8262, "timezone": 3}'
```

---

## 📖 QURAN

### GET `/api/quran/surahs`

Get list of all 114 Quranic surahs.

**Response** (200 OK):
```json
{
  "code": 200,
  "status": "OK",
  "data": [
    {
      "number": 1,
      "name": "الفاتحة",
      "englishName": "Al-Faatiha",
      "englishNameTranslation": "The Opening",
      "numberOfAyahs": 7,
      "revelationType": "Meccan"
    },
    {
      "number": 2,
      "name": "البقرة",
      "englishName": "Al-Baqarah",
      "englishNameTranslation": "The Cow",
      "numberOfAyahs": 286,
      "revelationType": "Madinan"
    },
    // ... 112 more surahs
  ]
}
```

**Query Parameters**: None

**Response Fields**:
- `number`: Surah number (1-114)
- `name`: Arabic surah name
- `englishName`: English transliteration
- `englishNameTranslation`: English meaning
- `numberOfAyahs`: Number of verses
- `revelationType`: "Meccan" or "Madinan"

**Example cURL**:
```bash
curl -X GET "http://localhost:8000/api/quran/surahs"
```

---

### GET `/api/quran/surah/{surah_number}`

Get a specific surah with Arabic text and audio edition.

**URL Parameters**:
- `surah_number` (integer): 1-114

**Query Parameters**:
- `edition` (string, optional): Audio edition. Default: "ar.alafasy"

**Response** (200 OK):
```json
{
  "arabic": {
    "code": 200,
    "status": "OK",
    "data": {
      "number": 1,
      "name": "الفاتحة",
      "englishName": "Al-Faatiha",
      "englishNameTranslation": "The Opening",
      "revelationType": "Meccan",
      "numberOfAyahs": 7,
      "ayahs": [
        {
          "number": 1,
          "text": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
          "numberInSurah": 1,
          "page": 1
        },
        // ... 6 more ayahs
      ]
    }
  },
  "audio": {
    "code": 200,
    "status": "OK",
    "data": {
      "number": 1,
      "name": "الفاتحة",
      "englishName": "Al-Faatiha",
      "ayahs": [
        {
          "number": 1,
          "text": "...",
          "audio": "https://cdn.alquran.cloud/media/audio/ar.alafasy/1.mp3"
        },
        // ... audio URLs
      ]
    }
  }
}
```

**Example cURL**:
```bash
curl -X GET "http://localhost:8000/api/quran/surah/1"
```

**Error Responses**:
- `404 Not Found`: Surah number out of range
- `500 Internal Server Error`: External API failure

---

## 📚 HADITH

### GET `/api/hadith/daily`

Get the daily hadith (rotates based on day of year).

**Response** (200 OK):
```json
{
  "id": "123",
  "text": "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى",
  "translation": "Actions are according to intentions, and everyone will get what was intended.",
  "narrator": "عمر بن الخطاب",
  "source": "Sahih Muslim",
  "book": "muslim",
  "number": "1"
}
```

**Query Parameters**: None

**Rotation**: Cycles through 50 hadiths based on `(day_of_year % 50) + 1`

**Fallback**: Returns default hadith if all external APIs fail

**Example cURL**:
```bash
curl -X GET "http://localhost:8000/api/hadith/daily"
```

---

## ❓ DAILY QUESTIONS

### GET `/api/daily-question`

Get the daily Islamic question (rotates based on day of year).

**Response** (200 OK):
```json
{
  "date": "2026-05-23",
  "day_number": 143,
  "question": "ما هي أركان الإسلام الخمسة؟",
  "answer": "أركان الإسلام خمسة: شهادة أن لا إله إلا الله وأن محمداً رسول الله، وإقام الصلاة، وإيتاء الزكاة، وصوم رمضان، وحج البيت لمن استطاع إليه سبيلاً.",
  "category": "الأركان"
}
```

**Query Parameters**: None

**Question Count**: 30 total questions

**Rotation**: Cycles through 30 questions based on day of year

**Categories**:
- الأركان (Pillars)
- العقيدة (Creed)
- علوم القرآن (Quranic Sciences)
- الصلاة (Prayer)
- الفقه (Jurisprudence)
- الصيام (Fasting)
- الطهارة (Ritual Purity)
- الأذكار (Remembrance)
- الأخلاق (Morals)
- فضائل الأعمال (Virtues)
- الزكاة (Alms)

**Example cURL**:
```bash
curl -X GET "http://localhost:8000/api/daily-question"
```

---

## 🌙 NAMES OF ALLAH

### GET `/api/asma-allah`

Get the 99 Names of Allah (Asma Allah Al-Husna).

**Response** (200 OK):
```json
{
  "count": 99,
  "names": [
    {
      "name": "الرَّحْمَنُ",
      "transliteration": "Ar-Rahman",
      "meaning": "الذي وسعت رحمته كل شيء"
    },
    {
      "name": "الرَّحِيمُ",
      "transliteration": "Ar-Raheem",
      "meaning": "ذو الرحمة الواسعة لعباده المؤمنين"
    },
    // ... 97 more names
  ]
}
```

**Query Parameters**: None

**Fields**:
- `name`: Arabic name
- `transliteration`: English transliteration
- `meaning`: Arabic meaning

**Example cURL**:
```bash
curl -X GET "http://localhost:8000/api/asma-allah"
```

---

## 🎤 LECTURES

### GET `/api/lectures`

Get all lectures or filter by category.

**Response** (200 OK):
```json
{
  "categories": [
    "الكل",
    "تفسير",
    "فقه",
    "عقيدة",
    "سيرة",
    "أخلاق",
    "تربية",
    "قصص الأنبياء",
    "علوم القرآن"
  ],
  "lectures": [
    {
      "id": "1",
      "title": "تفسير سورة الفاتحة",
      "scholar": "الشيخ محمد متولي الشعراوي",
      "category": "تفسير",
      "duration": "45:30",
      "audio_url": "https://server7.mp3quran.net/shaarawy/001.mp3",
      "description": "تفسير ميسر لأم الكتاب سورة الفاتحة"
    },
    // ... 9 more lectures
  ]
}
```

**Query Parameters**:
- `category` (string, optional): Filter by category. Default: all

**Lecture Count**: 10 featured lectures

**Example cURL**:
```bash
curl -X GET "http://localhost:8000/api/lectures"
curl -X GET "http://localhost:8000/api/lectures?category=تفسير"
```

---

### GET `/api/lectures/{lecture_id}`

Get a specific lecture by ID.

**URL Parameters**:
- `lecture_id` (string): 1-10

**Response** (200 OK):
```json
{
  "id": "1",
  "title": "تفسير سورة الفاتحة",
  "scholar": "الشيخ محمد متولي الشعراوي",
  "category": "تفسير",
  "duration": "45:30",
  "audio_url": "https://server7.mp3quran.net/shaarawy/001.mp3",
  "description": "تفسير ميسر لأم الكتاب سورة الفاتحة"
}
```

**Error Responses**:
- `404 Not Found`: Lecture ID doesn't exist

**Example cURL**:
```bash
curl -X GET "http://localhost:8000/api/lectures/1"
```

---

## 🔢 TASBIH COUNTER

### POST `/api/tasbih/save`

Save a tasbih count for a user.

**Request Body**:
```json
{
  "user_id": "user123",
  "count": 100,
  "dhikr_type": "سبحان الله",
  "date": "2026-05-23"
}
```

**Response** (200 OK):
```json
{
  "message": "Count saved successfully"
}
```

**Fields**:
- `user_id` (string): Unique user identifier
- `count` (integer): Number of repetitions
- `dhikr_type` (string): Type of dhikr/tasbih
- `date` (string, optional): YYYY-MM-DD format. Defaults to today

**Example cURL**:
```bash
curl -X POST "http://localhost:8000/api/tasbih/save" \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "user123",
    "count": 100,
    "dhikr_type": "سبحان الله"
  }'
```

---

### GET `/api/tasbih/stats/{user_id}`

Get tasbih statistics for a user over a period.

**URL Parameters**:
- `user_id` (string): User identifier

**Query Parameters**:
- `days` (integer, optional): Number of days to look back. Default: 7

**Response** (200 OK):
```json
{
  "total_count": 2500,
  "daily_counts": [
    {
      "user_id": "user123",
      "count": 100,
      "dhikr_type": "سبحان الله",
      "date": "2026-05-23"
    },
    // ... more daily counts
  ],
  "period_days": 7
}
```

**Example cURL**:
```bash
curl -X GET "http://localhost:8000/api/tasbih/stats/user123?days=7"
```

---

## 📖 READING PROGRESS

### POST `/api/progress/save`

Save Quran reading progress for a user.

**Request Body**:
```json
{
  "user_id": "user123",
  "surah": 1,
  "ayah": 5,
  "pages_read": 2,
  "date": "2026-05-23"
}
```

**Response** (200 OK):
```json
{
  "message": "Progress saved successfully"
}
```

**Fields**:
- `user_id` (string): User identifier
- `surah` (integer): Surah number (1-114)
- `ayah` (integer): Ayah number
- `pages_read` (integer): Total pages read
- `date` (string, optional): YYYY-MM-DD. Defaults to today

**Example cURL**:
```bash
curl -X POST "http://localhost:8000/api/progress/save" \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "user123",
    "surah": 2,
    "ayah": 10,
    "pages_read": 5
  }'
```

---

### GET `/api/progress/{user_id}`

Get reading progress for a user.

**URL Parameters**:
- `user_id` (string): User identifier

**Response** (200 OK):
```json
{
  "total_pages": 150,
  "recent_progress": [
    {
      "user_id": "user123",
      "surah": 2,
      "ayah": 10,
      "pages_read": 5,
      "date": "2026-05-23"
    },
    // ... up to 10 most recent entries
  ]
}
```

**Example cURL**:
```bash
curl -X GET "http://localhost:8000/api/progress/user123"
```

---

## 📊 ERROR HANDLING

All endpoints return appropriate HTTP status codes:

| Code | Meaning |
|------|---------|
| 200 | OK - Success |
| 400 | Bad Request - Missing/invalid parameters |
| 404 | Not Found - Resource doesn't exist |
| 500 | Internal Server Error - Server error |

**Error Response Format**:
```json
{
  "detail": "Error description"
}
```

**Example**:
```json
{
  "detail": "Lecture not found"
}
```

---

## 🔄 RATE LIMITING

Currently: **No rate limiting** (public API)

Recommended for production:
- 100 requests per minute per IP
- 1000 requests per day per user_id

---

## 🔐 CORS POLICY

**Current**: Allows all origins
```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: *
Access-Control-Allow-Headers: *
```

**Production recommendation**: Restrict to known domains

---

## 📱 FRONTEND USAGE EXAMPLES

### TypeScript/React Native

```typescript
import axios from 'axios';

const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL;

// Fetch prayer times
const response = await axios.post(`${BACKEND_URL}/api/prayer-times`, {
  latitude: 21.4225,
  longitude: 39.8262,
});

// Fetch lectures
const lectures = await axios.get(`${BACKEND_URL}/api/lectures`);

// Save tasbih
await axios.post(`${BACKEND_URL}/api/tasbih/save`, {
  user_id: 'user123',
  count: 100,
  dhikr_type: 'سبحان الله',
});
```

---

## 🧪 TESTING

See `backend/tests/test_sadaka_api.py` for test examples.

Run tests:
```bash
cd backend
pytest tests/test_sadaka_api.py -v
```

---

## 📝 NOTES

1. **External Dependencies**:
   - Quran data from alquran.cloud
   - Prayer times calculation from backend
   - Hadith from sutanlab.id (fallback: gading.dev)

2. **Database**:
   - MongoDB required for tasbih_counts & reading_progress
   - Static content in memory (islamic_content.py)

3. **Authentication**:
   - Currently none (public API)
   - user_id treated as string identifier only

4. **Timezone**:
   - Prayer times use provided timezone or calculated from longitude
   - Frontend should use local timezone

---

**API Version**: 1.0.0  
**Last Updated**: May 23, 2026
