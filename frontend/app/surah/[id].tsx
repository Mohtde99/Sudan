import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Dimensions, FlatList, View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Image } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Audio } from 'expo-av';
import axios from 'axios';

const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL;
const PAGE_IMAGE_BASE = 'https://cdn.islamic.network/quran/images/1280';

const getPageImageUrl = (page: number) => `${PAGE_IMAGE_BASE}/${page}.jpg`;

interface Ayah {
  number: number;
  text: string;
  numberInSurah: number;
  audio?: string;
  page?: number;
}

interface SurahData {
  name: string;
  englishName: string;
  englishNameTranslation: string;
  revelationType: string;
  numberOfAyahs: number;
  ayahs: Ayah[];
}

type Page = {
  pageNumber: number;
  ayahs: (Ayah & { ayahIndex: number })[];
};

// Convert number to Arabic numerals (Eastern Arabic-Indic digits)
const toArabicNumeral = (num: number): string => {
  const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return num.toString().split('').map(d => arabicDigits[parseInt(d)]).join('');
};

export default function SurahReader() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [surahData, setSurahData] = useState<SurahData | null>(null);
  const [audioAyahs, setAudioAyahs] = useState<Ayah[]>([]);
  const [loading, setLoading] = useState(true);
  const [fontSize, setFontSize] = useState(28);
  const [imageLoadFailures, setImageLoadFailures] = useState<Record<number, boolean>>({});
  const soundRef = useRef<Audio.Sound | null>(null);
  const [playingFull, setPlayingFull] = useState(false);
  const [currentAyahIdx, setCurrentAyahIdx] = useState(0);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const flatListRef = useRef<FlatList<Page> | null>(null);

  const surahNum = parseInt(id || '1');

  const fetchSurah = useCallback(async () => {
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
  }, [id]);

  useEffect(() => {
    fetchSurah();
    return () => {
      try {
        playerRef.current?.pause?.();
        playerRef.current?.remove?.();
      } catch {}
      playerRef.current = null;
    };
  }, [fetchSurah]);

  const pageData = useMemo<Page[]>(() => {
    if (!surahData) return [];
    const pagesMap = new Map<number, (Ayah & { ayahIndex: number })[]>();

    surahData.ayahs.forEach((ayah, index) => {
      const pageNumber = ayah.page ?? 1;
      const pageAyahs = pagesMap.get(pageNumber) ?? [];
      pageAyahs.push({ ...ayah, ayahIndex: index });
      pagesMap.set(pageNumber, pageAyahs);
    });

    return Array.from(pagesMap.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([pageNumber, ayahs]) => ({ pageNumber, ayahs }));
  }, [surahData]);

  useEffect(() => {
    if (pageData.length > 0) {
      setCurrentPageIndex(0);
      flatListRef.current?.scrollToIndex({ index: 0, animated: false });
    }
  }, [pageData.length]);

  const stopPlayback = async () => {
    try {
      if (soundRef.current) {
        await soundRef.current.stopAsync();
        await soundRef.current.unloadAsync();
        soundRef.current.setOnPlaybackStatusUpdate(null);
      }
    } catch {}
    soundRef.current = null;
  };

  const playFullSurah = async () => {
    try {
      if (playingFull) {
        await stopPlayback();
        setPlayingFull(false);
        return;
      }

      if (audioAyahs.length === 0) return;

      const startIdx = 0;
      setCurrentAyahIdx(startIdx);
      setPlayingFull(true);
      await playAyahByIndex(startIdx);
    } catch (error) {
      console.error('Play error:', error);
      setPlayingFull(false);
    }
  };

  const playAyahByIndex = async (idx: number) => {
    if (idx >= audioAyahs.length) {
      setPlayingFull(false);
      return;
    }

    await stopPlayback();

    const audioUrl = audioAyahs[idx]?.audio;
    if (!audioUrl) {
      setPlayingFull(false);
      return;
    }

    try {
      const { sound } = await Audio.Sound.createAsync(
        { uri: audioUrl },
        { shouldPlay: true, staysActiveInBackground: false, shouldPlayThroughEarpieceAndroid: false }
      );

      soundRef.current = sound;
      sound.setOnPlaybackStatusUpdate(async (status) => {
        if (status?.didJustFinish) {
          const next = idx + 1;
          if (next < audioAyahs.length) {
            setCurrentAyahIdx(next);
            await playAyahByIndex(next);
          } else {
            await stopPlayback();
            setPlayingFull(false);
          }
        }
      });
    } catch (error) {
      console.error('Audio play failed:', error);
      setPlayingFull(false);
    }
  };

  const increaseFontSize = () => setFontSize((prev) => Math.min(prev + 2, 44));
  const decreaseFontSize = () => setFontSize((prev) => Math.max(prev - 2, 20));

  const totalPages = pageData.length;
  const currentPageNumber = pageData[currentPageIndex]?.pageNumber ?? 1;

  const onMomentumScrollEnd = useCallback(
    (event: any) => {
      const index = Math.round(event.nativeEvent.contentOffset.x / Dimensions.get('window').width);
      if (index !== currentPageIndex) {
        setCurrentPageIndex(index);
      }
    },
    [currentPageIndex]
  );

  const handlePageNavigation = (newIndex: number) => {
    const nextIndex = Math.max(0, Math.min(newIndex, totalPages - 1));
    setCurrentPageIndex(nextIndex);
    flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#D4AF37" />
          <Text style={styles.loadingText}>جاري تحميل السورة...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <LinearGradient colors={['#0d2818', '#1a472a']} style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
            <Ionicons name="arrow-back" size={26} color="#FFFFFF" />
          </TouchableOpacity>
          
          <View style={styles.headerCenter}>
            <Text style={styles.surahNameHeader}>{surahData?.name || ''}</Text>
            <Text style={styles.surahMetaHeader}>
              {surahData?.revelationType === 'Meccan' ? 'مكية' : 'مدنية'} • {toArabicNumeral(surahData?.numberOfAyahs || 0)} آية
            </Text>
          </View>

          <View style={styles.fontControls}>
            <TouchableOpacity onPress={decreaseFontSize} style={styles.fontButton}>
              <Ionicons name="remove" size={18} color="#FFFFFF" />
            </TouchableOpacity>
            <TouchableOpacity onPress={increaseFontSize} style={styles.fontButton}>
              <Ionicons name="add" size={18} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Audio Controls */}
        <TouchableOpacity
          style={styles.playFullButton}
          onPress={playFullSurah}
          activeOpacity={0.85}
        >
          <Ionicons
            name={playingFull ? 'pause-circle' : 'play-circle'}
            size={28}
            color="#D4AF37"
          />
          <Text style={styles.playFullText}>
            {playingFull ? 'إيقاف التلاوة' : 'تشغيل السورة كاملة'}
          </Text>
          <Text style={styles.reciterText}>مشاري العفاسي</Text>
        </TouchableOpacity>
      </LinearGradient>

      <View style={styles.mushafContainer}>
        <View style={styles.pageNavigationBar}>
          <TouchableOpacity onPress={() => handlePageNavigation(currentPageIndex - 1)} style={styles.pageNavButton}>
            <Ionicons name="chevron-back" size={22} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.pageNavigationText}>
            صفحة {toArabicNumeral(currentPageNumber)} من {toArabicNumeral(totalPages)}
          </Text>
          <TouchableOpacity onPress={() => handlePageNavigation(currentPageIndex + 1)} style={styles.pageNavButton}>
            <Ionicons name="chevron-forward" size={22} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <FlatList
          ref={flatListRef}
          data={pageData}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={onMomentumScrollEnd}
          keyExtractor={(item) => item.pageNumber.toString()}
          renderItem={({ item }) => (
            <View style={[styles.mushafPage, { width: Dimensions.get('window').width }]}> 
              <View style={styles.pageImageWrapper}>
                <Image
                  source={{ uri: getPageImageUrl(item.pageNumber) }}
                  style={styles.pageImage}
                  contentFit="contain"
                  transition={200}
                  onError={() => setImageLoadFailures((prev) => ({ ...prev, [item.pageNumber]: true }))}
                />
                <View style={styles.pageOverlay}>
                  <Text style={styles.pageOverlayText}>
                    صفحة {toArabicNumeral(item.pageNumber)}
                  </Text>
                </View>
              </View>

              {imageLoadFailures[item.pageNumber] && (
                <View style={styles.pageFallback}>
                  <Text style={styles.fallbackTitle}>تعذر تحميل صورة الصفحة. نص الآيات يظهر أدناه:</Text>
                  <Text style={[styles.mushafText, { fontSize, lineHeight: fontSize * 2.1 }]}> 
                    {item.ayahs.map((ayah) => (
                      <Text key={ayah.ayahIndex}>
                        <Text style={ayah.ayahIndex === currentAyahIdx && playingFull ? styles.playingAyah : null}>
                          {ayah.text}
                        </Text>
                        <Text style={styles.ayahMarker}>
                          {' '}﴿{toArabicNumeral(ayah.numberInSurah)}﴾{' '}
                        </Text>
                      </Text>
                    ))}
                  </Text>
                </View>
              )}

              <View style={styles.pageFooter}>
                <Text style={styles.pageFooterText}>الصفحة {toArabicNumeral(item.pageNumber)}</Text>
              </View>
            </View>
          )}
        />


        {/* Dedication */}
        <View style={styles.dedication}>
          <Text style={styles.dedicationText}>
            صدقة جارية لروح مصطفى المهدي وفتح الرحمن مصطفى المهدي
          </Text>
          <Text style={styles.dedicationSubtext}>رحمهما الله</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1410',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#D4AF37',
  },
  header: {
    paddingTop: 12,
    paddingBottom: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 2,
    borderBottomColor: '#D4AF37',
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerButton: {
    padding: 6,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  surahNameHeader: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  surahMetaHeader: {
    fontSize: 13,
    color: '#D4AF37',
  },
  fontControls: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
  },
  fontButton: {
    padding: 6,
    paddingHorizontal: 8,
  },
  playFullButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
  },
  playFullText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 10,
    flex: 1,
  },
  reciterText: {
    color: '#D4AF37',
    fontSize: 12,
  },
  pageNavigationBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#0d2818',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  pageNavButton: {
    padding: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 12,
  },
  pageNavigationText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  pageFooter: {
    marginTop: 18,
    alignItems: 'center',
  },
  pageFooterText: {
    color: '#5C3317',
    fontWeight: '700',
    fontSize: 14,
  },
  pageImageWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FBF8EE',
  },
  pageImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#FBF8EE',
  },
  pageOverlay: {
    position: 'absolute',
    bottom: 18,
    right: 18,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  pageOverlayText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  pageFallback: {
    marginTop: 20,
    paddingHorizontal: 16,
    paddingVertical: 18,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#D7C19D',
  },
  fallbackTitle: {
    color: '#5C3317',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  mushafContainer: {
    flex: 1,
    backgroundColor: '#FBF8EE', // Mushaf cream color
  },
  surahFrame: {
    margin: 16,
    padding: 16,
    backgroundColor: '#F5EAD1',
    borderWidth: 3,
    borderColor: '#8B6914',
    borderRadius: 8,
  },
  surahFrameInner: {
    borderWidth: 1,
    borderColor: '#8B6914',
    padding: 12,
    alignItems: 'center',
    borderStyle: 'dashed',
  },
  surahFrameTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#5C3317',
    marginBottom: 8,
  },
  surahFrameDivider: {
    width: 80,
    height: 1,
    backgroundColor: '#8B6914',
    marginVertical: 8,
  },
  surahFrameSubtitle: {
    fontSize: 18,
    color: '#5C3317',
  },
  bismillah: {
    color: '#5C3317',
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 16,
    paddingHorizontal: 16,
  },
  mushafPage: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  mushafText: {
    color: '#1a1410',
    textAlign: 'justify',
    writingDirection: 'rtl',
  },
  playingAyah: {
    backgroundColor: '#FFE4B5',
    color: '#5C3317',
  },
  ayahMarker: {
    color: '#8B6914',
    fontSize: 22,
    fontWeight: 'bold',
  },
  sadaqaContainer: {
    alignItems: 'center',
    marginVertical: 24,
    paddingHorizontal: 16,
  },
  sadaqa: {
    fontSize: 22,
    color: '#5C3317',
    fontWeight: 'bold',
  },
  dedication: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#F5EAD1',
    margin: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#8B6914',
  },
  dedicationText: {
    fontSize: 14,
    color: '#5C3317',
    textAlign: 'center',
    lineHeight: 22,
    fontWeight: '600',
  },
  dedicationSubtext: {
    fontSize: 12,
    color: '#8B6914',
    marginTop: 6,
  },
});
