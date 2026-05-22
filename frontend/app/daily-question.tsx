import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import axios from 'axios';

const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL;

interface DailyQuestion {
  date: string;
  day_number: number;
  question: string;
  answer: string;
  category: string;
}

export default function DailyQuestionScreen() {
  const router = useRouter();
  const [question, setQuestion] = useState<DailyQuestion | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => { fetchQuestion(); }, []);

  const fetchQuestion = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${BACKEND_URL}/api/daily-question`);
      if (response.data) setQuestion(response.data);
    } catch (e) {
      console.error('Question fetch error:', e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.loadingContainer}><ActivityIndicator size="large" color="#D4AF37" /></View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <LinearGradient colors={['#8E44AD', '#5B2C6F']} style={styles.header}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={26} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.title}>السؤال اليومي</Text>
          <View style={{ width: 26 }} />
        </View>
        <Text style={styles.dateText}>{question?.date}</Text>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {question?.category && (
          <View style={styles.categoryBadge}>
            <Ionicons name="bookmark" size={14} color="#D4AF37" />
            <Text style={styles.categoryText}>{question.category}</Text>
          </View>
        )}

        <View style={styles.questionCard}>
          <View style={styles.questionIcon}><Text style={styles.questionMark}>؟</Text></View>
          <Text style={styles.questionLabel}>السؤال</Text>
          <Text style={styles.questionText}>{question?.question}</Text>
        </View>

        {!showAnswer ? (
          <TouchableOpacity style={styles.revealButton} onPress={() => setShowAnswer(true)} activeOpacity={0.85}>
            <LinearGradient colors={['#27AE60', '#2ECC71']} style={styles.revealGradient}>
              <Ionicons name="eye" size={22} color="#FFFFFF" />
              <Text style={styles.revealText}>اعرض الإجابة</Text>
            </LinearGradient>
          </TouchableOpacity>
        ) : (
          <View style={styles.answerCard}>
            <View style={styles.answerHeader}>
              <Ionicons name="checkmark-circle" size={24} color="#2ECC71" />
              <Text style={styles.answerLabel}>الإجابة</Text>
            </View>
            <Text style={styles.answerText}>{question?.answer}</Text>
          </View>
        )}

        <View style={styles.infoNote}>
          <Ionicons name="information-circle-outline" size={20} color="#95A5A6" />
          <Text style={styles.infoText}>سؤال جديد كل يوم. عُد غداً لتعلم المزيد!</Text>
        </View>

        <View style={styles.dedication}>
          <Text style={styles.dedicationText}>صدقة جارية لروح مصطفى المهدي وفتح الرحمن مصطفى المهدي</Text>
          <Text style={styles.dedicationSubtext}>رحمهما الله</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { padding: 16, paddingBottom: 20 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#FFFFFF' },
  dateText: { fontSize: 14, color: '#E8DAEF', textAlign: 'center' },
  content: { flex: 1, padding: 16 },
  categoryBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1C1C1E', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16, alignSelf: 'flex-end', gap: 6, marginBottom: 16, borderWidth: 1, borderColor: '#D4AF37' },
  categoryText: { color: '#D4AF37', fontSize: 13, fontWeight: '600' },
  questionCard: { backgroundColor: '#1C1C1E', borderRadius: 20, padding: 24, alignItems: 'center', marginBottom: 16, borderWidth: 2, borderColor: '#8E44AD' },
  questionIcon: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#8E44AD', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  questionMark: { fontSize: 36, fontWeight: 'bold', color: '#FFFFFF' },
  questionLabel: { fontSize: 14, color: '#95A5A6', marginBottom: 12 },
  questionText: { fontSize: 20, color: '#FFFFFF', textAlign: 'center', lineHeight: 32, fontWeight: '600' },
  revealButton: { borderRadius: 14, overflow: 'hidden', marginBottom: 16 },
  revealGradient: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, gap: 10 },
  revealText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  answerCard: { backgroundColor: '#1a2e1f', borderRadius: 16, padding: 20, borderWidth: 2, borderColor: '#2ECC71', marginBottom: 16 },
  answerHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  answerLabel: { fontSize: 16, fontWeight: 'bold', color: '#2ECC71' },
  answerText: { fontSize: 16, color: '#FFFFFF', lineHeight: 28, textAlign: 'right' },
  infoNote: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, backgroundColor: '#1C1C1E', borderRadius: 10, marginBottom: 16 },
  infoText: { color: '#95A5A6', fontSize: 13, flex: 1 },
  dedication: { padding: 20, alignItems: 'center', marginBottom: 32 },
  dedicationText: { fontSize: 13, color: '#2ECC71', textAlign: 'center', lineHeight: 22 },
  dedicationSubtext: { fontSize: 11, color: '#95A5A6', marginTop: 6 },
});
