import { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import axios from 'axios';

const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL;

interface AsmaName {
  number: number;
  name: string;
  transliteration: string;
  meaning: string;
  benefits?: string;
}

export default function AsmaAllahScreen() {
  const [names, setNames] = useState<AsmaName[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const fetchAsmaAllah = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${BACKEND_URL}/api/asma-allah`);
      if (response.data) {
        setNames(response.data.names || response.data);
      }
    } catch (error) {
      console.error('Asma Allah fetch error:', error);
      // Fallback to hardcoded names if API fails
      setNames(getFallbackNames());
    } finally {
      setLoading(false);
    }
  }, []);

  const getFallbackNames = (): AsmaName[] => {
    return [
      { number: 1, name: 'الرحمن', transliteration: 'Ar-Rahman', meaning: 'The Most Merciful', benefits: 'For compassion and mercy' },
      { number: 2, name: 'الرحيم', transliteration: 'Ar-Rahim', meaning: 'The Most Compassionate', benefits: 'For kindness and gentleness' },
      { number: 3, name: 'الملك', transliteration: 'Al-Malik', meaning: 'The King', benefits: 'For sovereignty and authority' },
      { number: 4, name: 'القدوس', transliteration: 'Al-Quddus', meaning: 'The Holy', benefits: 'For purity and sanctity' },
      { number: 5, name: 'السلام', transliteration: 'As-Salam', meaning: 'The Peace', benefits: 'For tranquility and safety' },
      { number: 6, name: 'المؤمن', transliteration: 'Al-Mu\'min', meaning: 'The Guardian of Faith', benefits: 'For faith and protection' },
      { number: 7, name: 'العزيز', transliteration: 'Al-Azeez', meaning: 'The Mighty', benefits: 'For strength and power' },
      { number: 8, name: 'الجبار', transliteration: 'Al-Jabbar', meaning: 'The Compeller', benefits: 'For forcing good outcomes' },
      { number: 9, name: 'المتكبر', transliteration: 'Al-Mutakabbir', meaning: 'The Majestic', benefits: 'For divine majesty' },
      { number: 10, name: 'الخالق', transliteration: 'Al-Khaliq', meaning: 'The Creator', benefits: 'For creation and innovation' },
      { number: 11, name: 'البارئ', transliteration: 'Al-Bari', meaning: 'The Evolver', benefits: 'For bringing forth' },
      { number: 12, name: 'المصور', transliteration: 'Al-Musawwir', meaning: 'The Shaper', benefits: 'For forming and shaping' },
      { number: 13, name: 'الغفار', transliteration: 'Al-Ghaffar', meaning: 'The Forgiver', benefits: 'For forgiveness of sins' },
      { number: 14, name: 'القهار', transliteration: 'Al-Qahhar', meaning: 'The Subduer', benefits: 'For subduing evil' },
      { number: 15, name: 'الوهاب', transliteration: 'Al-Wahhab', meaning: 'The Bestower', benefits: 'For gifts and blessings' },
      { number: 16, name: 'الرزاق', transliteration: 'Ar-Razzaq', meaning: 'The Provider', benefits: 'For sustenance and provision' },
      { number: 17, name: 'الفتاح', transliteration: 'Al-Fattah', meaning: 'The Opener', benefits: 'For opening doors' },
      { number: 18, name: 'العليم', transliteration: 'Al-Alim', meaning: 'The All-Knowing', benefits: 'For knowledge and wisdom' },
      { number: 19, name: 'القابض', transliteration: 'Al-Qabid', meaning: 'The Restrainer', benefits: 'For withholding' },
      { number: 20, name: 'الباسط', transliteration: 'Al-Basit', meaning: 'The Expander', benefits: 'For expansion and abundance' },
    ];
  };

  useEffect(() => {
    fetchAsmaAllah();
  }, [fetchAsmaAllah]);

  const NameCard = ({ name, index }: { name: AsmaName; index: number }) => (
    <TouchableOpacity
      style={[styles.nameCard, selectedIndex === index && styles.nameCardActive]}
      onPress={() => setSelectedIndex(selectedIndex === index ? null : index)}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={selectedIndex === index ? ['#2980B9', '#3498DB'] : ['#1C1C1E', '#2C2C2E']}
        style={styles.nameCardGradient}
      >
        <View style={styles.nameHeader}>
          <View style={styles.numberCircle}>
            <Text style={styles.numberText}>{name.number}</Text>
          </View>
          <View style={styles.nameMain}>
            <Text style={styles.arabicName}>{name.name}</Text>
            <Text style={styles.transliteration}>{name.transliteration}</Text>
          </View>
          <Ionicons
            name={selectedIndex === index ? 'chevron-up' : 'chevron-down'}
            size={24}
            color="#95A5A6"
          />
        </View>

        {selectedIndex === index && (
          <View style={styles.expandedContent}>
            <View style={styles.meaningSection}>
              <Text style={styles.sectionLabel}>المعنى</Text>
              <Text style={styles.meaning}>{name.meaning}</Text>
            </View>
            {name.benefits && (
              <View style={styles.benefitsSection}>
                <Text style={styles.sectionLabel}>الفوائد</Text>
                <Text style={styles.benefits}>{name.benefits}</Text>
              </View>
            )}
          </View>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#F39C12" />
          <Text style={styles.loadingText}>جاري تحميل أسماء الله الحسنى...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <LinearGradient colors={['#D4AF37', '#C9A961']} style={styles.header}>
        <Text style={styles.title}>أسماء الله الحسنى</Text>
        <Text style={styles.subtitle}>99 اسماً حسناً</Text>
      </LinearGradient>

      {/* Names List */}
      <ScrollView
        style={styles.namesList}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.namesListContent}
      >
        {names.map((name, index) => (
          <NameCard key={name.number} name={name} index={index} />
        ))}

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            قال الله تعالى: {'\n'}
            "وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا"
          </Text>
          <Text style={styles.footerSubtext}>سورة الأعراف - آية 180</Text>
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
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 4,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#1C1C1E',
    textAlign: 'center',
  },
  namesList: {
    flex: 1,
  },
  namesListContent: {
    padding: 16,
    paddingBottom: 32,
  },
  nameCard: {
    marginBottom: 12,
    borderRadius: 14,
    overflow: 'hidden',
  },
  nameCardGradient: {
    padding: 0,
  },
  nameCardActive: {
    borderWidth: 2,
    borderColor: '#3498DB',
  },
  nameHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    justifyContent: 'space-between',
  },
  numberCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  numberText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#D4AF37',
  },
  nameMain: {
    flex: 1,
    marginHorizontal: 12,
  },
  arabicName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'right',
    marginBottom: 4,
  },
  transliteration: {
    fontSize: 13,
    color: '#95A5A6',
    textAlign: 'right',
  },
  expandedContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    marginTop: 8,
  },
  meaningSection: {
    marginBottom: 12,
  },
  benefitsSection: {
    marginBottom: 8,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#D4AF37',
    marginBottom: 6,
    textAlign: 'right',
  },
  meaning: {
    fontSize: 14,
    color: '#FFFFFF',
    lineHeight: 22,
    textAlign: 'right',
  },
  benefits: {
    fontSize: 13,
    color: '#E8E8E8',
    lineHeight: 20,
    textAlign: 'right',
    fontStyle: 'italic',
  },
  footer: {
    padding: 24,
    alignItems: 'center',
    marginTop: 20,
    backgroundColor: '#1C1C1E',
    borderRadius: 14,
    marginBottom: 16,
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
