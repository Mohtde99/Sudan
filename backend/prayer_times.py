"""
Prayer times calculation module
Uses the standard astronomical formulas for accurate prayer time calculation
Based on the Muslim World League (MWL) calculation method
"""
import math
from datetime import datetime
from typing import Dict, Tuple


class PrayerTimesCalculator:
    """Calculate Islamic prayer times using astronomical formulas"""

    def __init__(self):
        # MWL (Muslim World League) calculation method
        self.fajr_angle = 18.0   # Sun depression angle for Fajr
        self.isha_angle = 17.0   # Sun depression angle for Isha
        self.asr_factor = 1      # Shafi method (shadow length = object length + 1 * noon shadow)

    def get_prayer_times(self, date: datetime, latitude: float, longitude: float, timezone: float) -> Dict[str, str]:
        """
        Calculate prayer times for a given date and location.

        Args:
            date: Date to calculate prayer times for
            latitude: Latitude in degrees
            longitude: Longitude in degrees
            timezone: Timezone offset from UTC in hours

        Returns:
            Dictionary with prayer times in HH:MM format
        """
        # Julian date
        jd = self._julian_date(date.year, date.month, date.day)

        # Sun position (equation of time in minutes, declination in degrees)
        eq_time, declination = self._sun_position(jd)

        # Solar noon (Dhuhr) in local time
        noon = 12.0 - (longitude / 15.0) + timezone - (eq_time / 60.0)

        # Helper: Hour angle for a given sun depression angle
        # depression > 0 means sun is below horizon
        def hour_angle(depression_deg: float) -> float:
            lat_rad = math.radians(latitude)
            dec_rad = math.radians(declination)
            cos_h = (-math.sin(math.radians(depression_deg)) - math.sin(lat_rad) * math.sin(dec_rad)) / (math.cos(lat_rad) * math.cos(dec_rad))
            # Clamp to avoid math domain errors in polar regions
            cos_h = max(-1.0, min(1.0, cos_h))
            return math.degrees(math.acos(cos_h)) / 15.0  # in hours

        # Asr hour angle (Shafi method)
        def asr_hour_angle() -> float:
            lat_rad = math.radians(latitude)
            dec_rad = math.radians(declination)
            # Shadow factor: t = 1 for Shafi
            t = self.asr_factor + math.tan(abs(lat_rad - dec_rad))
            altitude = math.degrees(math.atan(1.0 / t))  # altitude above horizon
            depression = -altitude  # for use in hour_angle (it expects depression below horizon)
            return hour_angle(depression)

        # Calculate times (sun depression: positive = below horizon, negative = above)
        fajr_h = noon - hour_angle(self.fajr_angle)
        sunrise_h = noon - hour_angle(0.833)         # 0.833° refraction correction
        dhuhr_h = noon
        asr_h = noon + asr_hour_angle()
        maghrib_h = noon + hour_angle(0.833)
        isha_h = noon + hour_angle(self.isha_angle)

        return {
            'fajr': self._format_time(fajr_h),
            'sunrise': self._format_time(sunrise_h),
            'dhuhr': self._format_time(dhuhr_h),
            'asr': self._format_time(asr_h),
            'maghrib': self._format_time(maghrib_h),
            'isha': self._format_time(isha_h),
        }

    def _julian_date(self, year: int, month: int, day: int) -> float:
        """Calculate Julian date (at 0h UT)"""
        if month <= 2:
            year -= 1
            month += 12
        a = math.floor(year / 100.0)
        b = 2 - a + math.floor(a / 4.0)
        jd = math.floor(365.25 * (year + 4716)) + math.floor(30.6001 * (month + 1)) + day + b - 1524.5
        return jd

    def _sun_position(self, jd: float) -> Tuple[float, float]:
        """
        Calculate sun's equation of time (in minutes) and declination (in degrees)
        Based on the U.S. Naval Observatory simplified formulas.
        """
        d = jd - 2451545.0
        g = math.radians((357.529 + 0.98560028 * d) % 360)
        q = (280.459 + 0.98564736 * d) % 360
        L = math.radians((q + 1.915 * math.sin(g) + 0.020 * math.sin(2 * g)) % 360)

        e = math.radians(23.439 - 0.00000036 * d)
        ra_deg = math.degrees(math.atan2(math.cos(e) * math.sin(L), math.cos(L)))
        ra_deg = ra_deg % 360
        # Equation of time in degrees, then convert to minutes (1 degree = 4 minutes)
        eq_time_deg = q - ra_deg
        # Normalize to [-180, 180]
        if eq_time_deg > 180:
            eq_time_deg -= 360
        elif eq_time_deg < -180:
            eq_time_deg += 360
        eq_time_min = eq_time_deg * 4.0

        declination = math.degrees(math.asin(math.sin(e) * math.sin(L)))
        return eq_time_min, declination

    def _format_time(self, hours: float) -> str:
        """Format decimal hours to HH:MM string with proper normalization."""
        # Normalize to [0, 24)
        hours = hours % 24
        h = int(hours)
        m = int(round((hours - h) * 60))
        if m == 60:
            m = 0
            h = (h + 1) % 24
        return f"{h:02d}:{m:02d}"
