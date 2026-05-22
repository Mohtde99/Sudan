import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';

interface Dhikr {
  text: string;
  count: number;
  translation: string;
}

const morningAthkar: Dhikr[] = [
  {
    text: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ',
    count: 1,
    translation: 'We have entered morning and the dominion belongs to Allah',
  },
  {
    text: 'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ',
    count: 1,
    translation: 'O Allah, by You we enter the morning and by You we enter the evening',
  },
  {
    text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    count: 100,
    translation: 'Glory be to Allah and praise Him',
  },
];

const eveningAthkar: Dhikr[] = [
  {
    text: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ',
    count: 1,
    translation: 'We have entered evening and the dominion belongs to Allah',
  },
  {
    text: 'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ',
    count: 1,
    translation: 'O Allah, by You we enter the evening and by You we enter the morning',
  },
  {
    text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    count: 100,
    translation: 'Glory be to Allah and praise Him',
  },
];

export default function AthkarScreen() {
  const [activeTab, setActiveTab] = useState<'morning' | 'evening' | 'tasbih'>('tasbih');
  const [tasbihCount, setTasbihCount] = useState(0);
  const [dhikrProgress, setDhikrProgress] = useState<Record<number, number>>({});

  const handleTasbihPress = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setTasbihCount(prev => prev + 1);
  };

  const handleDhikrPress = async (index: number, totalCount: number) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const current = dhikrProgress[index] || 0;
    
    if (current < totalCount) {
      setDhikrProgress(prev => ({
        ...prev,
        [index]: current + 1,
      }));
      
      // Celebrate completion
      if (current + 1 === totalCount) {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    }
  };

  const resetTasbih = () => {
    setTasbihCount(0);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  };

  const resetDhikr = () => {
    setDhikrProgress({});
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  };

  const DhikrCard = ({ dhikr, index }: { dhikr: Dhikr; index: number }) => {
    const currentCount = dhikrProgress[index] || 0;
    const isComplete = currentCount >= dhikr.count;

    return (
      <TouchableOpacity
        style={[styles.dhikrCard, isComplete && styles.dhikrCardComplete]}
        onPress={() => handleDhikrPress(index, dhikr.count)}
        activeOpacity={0.8}
        disabled={isComplete}
      >
        <View style={styles.dhikrHeader}>
          <View style={styles.dhikrCounter}>
            <Text style={styles.dhikrCountText}>
              {currentCount}/{dhikr.count}
            </Text>
            {isComplete && (
              <Ionicons name="checkmark-circle" size={24} color="#2ECC71" style={{ marginLeft: 8 }} />
            )}
          </View>
        </View>
        <Text style={styles.dhikrText}>{dhikr.text}</Text>
        <Text style={styles.dhikrTranslation}>{dhikr.translation}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>الأذكار والتسبيح</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'morning' && styles.activeTab]}
          onPress={() => setActiveTab('morning')}
        >
          <Text style={[styles.tabText, activeTab === 'morning' && styles.activeTabText]}>
            أذكار الصباح
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'evening' && styles.activeTab]}
          onPress={() => setActiveTab('evening')}
        >
          <Text style={[styles.tabText, activeTab === 'evening' && styles.activeTabText]}>
            أذكار المساء
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'tasbih' && styles.activeTab]}
          onPress={() => setActiveTab('tasbih')}
        >
          <Text style={[styles.tabText, activeTab === 'tasbih' && styles.activeTabText]}>
            التسبيح
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      {activeTab === 'tasbih' ? (
        <View style={styles.tasbihContainer}>
          <LinearGradient
            colors={['#1a472a', '#0d2818']}
            style={styles.tasbihGradient}
          >
            <Text style={styles.tasbihLabel}>عدد التسبيحات</Text>
            <Text style={styles.tasbihCount}>{tasbihCount}</Text>
            
            <Pressable
              style={styles.tasbihButton}
              onPress={handleTasbihPress}
            >
              <LinearGradient
                colors={['#27AE60', '#2ECC71']}
                style={styles.tasbihButtonGradient}
              >
                <Ionicons name="hand-left" size={64} color="#FFFFFF" />
                <Text style={styles.tasbihButtonText}>سبّح</Text>
              </LinearGradient>
            </Pressable>

            <View style={styles.tasbihActions}>
              <TouchableOpacity
                style={styles.resetButton}
                onPress={resetTasbih}
              >
                <Ionicons name="refresh" size={20} color="#E74C3C" />
                <Text style={styles.resetButtonText}>إعادة تعيين</Text>
              </TouchableOpacity>
            </View>

            {/* Quick Counts */}
            <View style={styles.quickCounts}>
              <View style={styles.quickCountItem}>
                <Text style={styles.quickCountLabel}>سبحان الله</Text>
                <Text style={styles.quickCountValue}>33</Text>
              </View>
              <View style={styles.quickCountItem}>
                <Text style={styles.quickCountLabel}>الحمد لله</Text>
                <Text style={styles.quickCountValue}>33</Text>
              </View>
              <View style={styles.quickCountItem}>
                <Text style={styles.quickCountLabel}>الله أكبر</Text>
                <Text style={styles.quickCountValue}>34</Text>
              </View>
            </View>
          </LinearGradient>
        </View>
      ) : (
        <ScrollView style={styles.dhikrScroll} showsVerticalScrollIndicator={false}>
          <View style={styles.dhikrContainer}>
            {(activeTab === 'morning' ? morningAthkar : eveningAthkar).map((dhikr, index) => (
              <DhikrCard key={index} dhikr={dhikr} index={index} />
            ))}
            
            <TouchableOpacity
              style={styles.resetDhikrButton}
              onPress={resetDhikr}
            >
              <Ionicons name="refresh" size={20} color="#FFFFFF" />
              <Text style={styles.resetDhikrButtonText}>إعادة تعيين الأذكار</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}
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
  },
  tabs: {
    flexDirection: 'row',
    padding: 16,
    paddingTop: 8,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    backgroundColor: '#1C1C1E',
    marginHorizontal: 4,
    borderRadius: 12,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#2ECC71',
  },
  tabText: {
    fontSize: 13,
    color: '#95A5A6',
    fontWeight: '600',
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  tasbihContainer: {
    flex: 1,
    margin: 16,
    borderRadius: 24,
    overflow: 'hidden',
  },
  tasbihGradient: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tasbihLabel: {
    fontSize: 18,
    color: '#95A5A6',
    marginBottom: 16,
  },
  tasbihCount: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 32,
  },
  tasbihButton: {
    width: 200,
    height: 200,
    borderRadius: 100,
    overflow: 'hidden',
    elevation: 8,
    marginBottom: 32,
  },
  tasbihButtonGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tasbihButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 8,
  },
  tasbihActions: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: 'rgba(231, 76, 60, 0.2)',
    borderRadius: 12,
  },
  resetButtonText: {
    color: '#E74C3C',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  quickCounts: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  quickCountItem: {
    alignItems: 'center',
  },
  quickCountLabel: {
    fontSize: 14,
    color: '#95A5A6',
    marginBottom: 4,
  },
  quickCountValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2ECC71',
  },
  dhikrScroll: {
    flex: 1,
  },
  dhikrContainer: {
    padding: 16,
  },
  dhikrCard: {
    backgroundColor: '#1C1C1E',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#2C2C2E',
  },
  dhikrCardComplete: {
    borderColor: '#2ECC71',
    backgroundColor: '#1a2e1f',
  },
  dhikrHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  dhikrCounter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dhikrCountText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2ECC71',
  },
  dhikrText: {
    fontSize: 20,
    color: '#FFFFFF',
    lineHeight: 36,
    marginBottom: 12,
    textAlign: 'right',
  },
  dhikrTranslation: {
    fontSize: 14,
    color: '#95A5A6',
    lineHeight: 22,
    textAlign: 'right',
  },
  resetDhikrButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2C2C2E',
    padding: 16,
    borderRadius: 12,
    marginTop: 8,
    marginBottom: 32,
  },
  resetDhikrButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});
