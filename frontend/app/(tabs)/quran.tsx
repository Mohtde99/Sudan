import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import axios from 'axios';

const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL;

interface Surah {
  number: number;
  name: string;
  englishName: string;
  numberOfAyahs: number;
  revelationType: string;
}

export default function QuranScreen() {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [filteredSurahs, setFilteredSurahs] = useState<Surah[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchSurahs();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const filtered = surahs.filter(
        (surah) =>
          surah.name.includes(searchQuery) ||
          surah.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          surah.number.toString().includes(searchQuery)
      );
      setFilteredSurahs(filtered);
    } else {
      setFilteredSurahs(surahs);
    }
  }, [searchQuery, surahs]);

  const fetchSurahs = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${BACKEND_URL}/api/quran/surahs`);
      if (response.data && response.data.data) {
        setSurahs(response.data.data);
        setFilteredSurahs(response.data.data);
      }
    } catch (error) {
      console.error('Quran fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  const SurahCard = ({ surah }: { surah: Surah }) => {
    const router = useRouter();
    return (
      <TouchableOpacity
        style={styles.surahCard}
        activeOpacity={0.8}
        onPress={() => router.push(`/surah/${surah.number}` as any)}
      >
        <View style={styles.surahNumber}>
          <Text style={styles.surahNumberText}>{surah.number}</Text>
        </View>
        <View style={styles.surahInfo}>
          <Text style={styles.surahNameArabic}>{surah.name}</Text>
          <Text style={styles.surahNameEnglish}>{surah.englishName}</Text>
          <Text style={styles.surahMeta}>
            {surah.revelationType === 'Meccan' ? 'مكية' : 'مدنية'} • {surah.numberOfAyahs} آية
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={24} color="#95A5A6" />
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2ECC71" />
          <Text style={styles.loadingText}>جاري تحميل القرآن الكريم...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <LinearGradient
        colors={['#1a472a', '#0d2818']}
        style={styles.header}
      >
        <Text style={styles.title}>القرآن الكريم</Text>
        <Text style={styles.subtitle}>114 سورة</Text>
      </LinearGradient>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#95A5A6" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="ابحث عن سورة..."
          placeholderTextColor="#95A5A6"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={20} color="#95A5A6" />
          </TouchableOpacity>
        )}
      </View>

      {/* Surahs List */}
      <ScrollView style={styles.surahsList} showsVerticalScrollIndicator={false}>
        {filteredSurahs.map((surah) => (
          <SurahCard key={surah.number} surah={surah} />
        ))}
        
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
    paddingTop: 16,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#95A5A6',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C1C1E',
    margin: 16,
    marginTop: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#FFFFFF',
  },
  surahsList: {
    flex: 1,
  },
  surahCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C1C1E',
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 16,
    borderRadius: 16,
  },
  surahNumber: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#2ECC71',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  surahNumberText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  surahInfo: {
    flex: 1,
  },
  surahNameArabic: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  surahNameEnglish: {
    fontSize: 14,
    color: '#95A5A6',
    marginBottom: 4,
  },
  surahMeta: {
    fontSize: 12,
    color: '#95A5A6',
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
