import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { createAudioPlayer, AudioPlayer } from 'expo-audio';
import axios from 'axios';

const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL;

interface Ayah {
  number: number;
  text: string;
  numberInSurah: number;
  audio?: string;
}

interface SurahData {
  name: string;
  englishName: string;
  englishNameTranslation: string;
  revelationType: string;
  numberOfAyahs: number;
  ayahs: Ayah[];
}

export default function SurahReader() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [surahData, setSurahData] = useState<SurahData | null>(null);
  const [audioAyahs, setAudioAyahs] = useState<Ayah[]>([]);
  const [loading, setLoading] = useState(true);
  const [fontSize, setFontSize] = useState(24);
  const [player, setPlayer] = useState<AudioPlayer | null>(null);
  const [playingAyah, setPlayingAyah] = useState<number | null>(null);

  useEffect(() => {
    fetchSurah();
    return () => {
      if (player) {
        try {
          player.remove();
        } catch {}
      }
    };
  }, [id]);

  const fetchSurah = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${BACKEND_URL}/api/quran/surah/${id}`);
      if (response.data) {
        setSurahData(response.data.arabic?.data);
        setAudioAyahs(response.data.audio?.data?.ayahs || []);
      }
    } catch (error) {
      console.error('Surah fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  const playAyah = async (ayahNumber: number, audioUrl: string) => {
    try {
      if (player) {
        try {
          player.remove();
        } catch {}
      }

      if (playingAyah === ayahNumber) {
        setPlayingAyah(null);
        setPlayer(null);
        return;
      }

      const newPlayer = createAudioPlayer({ uri: audioUrl });
      newPlayer.play();

      // Listen to playback status to clear playing state on finish
      newPlayer.addListener('playbackStatusUpdate', (status: any) => {
        if (status?.didJustFinish) {
          setPlayingAyah(null);
        }
      });

      setPlayer(newPlayer);
      setPlayingAyah(ayahNumber);
    } catch (error) {
      console.error('Audio playback error:', error);
    }
  };

  const increaseFontSize = () => setFontSize((prev) => Math.min(prev + 2, 40));
  const decreaseFontSize = () => setFontSize((prev) => Math.max(prev - 2, 18));

  if (loading) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2ECC71" />
          <Text style={styles.loadingText}>جاري تحميل السورة...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <LinearGradient colors={['#1a472a', '#0d2818']} style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={28} color="#FFFFFF" />
          </TouchableOpacity>
          <View style={styles.fontControls}>
            <TouchableOpacity onPress={decreaseFontSize} style={styles.fontButton}>
              <Ionicons name="remove" size={20} color="#FFFFFF" />
            </TouchableOpacity>
            <Text style={styles.fontSize}>{fontSize}</Text>
            <TouchableOpacity onPress={increaseFontSize} style={styles.fontButton}>
              <Ionicons name="add" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
        {surahData && (
          <View style={styles.surahHeader}>
            <Text style={styles.surahName}>{surahData.name}</Text>
            <Text style={styles.surahNameEnglish}>{surahData.englishName}</Text>
            <Text style={styles.surahMeta}>
              {surahData.revelationType === 'Meccan' ? 'مكية' : 'مدنية'} • {surahData.numberOfAyahs} آية
            </Text>
          </View>
        )}
      </LinearGradient>

      {/* Bismillah */}
      {surahData && parseInt(id || '0') !== 1 && parseInt(id || '0') !== 9 && (
        <View style={styles.bismillahContainer}>
          <Text style={styles.bismillah}>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</Text>
        </View>
      )}

      {/* Ayahs */}
      <ScrollView style={styles.ayahsList} showsVerticalScrollIndicator={false}>
        {surahData?.ayahs.map((ayah, index) => {
          const audioAyah = audioAyahs[index];
          const isPlaying = playingAyah === ayah.numberInSurah;

          return (
            <View key={ayah.number} style={styles.ayahCard}>
              <View style={styles.ayahHeader}>
                <View style={styles.ayahNumber}>
                  <Text style={styles.ayahNumberText}>{ayah.numberInSurah}</Text>
                </View>
                {audioAyah?.audio && (
                  <TouchableOpacity
                    style={[styles.playButton, isPlaying && styles.playButtonActive]}
                    onPress={() => playAyah(ayah.numberInSurah, audioAyah.audio!)}
                  >
                    <Ionicons
                      name={isPlaying ? 'pause' : 'play'}
                      size={20}
                      color="#FFFFFF"
                    />
                  </TouchableOpacity>
                )}
              </View>
              <Text style={[styles.ayahText, { fontSize }]}>{ayah.text}</Text>
            </View>
          );
        })}

        {/* Dedication */}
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
    padding: 16,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  fontControls: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    paddingHorizontal: 8,
  },
  fontButton: {
    padding: 6,
  },
  fontSize: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginHorizontal: 8,
  },
  surahHeader: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  surahName: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  surahNameEnglish: {
    fontSize: 18,
    color: '#2ECC71',
    marginBottom: 8,
  },
  surahMeta: {
    fontSize: 14,
    color: '#95A5A6',
  },
  bismillahContainer: {
    padding: 24,
    alignItems: 'center',
    backgroundColor: '#1C1C1E',
    margin: 16,
    borderRadius: 16,
  },
  bismillah: {
    fontSize: 28,
    color: '#2ECC71',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  ayahsList: {
    flex: 1,
  },
  ayahCard: {
    backgroundColor: '#1C1C1E',
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 16,
    borderRadius: 16,
  },
  ayahHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  ayahNumber: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#2ECC71',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ayahNumberText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  playButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#3498DB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButtonActive: {
    backgroundColor: '#E74C3C',
  },
  ayahText: {
    color: '#FFFFFF',
    lineHeight: 48,
    textAlign: 'right',
    writingDirection: 'rtl',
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
