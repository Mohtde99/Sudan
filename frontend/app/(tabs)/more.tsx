import { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import * as Location from 'expo-location';
import { Magnetometer } from 'expo-sensors';

interface MenuItem {
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  gradient: string[];
  onPress: () => void;
}

export default function MoreScreen() {
  const router = useRouter();
  const [showQibla, setShowQibla] = useState(false);
  const [qiblaDirection, setQiblaDirection] = useState(0);
  const [heading, setHeading] = useState(0);

  const startCompass = useCallback(async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('إذن الموقع مطلوب', 'نحتاج إلى موقعك لتحديد اتجاه القبلة');
        setShowQibla(false);
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      const qiblaAngle = calculateQiblaDirection(
        location.coords.latitude,
        location.coords.longitude
      );
      setQiblaDirection(qiblaAngle);

      // Check if magnetometer is available (not on web)
      if (Platform.OS === 'web') {
        Alert.alert('غير متاح', 'البوصلة غير متاحة في المتصفح. استخدم تطبيق الموبايل.');
        return;
      }

      const isAvailable = await Magnetometer.isAvailableAsync();
      if (!isAvailable) {
        Alert.alert('خطأ', 'البوصلة غير متاحة في هذا الجهاز');
        setShowQibla(false);
        return;
      }

      Magnetometer.setUpdateInterval(100);
      Magnetometer.addListener((data) => {
        const angle = Math.atan2(data.y, data.x) * (180 / Math.PI);
        setHeading(angle);
      });
    } catch (error) {
      console.error('Compass error:', error);
      Alert.alert('خطأ', 'فشل في تشغيل البوصلة');
      setShowQibla(false);
    }
  };

  const stopCompass = useCallback(() => {
    try {
      Magnetometer.removeAllListeners();
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (showQibla) {
      startCompass();
    } else {
      stopCompass();
    }
    return () => stopCompass();
  }, [showQibla, startCompass, stopCompass]);

  const calculateQiblaDirection = (lat: number, lon: number): number => {
    // Kaaba coordinates
    const kaabaLat = 21.4225;
    const kaabaLon = 39.8262;

    const latRad = (lat * Math.PI) / 180;
    const lonRad = (lon * Math.PI) / 180;
    const kaabaLatRad = (kaabaLat * Math.PI) / 180;
    const kaabaLonRad = (kaabaLon * Math.PI) / 180;

    const dLon = kaabaLonRad - lonRad;

    const y = Math.sin(dLon) * Math.cos(kaabaLatRad);
    const x =
      Math.cos(latRad) * Math.sin(kaabaLatRad) -
      Math.sin(latRad) * Math.cos(kaabaLatRad) * Math.cos(dLon);

    let bearing = Math.atan2(y, x);
    bearing = (bearing * 180) / Math.PI;
    bearing = (bearing + 360) % 360;

    return bearing;
  };

  const getRotation = () => {
    return qiblaDirection - heading;
  };

  const menuItems: MenuItem[] = [
    {
      title: 'اتجاه القبلة',
      subtitle: 'حدد اتجاه القبلة بدقة',
      icon: 'compass',
      gradient: ['#16A085', '#1ABC9C'],
      onPress: () => setShowQibla(!showQibla),
    },
    {
      title: 'المحاضرات الإسلامية',
      subtitle: 'استمع إلى المحاضرات والدروس',
      icon: 'headset',
      gradient: ['#C0392B', '#E74C3C'],
      onPress: () => router.push('/lectures' as any),
    },
    {
      title: 'أسماء الله الحسنى',
      subtitle: 'تعرف على أسماء الله 99',
      icon: 'star',
      gradient: ['#D4AF37', '#F39C12'],
      onPress: () => router.push('/(tabs)/asma-allah' as any),
    },
    {
      title: 'الحديث الشريف',
      subtitle: 'استمع لأحاديث النبي الكريم',
      icon: 'book',
      gradient: ['#8E44AD', '#9B59B6'],
      onPress: () => router.push('/hadith' as any),
    },
    {
      title: 'مشاركة التطبيق',
      subtitle: 'شارك التطبيق مع الآخرين',
      icon: 'share-social',
      gradient: ['#2980B9', '#3498DB'],
      onPress: () => Alert.alert('مشاركة', 'صدقة جارية - تطبيق إسلامي شامل'),
    },
  ];

  const MenuCard = ({ item }: { item: MenuItem }) => (
    <TouchableOpacity
      style={styles.menuCard}
      onPress={item.onPress}
      activeOpacity={0.8}
    >
      <LinearGradient colors={item.gradient} style={styles.menuCardGradient}>
        <View style={styles.menuCardContent}>
          <Ionicons name={item.icon} size={32} color="#FFFFFF" />
          <View style={styles.menuCardText}>
            <Text style={styles.menuCardTitle}>{item.title}</Text>
            <Text style={styles.menuCardSubtitle}>{item.subtitle}</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#FFFFFF" />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>المزيد</Text>
          <Text style={styles.subtitle}>ميزات إضافية</Text>
        </View>

        {/* Qibla Compass */}
        {showQibla && (
          <View style={styles.qiblaContainer}>
            <LinearGradient
              colors={['#1a472a', '#0d2818']}
              style={styles.qiblaGradient}
            >
              <Text style={styles.qiblaTitle}>اتجاه القبلة</Text>
              <View style={styles.compassContainer}>
                <View
                  style={[
                    styles.compassNeedle,
                    { transform: [{ rotate: `${getRotation()}deg` }] },
                  ]}
                >
                  <Ionicons name="arrow-up" size={64} color="#2ECC71" />
                </View>
                <Text style={styles.compassText}>
                  {Math.abs(Math.round(getRotation()))}°
                </Text>
              </View>
              <Text style={styles.qiblaInstruction}>
                حرك هاتفك حتى تشير السهم للأعلى
              </Text>
              <TouchableOpacity
                style={styles.closeQiblaButton}
                onPress={() => setShowQibla(false)}
              >
                <Text style={styles.closeQiblaButtonText}>إغلاق</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        )}

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <MenuCard key={index} item={item} />
          ))}
        </View>

        {/* About Section */}
        <View style={styles.aboutSection}>
          <Text style={styles.aboutTitle}>عن التطبيق</Text>
          <Text style={styles.aboutText}>
            تطبيق صدقة جارية هو تطبيق إسلامي شامل يوفر لك القرآن الكريم، مواقيت الصلاة، الأذكار اليومية، والمزيد من الميزات لمساعدتك على التقرب إلى الله.
          </Text>
        </View>

        {/* Dedication Footer */}
        <View style={styles.dedication}>
          <Text style={styles.dedicationText}>
            صدقة جارية لروح مصطفى المهدي وفتح الرحمن مصطفى المهدي
          </Text>
          <Text style={styles.dedicationSubtext}>رحمهما الله</Text>
          <Text style={styles.versionText}>الإصدار 1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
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
  subtitle: {
    fontSize: 16,
    color: '#95A5A6',
  },
  qiblaContainer: {
    margin: 16,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 8,
  },
  qiblaGradient: {
    padding: 24,
    alignItems: 'center',
  },
  qiblaTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 24,
  },
  compassContainer: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  compassNeedle: {
    position: 'absolute',
  },
  compassText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 80,
  },
  qiblaInstruction: {
    fontSize: 16,
    color: '#95A5A6',
    textAlign: 'center',
    marginBottom: 16,
  },
  closeQiblaButton: {
    backgroundColor: 'rgba(231, 76, 60, 0.2)',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  closeQiblaButtonText: {
    color: '#E74C3C',
    fontSize: 16,
    fontWeight: '600',
  },
  menuContainer: {
    padding: 16,
  },
  menuCard: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
  },
  menuCardGradient: {
    padding: 20,
  },
  menuCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuCardText: {
    flex: 1,
    marginLeft: 16,
  },
  menuCardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  menuCardSubtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.8,
  },
  aboutSection: {
    padding: 24,
    margin: 16,
    backgroundColor: '#1C1C1E',
    borderRadius: 16,
  },
  aboutTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  aboutText: {
    fontSize: 15,
    color: '#95A5A6',
    lineHeight: 24,
    textAlign: 'right',
  },
  dedication: {
    padding: 24,
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 32,
  },
  dedicationText: {
    fontSize: 14,
    color: '#2ECC71',
    textAlign: 'center',
    lineHeight: 22,
  },
  dedicationSubtext: {
    fontSize: 12,
    color: '#95A5A6',
    marginTop: 8,
    marginBottom: 16,
  },
  versionText: {
    fontSize: 11,
    color: '#95A5A6',
    marginTop: 8,
  },
});
