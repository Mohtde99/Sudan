import { useCallback, useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, RefreshControl, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import axios from 'axios';

const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL;

interface Hadith {
  id?: string;
  text: string;
  translation?: string;
  narrator?: string;
  source?: string;
  book?: string;
  number?: string;
}

export default function HadithScreen() {
  const [hadith, setHadith] = useState<Hadith | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [historicalHadith, setHistoricalHadith] = useState<Hadith[]>([]);

  const fetchHadith = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${BACKEND_URL}/api/hadith/daily`);
      if (response.data) {
        setHadith(response.data);
        // Store in history
        setHistoricalHadith((prev) => {
          const updated = [response.data, ...prev];
          return updated.slice(0, 30); // Keep last 30
        });
      }
    } catch (error) {
      console.error('Hadith fetch error:', error);
      Alert.alert('خطأ', 'فشل في تحميل الحديث');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchHadith();
  }, [fetchHadith]);

  useEffect(() => {
    fetchHadith();
  }, [fetchHadith]);

  const HadithCard = ({ hadithData, isCurrent = false }: { hadithData: Hadith; isCurrent?: boolean }) => (
    <View style={[styles.hadithCard, isCurrent && styles.hadithCardCurrent]}>
      <LinearGradient
        colors={isCurrent ? ['#8E44AD', '#9B59B6'] : ['#1C1C1E', '#2C2C2E']}
        style={styles.hadithCardGradient}
      >
        {isCurrent && (
          <View style={styles.currentBadge}>
            <Text style={styles.currentBadgeText}>حديث اليوم</Text>
          </View>
        )}

        <View style={styles.hadithTextContainer}>
          <Text style={styles.hadithArabic}>{hadithData.text}</Text>
          {hadithData.translation && (
            <>
              <View style={styles.divider} />
              <Text style={styles.hadithTranslation}>{hadithData.translation}</Text>
            </>
          )}
        </View>

        <View style={styles.hadithMetaContainer}>
          {hadithData.narrator && (
            <View style={styles.metaItem}>
              <Ionicons name="person-outline" size={14} color="#D4AF37" />
              <Text style={styles.metaText}>{hadithData.narrator}</Text>
            </View>
          )}
          {hadithData.source && (
            <View style={styles.metaItem}>
              <Ionicons name="book-outline" size={14} color="#D4AF37" />
              <Text style={styles.metaText}>{hadithData.source}</Text>
            </View>
          )}
          {hadithData.book && (
            <View style={styles.metaItem}>
              <Ionicons name="layers-outline" size={14} color="#D4AF37" />
              <Text style={styles.metaText}>{hadithData.book}</Text>
            </View>
          )}
          {hadithData.number && (
            <View style={styles.metaItem}>
              <Ionicons name="pricetag-outline" size={14} color="#D4AF37" />
              <Text style={styles.metaText}>رقم {hadithData.number}</Text>
            </View>
          )}
        </View>
      </LinearGradient>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#8E44AD" />
          <Text style={styles.loadingText}>جاري تحميل الحديث الشريف...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <LinearGradient colors={['#8E44AD', '#6C3483']} style={styles.header}>
        <Text style={styles.title}>الحديث الشريف</Text>
        <Text style={styles.subtitle}>استمع وتعلم من أحاديث النبي الكريم</Text>
      </LinearGradient>

      {/* Content */}
      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={styles.contentContainer}
      >
        {/* Daily Hadith */}
        {hadith && (
          <View>
            <Text style={styles.sectionTitle}>حديث اليوم</Text>
            <HadithCard hadithData={hadith} isCurrent={true} />
          </View>
        )}

        {/* Historical Hadith */}
        {historicalHadith.length > 0 && (
          <View>
            <Text style={styles.sectionTitle}>الأحاديث السابقة</Text>
            {historicalHadith.slice(1, 10).map((h, index) => (
              <HadithCard key={index} hadithData={h} isCurrent={false} />
            ))}
          </View>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            قال النبي صلى الله عليه وسلم:{'\n'}
            "الدال على الخير كفاعله"
          </Text>
          <Text style={styles.footerSubtext}>رواه الترمذي والنسائي</Text>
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
    padding: 24,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#E8D5E8',
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 16,
    marginTop: 16,
  },
  hadithCard: {
    marginBottom: 16,
    borderRadius: 14,
    overflow: 'hidden',
  },
  hadithCardGradient: {
    padding: 16,
  },
  hadithCardCurrent: {
    borderWidth: 2,
    borderColor: '#D4AF37',
  },
  currentBadge: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  currentBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#000000',
  },
  hadithTextContainer: {
    marginBottom: 16,
  },
  hadithArabic: {
    fontSize: 16,
    color: '#FFFFFF',
    lineHeight: 28,
    textAlign: 'right',
    fontWeight: '500',
    marginBottom: 12,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginVertical: 12,
  },
  hadithTranslation: {
    fontSize: 14,
    color: '#E8E8E8',
    lineHeight: 22,
    textAlign: 'right',
    fontStyle: 'italic',
  },
  hadithMetaContainer: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    paddingTop: 12,
    gap: 8,
  },
  metaItem: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 8,
  },
  metaText: {
    fontSize: 12,
    color: '#D4AF37',
  },
  footer: {
    padding: 24,
    alignItems: 'center',
    marginTop: 20,
    backgroundColor: '#1C1C1E',
    borderRadius: 14,
  },
  footerText: {
    fontSize: 14,
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 8,
  },
  footerSubtext: {
    fontSize: 12,
    color: '#D4AF37',
  },
});
