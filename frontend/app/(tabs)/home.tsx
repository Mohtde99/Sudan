import { useCallback, useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import axios from 'axios';

const { width } = Dimensions.get('window');
const cardWidth = (width - 48) / 2;
const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL;

interface FeatureCardProps {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  route: string;
  gradient: string[];
}

interface DailyHadith {
  id?: string;
  text: string;
  translation?: string;
  narrator: string;
  source: string;
  book?: string;
  number?: string;
}

function FeatureCard({ title, icon, route, gradient }: FeatureCardProps) {
  const router = useRouter();

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(route as any)}
      activeOpacity={0.8}
    >
      <LinearGradient colors={gradient} style={styles.cardGradient}>
        <Ionicons name={icon} size={40} color="#FFFFFF" />
        <Text style={styles.cardTitle}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

export default function HomeScreen() {
  const [hadith, setHadith] = useState<DailyHadith | null>(null);
  const [loadingHadith, setLoadingHadith] = useState(true);

  const fetchDailyHadith = useCallback(async () => {
    try {
      setLoadingHadith(true);
      const response = await axios.get(`${BACKEND_URL}/api/hadith/daily`);
      if (response.data) {
        setHadith(response.data);
      }
    } catch (error) {
      console.error('Hadith fetch error:', error);
    } finally {
      setLoadingHadith(false);
    }
  }, []);

  useEffect(() => {
    fetchDailyHadith(); 
  }, [fetchDailyHadith]);

  

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>السلام عليكم</Text>
            <Text style={styles.subGreeting}>مرحباً بك في تطبيق صدقة جارية</Text>
          </View>
        </View>

        {/* Daily Content Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>المحتوى اليومي</Text>
          <TouchableOpacity style={styles.dailyCard} activeOpacity={0.8}>
            <LinearGradient
              colors={['#8E44AD', '#9B59B6']}
              style={styles.dailyCardGradient}
            >
              <View style={styles.dailyCardHeader}>
                <Ionicons name="book-outline" size={28} color="#FFFFFF" />
                <Text style={styles.dailyCardTitle}>حديث اليوم</Text>
              </View>
              {loadingHadith ? (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator color="#FFFFFF" size="small" />
                  <Text style={styles.loadingText}>جاري التحميل...</Text>
                </View>
              ) : hadith ? (
                <>
                  <Text style={styles.dailyCardContent}>
                    {hadith.text}
                  </Text>
                  {hadith.translation ? (
                    <Text style={styles.dailyCardTranslation}>{hadith.translation}</Text>
                  ) : null}
                  <View style={styles.hadithMeta}>
                    <Text style={styles.hadithSource} numberOfLines={2}>
                      {hadith.source} • {hadith.narrator}
                    </Text>
                    {hadith.book && hadith.number ? (
                      <Text style={styles.hadithReference}>
                        {hadith.book.toUpperCase()} #{hadith.number}
                      </Text>
                    ) : null}
                  </View>
                  <TouchableOpacity style={styles.refreshButton} onPress={fetchDailyHadith} activeOpacity={0.8}>
                    <Ionicons name="reload" size={18} color="#FFFFFF" />
                    <Text style={styles.refreshText}>تحديث الحديث</Text>
                  </TouchableOpacity>
                </>
              ) : (
                <Text style={styles.dailyCardContent}>
                  فشل في تحميل الحديث
                </Text>
              )}
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Features Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>الأقسام الرئيسية</Text>
          <View style={styles.grid}>
            <FeatureCard
              title="القرآن الكريم"
              icon="book"
              route="/(tabs)/quran"
              gradient={['#27AE60', '#2ECC71']}
            />
            <FeatureCard
              title="مواقيت الصلاة"
              icon="time"
              route="/(tabs)/prayer"
              gradient={['#2980B9', '#3498DB']}
            />
            <FeatureCard
              title="الأذكار"
              icon="hand-left"
              route="/(tabs)/athkar"
              gradient={['#E67E22', '#F39C12']}
            />
            <FeatureCard
              title="المحاضرات"
              icon="headset"
              route="/lectures"
              gradient={['#C0392B', '#E74C3C']}
            />
            <FeatureCard
              title="اتجاه القبلة"
              icon="compass"
              route="/(tabs)/more"
              gradient={['#16A085', '#1ABC9C']}
            />
            <FeatureCard
              title="الإحصائيات"
              icon="stats-chart"
              route="/(tabs)/more"
              gradient={['#8E44AD', '#9B59B6']}
            />
          </View>
        </View>

        {/* Dedication Footer */}
        <View style={styles.dedication}>
          <Text style={styles.dedicationText}>
            صدقة جارية لروح مصطفى المهدي وفتح الرحمن مصطفى المهدي
          </Text>
          <Text style={styles.dedicationSubtext}>رحمهما الله</Text>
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
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  subGreeting: {
    fontSize: 16,
    color: '#95A5A6',
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  dailyCard: {
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
  },
  dailyCardGradient: {
    padding: 20,
    minHeight: 160,
  },
  dailyCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  dailyCardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: 12,
  },
  dailyCardContent: {
    fontSize: 16,
    color: '#FFFFFF',
    lineHeight: 26,
    opacity: 0.95,
    textAlign: 'right',
  },
  hadithMeta: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.2)',
  },
  hadithSource: {
    fontSize: 13,
    color: '#FFFFFF',
    opacity: 0.8,
    textAlign: 'right',
  },
  hadithReference: {
    fontSize: 12,
    color: '#D4AF37',
    marginTop: 4,
    textAlign: 'right',
  },
  dailyCardTranslation: {
    marginTop: 10,
    color: '#FFFFFF',
    opacity: 0.85,
    fontStyle: 'italic',
    textAlign: 'right',
  },
  refreshButton: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 14,
  },
  refreshText: {
    marginLeft: 8,
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },
  loadingText: {
    color: '#FFFFFF',
    marginLeft: 12,
    fontSize: 14,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: cardWidth,
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
  },
  cardGradient: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    height: 140,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 12,
    textAlign: 'center',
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
  },
});
