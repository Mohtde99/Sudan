"""
Prayer times calculation module
Uses mathematical calculation for accurate prayer times based on location
"""
import math
from datetime import datetime, timedelta
from typing import Dict, Tuple

class PrayerTimesCalculator:
    """Calculate Islamic prayer times using the Muslim World League method"""
    
    def __init__(self):
        # Calculation method parameters (Muslim World League)
        self.fajr_angle = 18.0  # Fajr angle
        self.isha_angle = 17.0  # Isha angle
        
    def get_prayer_times(self, date: datetime, latitude: float, longitude: float, timezone: float) -> Dict[str, str]:
        """
        Calculate prayer times for a given date and location
        
        Args:
            date: Date to calculate prayer times for
            latitude: Latitude of the location
            longitude: Longitude of the location
            timezone: Timezone offset from UTC
            
        Returns:
            Dictionary with prayer times in HH:MM format
        """
        # Calculate Julian date
        jd = self._get_julian_date(date.year, date.month, date.day)
        
        # Calculate equation of time and sun declination
        equation_of_time, declination = self._sun_position(jd)
        
        # Calculate prayer times
        times = {}
        
        # Fajr
        times['fajr'] = self._calculate_time(self.fajr_angle, latitude, declination, longitude, timezone, equation_of_time)
        
        # Sunrise
        times['sunrise'] = self._calculate_time(90.833, latitude, declination, longitude, timezone, equation_of_time)
        
        # Dhuhr (noon)
        times['dhuhr'] = self._calculate_noon(longitude, timezone, equation_of_time)
        
        # Asr
        times['asr'] = self._calculate_asr(latitude, declination, longitude, timezone, equation_of_time)
        
        # Maghrib (sunset)
        times['maghrib'] = self._calculate_time(-90.833, latitude, declination, longitude, timezone, equation_of_time, is_sunset=True)
        
        # Isha
        times['isha'] = self._calculate_time(-self.isha_angle, latitude, declination, longitude, timezone, equation_of_time, is_sunset=True)
        
        return times
    
    def _get_julian_date(self, year: int, month: int, day: int) -> float:
        """Calculate Julian date"""
        if month <= 2:
            year -= 1
            month += 12
        
        a = math.floor(year / 100)
        b = 2 - a + math.floor(a / 4)
        
        jd = math.floor(365.25 * (year + 4716)) + math.floor(30.6001 * (month + 1)) + day + b - 1524.5
        return jd
    
    def _sun_position(self, jd: float) -> Tuple[float, float]:
        """Calculate sun's equation of time and declination"""
        d = jd - 2451545.0
        g = 357.529 + 0.98560028 * d
        q = 280.459 + 0.98564736 * d
        l = q + 1.915 * math.sin(math.radians(g)) + 0.020 * math.sin(math.radians(2 * g))
        
        e = 23.439 - 0.00000036 * d
        ra = math.degrees(math.atan2(math.cos(math.radians(e)) * math.sin(math.radians(l)), math.cos(math.radians(l))))
        
        equation_of_time = q - ra
        if equation_of_time > 180:
            equation_of_time -= 360
        elif equation_of_time < -180:
            equation_of_time += 360
            
        equation_of_time = equation_of_time * 4  # Convert to minutes
        
        declination = math.degrees(math.asin(math.sin(math.radians(e)) * math.sin(math.radians(l))))
        
        return equation_of_time, declination
    
    def _calculate_time(self, angle: float, latitude: float, declination: float, 
                       longitude: float, timezone: float, equation_of_time: float, 
                       is_sunset: bool = False) -> str:
        """Calculate prayer time for a given angle"""
        lat_rad = math.radians(latitude)
        dec_rad = math.radians(declination)
        
        # Calculate hour angle
        cos_h = (math.cos(math.radians(angle)) - math.sin(lat_rad) * math.sin(dec_rad)) / (math.cos(lat_rad) * math.cos(dec_rad))
        
        # Handle extreme latitudes
        if cos_h > 1:
            cos_h = 1
        elif cos_h < -1:
            cos_h = -1
            
        hour_angle = math.degrees(math.acos(cos_h))
        
        if is_sunset:
            time = 12 + hour_angle / 15
        else:
            time = 12 - hour_angle / 15
            
        # Adjust for longitude and equation of time
        time = time - longitude / 15 + timezone - equation_of_time / 60
        
        return self._format_time(time)
    
    def _calculate_noon(self, longitude: float, timezone: float, equation_of_time: float) -> str:
        """Calculate noon (Dhuhr) time"""
        time = 12 - longitude / 15 + timezone - equation_of_time / 60
        return self._format_time(time)
    
    def _calculate_asr(self, latitude: float, declination: float, longitude: float, 
                       timezone: float, equation_of_time: float) -> str:
        """Calculate Asr time (Shafi method: shadow length = object length)"""
        lat_rad = math.radians(latitude)
        dec_rad = math.radians(declination)
        
        # Calculate shadow length ratio (1 for Shafi, 2 for Hanafi)
        shadow_ratio = 1 + math.tan(abs(lat_rad - dec_rad))
        
        angle = math.degrees(math.atan(1 / shadow_ratio))
        cos_h = (math.sin(math.radians(angle)) - math.sin(lat_rad) * math.sin(dec_rad)) / (math.cos(lat_rad) * math.cos(dec_rad))
        
        if cos_h > 1:
            cos_h = 1
        elif cos_h < -1:
            cos_h = -1
            
        hour_angle = math.degrees(math.acos(cos_h))
        time = 12 + hour_angle / 15 - longitude / 15 + timezone - equation_of_time / 60
        
        return self._format_time(time)
    
    def _format_time(self, time: float) -> str:
        """Format time from decimal hours to HH:MM string"""
        # Normalize time to 0-24 range
        while time < 0:
            time += 24
        while time >= 24:
            time -= 24
            
        hours = int(time)
        minutes = int((time - hours) * 60)
        
        return f"{hours:02d}:{minutes:02d}"
