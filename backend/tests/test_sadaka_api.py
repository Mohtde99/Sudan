"""Backend API tests for Sadaka Jaria Islamic App"""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get("EXPO_PUBLIC_BACKEND_URL", "https://quran-athkar-15.preview.emergentagent.com").rstrip("/")
TIMEOUT = 30


@pytest.fixture
def api():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Root / Health ----------
def test_root(api):
    r = api.get(f"{BASE_URL}/api/", timeout=TIMEOUT)
    assert r.status_code == 200
    body = r.json()
    assert "Sadaka Jaria" in body.get("message", "")


# ---------- Prayer Times ----------
class TestPrayerTimes:
    def test_prayer_times_mecca(self, api):
        r = api.post(
            f"{BASE_URL}/api/prayer-times",
            json={"latitude": 21.4225, "longitude": 39.8262, "timezone": 3, "date": "2026-01-15"},
            timeout=TIMEOUT,
        )
        assert r.status_code == 200
        d = r.json()
        times = d["times"]
        for k in ["fajr", "sunrise", "dhuhr", "asr", "maghrib", "isha"]:
            assert k in times
            # HH:MM format
            assert len(times[k]) == 5 and times[k][2] == ":"
        # Sanity: dhuhr should be near noon in Mecca with TZ=3 (~12:30 in January)
        dh_h = int(times["dhuhr"].split(":")[0])
        assert 11 <= dh_h <= 13, f"Dhuhr out of range: {times['dhuhr']}"
        # Fajr should be before sunrise; sunrise before dhuhr; etc.
        def m(t): h, mi = t.split(":"); return int(h) * 60 + int(mi)
        assert m(times["fajr"]) < m(times["sunrise"]) < m(times["dhuhr"]) < m(times["asr"]) < m(times["maghrib"]) < m(times["isha"]) 

    def test_prayer_times_invalid_date(self, api):
        r = api.post(
            f"{BASE_URL}/api/prayer-times",
            json={"latitude": 21.4, "longitude": 39.8, "date": "not-a-date"},
            timeout=TIMEOUT,
        )
        assert r.status_code == 500  # currently returns 500 due to ValueError

    def test_prayer_times_missing_timezone_uses_default(self, api):
        r = api.post(
            f"{BASE_URL}/api/prayer-times",
            json={"latitude": 21.4225, "longitude": 39.8262},
            timeout=TIMEOUT,
        )
        assert r.status_code == 200
        assert "fajr" in r.json()["times"]


# ---------- Quran ----------
class TestQuran:
    def test_get_surahs(self, api):
        r = api.get(f"{BASE_URL}/api/quran/surahs", timeout=TIMEOUT)
        assert r.status_code == 200
        d = r.json()
        assert d.get("code") == 200
        assert len(d.get("data", [])) == 114
        assert d["data"][0]["englishName"] == "Al-Faatiha"

    def test_get_surah_al_fatiha(self, api):
        r = api.get(f"{BASE_URL}/api/quran/surah/1", timeout=TIMEOUT)
        assert r.status_code == 200
        d = r.json()
        assert "arabic" in d and "audio" in d
        # arabic data
        ar = d["arabic"]["data"]
        assert ar["englishName"] == "Al-Faatiha"
        assert len(ar["ayahs"]) == 7
        # audio data has URLs
        au = d["audio"]["data"]
        assert "audio" in au["ayahs"][0]


# ---------- Hadith ----------
class TestHadith:
    def test_daily_hadith_has_text(self, api):
        r = api.get(f"{BASE_URL}/api/hadith/daily", timeout=TIMEOUT)
        assert r.status_code == 200
        d = r.json()
        # CRITICAL: text must not be empty
        assert d.get("text"), f"Hadith text is empty! Response: {d}"
        assert d.get("narrator")
        assert d.get("source")


# ---------- Tasbih ----------
class TestTasbih:
    def setup_method(self):
        self.user_id = f"TEST_user_{uuid.uuid4().hex[:8]}"

    def test_save_and_retrieve_tasbih(self, api):
        # Save count
        save = api.post(
            f"{BASE_URL}/api/tasbih/save",
            json={"user_id": self.user_id, "count": 33, "dhikr_type": "SubhanAllah"},
            timeout=TIMEOUT,
        )
        assert save.status_code == 200
        assert save.json()["message"] == "Count saved successfully"

        # Retrieve stats
        stats = api.get(f"{BASE_URL}/api/tasbih/stats/{self.user_id}", timeout=TIMEOUT)
        assert stats.status_code == 200
        sd = stats.json()
        assert sd["total_count"] == 33
        assert sd["period_days"] == 7
        # daily_counts should not leak mongo _id as ObjectId (must be JSON-serializable)
        assert isinstance(sd["daily_counts"], list)
        if sd["daily_counts"]:
            assert sd["daily_counts"][0].get("count") == 33


# ---------- Reading Progress ----------
class TestProgress:
    def setup_method(self):
        self.user_id = f"TEST_user_{uuid.uuid4().hex[:8]}"

    def test_save_and_retrieve_progress(self, api):
        save = api.post(
            f"{BASE_URL}/api/progress/save",
            json={"user_id": self.user_id, "surah": 2, "ayah": 50, "pages_read": 5},
            timeout=TIMEOUT,
        )
        assert save.status_code == 200

        get = api.get(f"{BASE_URL}/api/progress/{self.user_id}", timeout=TIMEOUT)
        assert get.status_code == 200
        d = get.json()
        assert d["total_pages"] == 5
        assert len(d["recent_progress"]) >= 1
