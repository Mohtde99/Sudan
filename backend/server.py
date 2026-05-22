from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional, Dict
import uuid
from datetime import datetime, timedelta
import aiohttp
from prayer_times import PrayerTimesCalculator


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Configure logging early
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Initialize prayer times calculator
prayer_calculator = PrayerTimesCalculator()

# Define Models
class PrayerTimesRequest(BaseModel):
    latitude: float
    longitude: float
    timezone: Optional[float] = None
    date: Optional[str] = None

class PrayerTimesResponse(BaseModel):
    date: str
    location: Dict[str, float]
    times: Dict[str, str]

class QuranSurah(BaseModel):
    number: int
    name: str
    englishName: str
    numberOfAyahs: int
    revelationType: str

class HadithResponse(BaseModel):
    id: str
    text: str
    narrator: str
    source: str
    book: str
    number: str

class TasbihCount(BaseModel):
    user_id: str
    count: int
    dhikr_type: str
    date: str = Field(default_factory=lambda: datetime.now().strftime("%Y-%m-%d"))

class ReadingProgress(BaseModel):
    user_id: str
    surah: int
    ayah: int
    pages_read: int
    date: str = Field(default_factory=lambda: datetime.now().strftime("%Y-%m-%d"))

# Routes
@api_router.get("/")
async def root():
    return {"message": "Sadaka Jaria API", "version": "1.0.0"}

# Prayer Times Endpoints
@api_router.post("/prayer-times", response_model=PrayerTimesResponse)
async def get_prayer_times(request: PrayerTimesRequest):
    """Calculate prayer times for given location and date"""
    try:
        # Use provided date or today
        if request.date:
            date = datetime.strptime(request.date, "%Y-%m-%d")
        else:
            date = datetime.now()
        
        # Calculate timezone if not provided (approximate from longitude)
        timezone = request.timezone if request.timezone is not None else round(request.longitude / 15)
        
        # Calculate prayer times
        times = prayer_calculator.get_prayer_times(
            date=date,
            latitude=request.latitude,
            longitude=request.longitude,
            timezone=timezone
        )
        
        return PrayerTimesResponse(
            date=date.strftime("%Y-%m-%d"),
            location={"latitude": request.latitude, "longitude": request.longitude},
            times=times
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error calculating prayer times: {str(e)}")

# Quran Endpoints
@api_router.get("/quran/surahs")
async def get_surahs():
    """Get list of all Quran surahs"""
    try:
        async with aiohttp.ClientSession() as session:
            async with session.get("http://api.alquran.cloud/v1/surah") as response:
                data = await response.json()
                return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching surahs: {str(e)}")

@api_router.get("/quran/surah/{surah_number}")
async def get_surah(surah_number: int, edition: str = "ar.alafasy"):
    """Get specific surah with audio"""
    try:
        async with aiohttp.ClientSession() as session:
            # Get Arabic text
            async with session.get(f"http://api.alquran.cloud/v1/surah/{surah_number}") as response:
                arabic_data = await response.json()
            
            # Get audio edition
            async with session.get(f"http://api.alquran.cloud/v1/surah/{surah_number}/{edition}") as response:
                audio_data = await response.json()
            
            return {
                "arabic": arabic_data,
                "audio": audio_data
            }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching surah: {str(e)}")

# Hadith Endpoints
@api_router.get("/hadith/daily")
async def get_daily_hadith():
    """Get daily hadith (rotates automatically)"""
    try:
        # Get hadith from collection or API
        # Using a simple rotation based on day of year
        day_of_year = datetime.now().timetuple().tm_yday
        hadith_number = (day_of_year % 50) + 1  # Rotate through 50 hadiths
        
        async with aiohttp.ClientSession() as session:
            async with session.get(f"https://api.hadith.gading.dev/books/muslim/{hadith_number}") as response:
                if response.status == 200:
                    data = await response.json()
                    # API response: data.data.contents = { number, arab, id }
                    contents = (data.get("data") or {}).get("contents") or {}
                    if contents.get("arab"):
                        return {
                            "id": str(contents.get("number", "")),
                            "text": contents.get("arab", ""),
                            "translation": contents.get("id", ""),
                            "narrator": "Muslim",
                            "source": "Sahih Muslim",
                            "book": "muslim",
                            "number": str(contents.get("number", ""))
                        }
        
        # Fallback hadith
        return {
            "id": "1",
            "text": "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى",
            "translation": "Actions are according to intentions, and everyone will get what was intended.",
            "narrator": "عمر بن الخطاب",
            "source": "Sahih Bukhari",
            "book": "bukhari",
            "number": "1"
        }
    except Exception as e:
        logger.error(f"Error fetching daily hadith: {str(e)}")
        # Return default hadith on error
        return {
            "id": "1",
            "text": "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى",
            "translation": "Actions are according to intentions, and everyone will get what was intended.",
            "narrator": "عمر بن الخطاب",
            "source": "Sahih Bukhari",
            "book": "bukhari",
            "number": "1"
        }

# Tasbih/Counter Endpoints
@api_router.post("/tasbih/save")
async def save_tasbih_count(count_data: TasbihCount):
    """Save tasbih count to database"""
    try:
        count_dict = count_data.dict()
        count_dict["timestamp"] = datetime.utcnow()
        await db.tasbih_counts.insert_one(count_dict)
        return {"message": "Count saved successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error saving count: {str(e)}")

@api_router.get("/tasbih/stats/{user_id}")
async def get_tasbih_stats(user_id: str, days: int = 7):
    """Get tasbih statistics for user"""
    try:
        start_date = (datetime.now() - timedelta(days=days)).strftime("%Y-%m-%d")
        
        counts = await db.tasbih_counts.find({
            "user_id": user_id,
            "date": {"$gte": start_date}
        }, {"_id": 0}).to_list(1000)
        
        total_count = sum(c.get("count", 0) for c in counts)
        
        return {
            "total_count": total_count,
            "daily_counts": counts,
            "period_days": days
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching stats: {str(e)}")

# Reading Progress Endpoints
@api_router.post("/progress/save")
async def save_reading_progress(progress: ReadingProgress):
    """Save reading progress"""
    try:
        progress_dict = progress.dict()
        progress_dict["timestamp"] = datetime.utcnow()
        await db.reading_progress.insert_one(progress_dict)
        return {"message": "Progress saved successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error saving progress: {str(e)}")

@api_router.get("/progress/{user_id}")
async def get_reading_progress(user_id: str):
    """Get user's reading progress"""
    try:
        progress = await db.reading_progress.find({
            "user_id": user_id
        }, {"_id": 0}).sort("timestamp", -1).to_list(100)
        
        total_pages = sum(p.get("pages_read", 0) for p in progress)
        
        return {
            "total_pages": total_pages,
            "recent_progress": progress[:10] if progress else []
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching progress: {str(e)}")

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
