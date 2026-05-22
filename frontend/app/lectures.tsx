import { useCallback, useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Audio } from 'expo-av';
import axios from 'axios';

const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL;

interface Lecture {
  id: string;
  title: string;
  scholar: string;
  category: string;
  duration: string;
  audio_url: string;
  description: string;
}

export default function LecturesScreen() {
  const router = useRouter();
  const [lectures, setLectures] = useState<Lecture[]>([]);
  const [categories, setCategories] = useState<string[]>(['الكل']);
  const [selectedCategory, setSelectedCategory] = useState('الكل');
  const [loading, setLoading] = useState(true);
  const soundRef = useRef<Audio.Sound | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);

  const cleanupAudio = useCallback(async () => {
    try {
      if (soundRef.current) {
        await soundRef.current.stopAsync();
        await soundRef.current.unloadAsync();
        soundRef.current.setOnPlaybackStatusUpdate(null);
      }
    } catch {}
    soundRef.current = null;
    setPlayingId(null);
  }, []);

  const fetchLectures = useCallback(async (category: string) => {
    try {
      setLoading(true);
      const url = category === 'الكل'
        ? `${BACKEND_URL}/api/lectures`
        : `${BACKEND_URL}/api/lectures?category=${encodeURIComponent(category)}`;
      const response = await axios.get(url);
      if (response.data) {
        setLectures(response.data.lectures || []);
        if (response.data.categories) setCategories(response.data.categories);
      }
    } catch (e) {
      console.error('Lectures fetch error:', e);
      Alert.alert('خطأ', 'فشل في تحميل المحاضرات');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      interruptionModeIOS: Audio.INTERRUPTION_MODE_IOS_DO_NOT_MIX,
      playsInSilentModeIOS: true,
      shouldDuckAndroid: true,
      interruptionModeAndroid: Audio.INTERRUPTION_MODE_ANDROID_DO_NOT_MIX,
      shouldPlayThroughEarpieceAndroid: false,
      staysActiveInBackground: false,
    });
  }, []);

  useEffect(() => {
    fetchLectures(selectedCategory);
    return () => {
      cleanupAudio();
    };
  }, [selectedCategory, fetchLectures, cleanupAudio]);

  const togglePlay = async (lecture: Lecture) => {
    try {
      if (playingId === lecture.id) {
        await cleanupAudio();
        return;
      }

      await cleanupAudio();
      const { sound } = await Audio.Sound.createAsync(
        { uri: lecture.audio_url },
        { shouldPlay: true, progressUpdateIntervalMillis: 500 }
      );

      soundRef.current = sound;
      sound.setOnPlaybackStatusUpdate(async (status) => {
        if (status?.didJustFinish) {
          await cleanupAudio();
        }
      });

      setPlayingId(lecture.id);
    } catch (error) {
      console.error('Lecture playback error:', error);
      Alert.alert('تنبيه', 'هذه المحاضرة غير متوفرة للتشغيل حالياً');
      await cleanupAudio();
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <LinearGradient colors={['#C0392B', '#922B21']} style={styles.header}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={26} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.title}>المحاضرات الإسلامية</Text>
          <View style={{ width: 26 }} />
        </View>
        <Text style={styles.subtitle}>استمع لأفضل المحاضرات لكبار العلماء</Text>
      </LinearGradient>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll} contentContainerStyle={styles.categoriesContent}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.categoryChip, selectedCategory === cat && styles.categoryChipActive]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text style={[styles.categoryText, selectedCategory === cat && styles.categoryTextActive]}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#E74C3C" />
          <Text style={styles.loadingText}>جاري التحميل...</Text>
        </View>
      ) : (
        <ScrollView style={styles.lecturesList} showsVerticalScrollIndicator={false}>
          {lectures.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Ionicons name="musical-notes-outline" size={64} color="#95A5A6" />
              <Text style={styles.emptyText}>لا توجد محاضرات في هذا التصنيف</Text>
            </View>
          ) : (
            lectures.map((lecture) => {
              const isPlaying = playingId === lecture.id;
              return (
                <TouchableOpacity
                  key={lecture.id}
                  style={[styles.lectureCard, isPlaying && styles.lectureCardPlaying]}
                  onPress={() => togglePlay(lecture)}
                  activeOpacity={0.8}
                >
                  <View style={[styles.playIconWrapper, isPlaying && styles.playIconWrapperActive]}>
                    <Ionicons name={isPlaying ? 'pause' : 'play'} size={28} color="#FFFFFF" />
                  </View>
                  <View style={styles.lectureInfo}>
                    <Text style={styles.lectureTitle}>{lecture.title}</Text>
                    <Text style={styles.lectureScholar}>{lecture.scholar}</Text>
                    <View style={styles.lectureMeta}>
                      <View style={styles.metaItem}>
                        <Ionicons name="pricetag-outline" size={12} color="#95A5A6" />
                        <Text style={styles.metaText}>{lecture.category}</Text>
                      </View>
                      <View style={styles.metaItem}>
                        <Ionicons name="time-outline" size={12} color="#95A5A6" />
                        <Text style={styles.metaText}>{lecture.duration}</Text>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })
          )}
          <View style={styles.dedication}>
            <Text style={styles.dedicationText}>صدقة جارية لروح مصطفى المهدي وفتح الرحمن مصطفى المهدي</Text>
            <Text style={styles.dedicationSubtext}>رحمهما الله</Text>
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  header: { padding: 16, paddingBottom: 20 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#FFFFFF' },
  subtitle: { fontSize: 14, color: '#FFE4E1', textAlign: 'center' },
  categoriesScroll: { maxHeight: 60 },
  categoriesContent: { paddingHorizontal: 12, paddingVertical: 12, flexDirection: 'row-reverse' },
  categoryChip: { paddingHorizontal: 16, paddingVertical: 8, backgroundColor: '#1C1C1E', borderRadius: 20, marginHorizontal: 4, borderWidth: 1, borderColor: '#2C2C2E' },
  categoryChipActive: { backgroundColor: '#E74C3C', borderColor: '#E74C3C' },
  categoryText: { color: '#95A5A6', fontSize: 13, fontWeight: '600' },
  categoryTextActive: { color: '#FFFFFF' },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { marginTop: 12, color: '#95A5A6', fontSize: 14 },
  lecturesList: { flex: 1, paddingHorizontal: 16 },
  emptyContainer: { alignItems: 'center', paddingVertical: 60 },
  emptyText: { color: '#95A5A6', fontSize: 14, marginTop: 12 },
  lectureCard: { flexDirection: 'row', backgroundColor: '#1C1C1E', borderRadius: 14, padding: 14, marginBottom: 12, alignItems: 'center', borderWidth: 1, borderColor: '#2C2C2E' },
  lectureCardPlaying: { borderColor: '#E74C3C', backgroundColor: '#2a1815' },
  playIconWrapper: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#3498DB', alignItems: 'center', justifyContent: 'center', marginLeft: 14 },
  playIconWrapperActive: { backgroundColor: '#E74C3C' },
  lectureInfo: { flex: 1 },
  lectureTitle: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4, textAlign: 'right' },
  lectureScholar: { fontSize: 13, color: '#D4AF37', marginBottom: 6, textAlign: 'right' },
  lectureMeta: { flexDirection: 'row-reverse', gap: 12 },
  metaItem: { flexDirection: 'row-reverse', alignItems: 'center', gap: 4 },
  metaText: { color: '#95A5A6', fontSize: 11 },
  dedication: { padding: 20, alignItems: 'center', marginTop: 16, marginBottom: 32 },
  dedicationText: { fontSize: 13, color: '#2ECC71', textAlign: 'center', lineHeight: 22 },
  dedicationSubtext: { fontSize: 11, color: '#95A5A6', marginTop: 6 },
});
