import { useCallback, useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Location from 'expo-location';
import axios from 'axios';
import { format } from 'date-fns';

const SAUDI_TIMEZONE = 'Asia/Riyadh';

interface PrayerTimes {
  fajr: string;
  sunrise: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
}

export default function PrayerScreen() {
  const [prayerTimes, setPrayerTimes] = useState<PrayerTimes | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [nextPrayer, setNextPrayer] = useState<{ name: string; time: string } | null>(null);

  useEffect(() => {
    requestLocationAndFetchPrayers();
    
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, [requestLocationAndFetchPrayers]);

  useEffect(() => {
    if (prayerTimes) {
      calculateNextPrayer();
    }
  }, [calculateNextPrayer, prayerTimes]);

  const requestLocationAndFetchPrayers = useCallback(async () => {
    try {
      // Request location permission
      const { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert(
          'إذن الموقع مطلوب',
          'نحتاج إلى موقعك لحساب أوقات الصلاة بدقة',
          [{ text: 'حسناً' }]
        );
        // Use default location (Mecca)
        const defaultCoords = { latitude: 21.4225, longitude: 39.8262 };
        await fetchPrayerTimes(defaultCoords.latitude, defaultCoords.longitude);
        return;
      }

      // Get current location
      const locationResult = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const coords = {
        latitude: locationResult.coords.latitude,
        longitude: locationResult.coords.longitude,
      };
      
      await fetchPrayerTimes(coords.latitude, coords.longitude);
    } catch (error) {
      console.error('Location error:', error);
      // Fallback to Mecca coordinates
      const fallbackCoords = { latitude: 21.4225, longitude: 39.8262 };
      await fetchPrayerTimes(fallbackCoords.latitude, fallbackCoords.longitude);
    }
  }, [fetchPrayerTimes]);

  const fetchPrayerTimes = useCallback(async (lat: number, lon: number) => {
    try {
      setLoading(true);
      const timestamp = Math.floor(Date.now() / 1000);
      const response = await axios.get(`https://api.aladhan.com/v1/timings/${timestamp}`, {
        params: {
          latitude: lat,
          longitude: lon,
          method: 4,
          timezonestring: SAUDI_TIMEZONE,
          school: 0,
        },
      });

      const timings = response?.data?.data?.timings;
      if (timings) {
        setPrayerTimes({
          fajr: timings.Fajr,
          sunrise: timings.Sunrise,
          dhuhr: timings.Dhuhr,
          asr: timings.Asr,
          maghrib: timings.Maghrib,
          isha: timings.Isha,
        });
      } else {
        throw new Error('Invalid prayer timings response');
      }
    } catch (error) {
      console.error('Prayer times error:', error);
      Alert.alert('خطأ', 'فشل في تحميل أوقات الصلاة');
    } finally {
      setLoading(false);
    }
  }, []);

  const calculateNextPrayer = useCallback(() => {
    if (!prayerTimes) return;

    const now = currentTime;
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const prayers = [
      { name: 'الفجر', time: prayerTimes.fajr, key: 'fajr' },
      { name: 'الشروق', time: prayerTimes.sunrise, key: 'sunrise' },
      { name: 'الظهر', time: prayerTimes.dhuhr, key: 'dhuhr' },
      { name: 'العصر', time: prayerTimes.asr, key: 'asr' },
      { name: 'المغرب', time: prayerTimes.maghrib, key: 'maghrib' },
      { name: 'العشاء', time: prayerTimes.isha, key: 'isha' },
    ];

    for (const prayer of prayers) {
      const [hours, minutes] = prayer.time.split(':').map(Number);
      const prayerMinutes = hours * 60 + minutes;

      if (prayerMinutes > currentMinutes) {
        setNextPrayer(prayer);
        return;
      }
    }

    setNextPrayer(prayers[0]);
  }, [currentTime, prayerTimes]);

  const getTimeUntilNextPrayer = () => {
    if (!nextPrayer) return '';

    const now = currentTime;
    const [hours, minutes] = nextPrayer.time.split(':').map(Number);
    
    let targetDate = new Date(now);
    targetDate.setHours(hours, minutes, 0, 0);

    // If prayer time has passed, set to tomorrow
    if (targetDate <= now) {
      targetDate.setDate(targetDate.getDate() + 1);
    }

    const diff = targetDate.getTime() - now.getTime();
    const hoursLeft = Math.floor(diff / (1000 * 60 * 60));
    const minutesLeft = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    return `${hoursLeft}س ${minutesLeft}د`;
  };

  const PrayerCard = ({ name, time, icon, isNext }: { name: string; time: string; icon: string; isNext: boolean }) => (
    <View style={[styles.prayerCard, isNext && styles.nextPrayerCard]}>
      <View style={styles.prayerCardContent}>
        <View style={styles.prayerInfo}>
          <Text style={styles.prayerIcon}>{icon}</Text>
          <Text style={styles.prayerName}>{name}</Text>
        </View>
        <Text style={[styles.prayerTime, isNext && styles.nextPrayerTime]}>{time}</Text>
      </View>
      {isNext && (
        <View style={styles.nextIndicator}>
          <Text style={styles.nextText}>الصلاة القادمة</Text>
        </View>
      )}
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2ECC71" />
          <Text style={styles.loadingText}>جاري تحميل أوقات الصلاة...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>مواقيت الصلاة</Text>
          <Text style={styles.date}>{format(currentTime, 'yyyy/MM/dd')}</Text>
        </View>

        {/* Next Prayer Countdown */}
        {nextPrayer && (
          <TouchableOpacity style={styles.countdownCard} activeOpacity={0.9}>
            <LinearGradient
              colors={['#2980B9', '#3498DB']}
              style={styles.countdownGradient}
            >
              <Text style={styles.countdownLabel}>الوقت المتبقي لـ {nextPrayer.name}</Text>
              <Text style={styles.countdownTime}>{getTimeUntilNextPrayer()}</Text>
              <Text style={styles.currentTime}>
                {format(currentTime, 'HH:mm:ss')}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        )}

        {/* Prayer Times List */}
        {prayerTimes && (
          <View style={styles.prayersContainer}>
            <PrayerCard 
              name="الفجر" 
              time={prayerTimes.fajr} 
              icon="🌙"
              isNext={nextPrayer?.key === 'fajr'}
            />
            <PrayerCard 
              name="الشروق" 
              time={prayerTimes.sunrise} 
              icon="🌅"
              isNext={nextPrayer?.key === 'sunrise'}
            />
            <PrayerCard 
              name="الظهر" 
              time={prayerTimes.dhuhr} 
              icon="☀️"
              isNext={nextPrayer?.key === 'dhuhr'}
            />
            <PrayerCard 
              name="العصر" 
              time={prayerTimes.asr} 
              icon="🌤️"
              isNext={nextPrayer?.key === 'asr'}
            />
            <PrayerCard 
              name="المغرب" 
              time={prayerTimes.maghrib} 
              icon="🌆"
              isNext={nextPrayer?.key === 'maghrib'}
            />
            <PrayerCard 
              name="العشاء" 
              time={prayerTimes.isha} 
              icon="🌃"
              isNext={nextPrayer?.key === 'isha'}
            />
          </View>
        )}

        {/* Refresh Button */}
        <TouchableOpacity 
          style={styles.refreshButton}
          onPress={requestLocationAndFetchPrayers}
          activeOpacity={0.8}
        >
          <Ionicons name="refresh" size={20} color="#FFFFFF" />
          <Text style={styles.refreshText}>تحديث الموقع</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#95A5A6',
  },
  header: {
    padding: 16,
    paddingTop: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  date: {
    fontSize: 16,
    color: '#95A5A6',
  },
  countdownCard: {
    margin: 16,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  countdownGradient: {
    padding: 24,
    alignItems: 'center',
  },
  countdownLabel: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
    marginBottom: 8,
  },
  countdownTime: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  currentTime: {
    fontSize: 18,
    color: '#FFFFFF',
    opacity: 0.8,
  },
  prayersContainer: {
    padding: 16,
    paddingTop: 0,
  },
  prayerCard: {
    backgroundColor: '#1C1C1E',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#2C2C2E',
  },
  nextPrayerCard: {
    borderColor: '#2ECC71',
    backgroundColor: '#1a2e1f',
  },
  prayerCardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  prayerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  prayerIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  prayerName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  prayerTime: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#95A5A6',
  },
  nextPrayerTime: {
    color: '#2ECC71',
  },
  nextIndicator: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#2ECC71',
  },
  nextText: {
    color: '#2ECC71',
    fontSize: 14,
    fontWeight: '600',
  },
  refreshButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2C2C2E',
    margin: 16,
    marginTop: 8,
    padding: 16,
    borderRadius: 12,
  },
  refreshText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});
