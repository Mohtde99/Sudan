import { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    // Navigate to main app after exactly 5 seconds
    const timer = setTimeout(() => {
      router.replace('/(tabs)/home');
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient
      colors={['#1a472a', '#0d2818', '#000000']}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.titleArabic}>صدقة جارية</Text>
        <View style={styles.divider} />
        <Text style={styles.dedicationText}>
          لروح مصطفى المهدي{' \n'}وفتح الرحمن مصطفى المهدي
        </Text>
        <Text style={styles.subtitle}>رحمهما الله</Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  titleArabic: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#2ECC71',
    marginBottom: 24,
    textAlign: 'center',
  },
  divider: {
    width: 120,
    height: 2,
    backgroundColor: '#2ECC71',
    marginBottom: 24,
    opacity: 0.5,
  },
  dedicationText: {
    fontSize: 24,
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 40,
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 18,
    color: '#95A5A6',
    textAlign: 'center',
    marginTop: 8,
  },
});
