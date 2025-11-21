import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Heart } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();

  return (
    <LinearGradient
      colors={['#1a1a1a', '#2a2a2a']}
      style={styles.container}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.takeText}>TAKE</Text>
          <Text style={styles.controlText}>
            The <Text style={styles.controlAccent}>Control</Text>
          </Text>
        </View>

        <View style={styles.carSection}>
          <Text style={styles.carNumber}>911</Text>
          <View style={styles.carImageContainer}>
            <Image
              source={require('@/assets/images/Checkcarhealthimage.png')}
              style={styles.carImage}
              resizeMode="contain"
            />
          </View>
        </View>

        <View style={styles.buttonSection}>
          <TouchableOpacity
            style={styles.healthButton}
            onPress={() => router.push('/(tabs)/health')}
          >
            <View style={styles.heartIcon}>
              <Heart color="#fff" size={24} />
            </View>
          </TouchableOpacity>
          <Text style={styles.buttonText}>Check Car Health</Text>
          
          <TouchableOpacity
            style={styles.onboardingButton}
            onPress={() => router.push('/onboarding/welcome')}
          >
            <Text style={styles.onboardingButtonText}>Go to Onboarding</Text>
          </TouchableOpacity>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  header: {
    marginBottom: 40,
  },
  takeText: {
    color: '#fff',
    fontSize: 42,
    fontWeight: '300',
    letterSpacing: 2,
  },
  controlText: {
    color: '#fff',
    fontSize: 42,
    fontWeight: '300',
    letterSpacing: 2,
  },
  controlAccent: {
    color: '#F4B942',
    fontWeight: '600',
  },
  carSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginTop: 300,
  },
  carNumber: {
    color: 'transparent',
    fontSize: 180,
    fontWeight: '900',
    fontFamily: 'System',
    position: 'absolute',
    top: -370,
    letterSpacing: 8,
    zIndex: 1,
    textShadowColor: 'rgba(255, 255, 255, 0.8)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 2,
  },
  carImageContainer: {
    width: width * 1.496,
    height: height * 0.748,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  carImage: {
    width: '100%',
    height: '100%',
    transform: [{ rotate: '90deg' }],
  },
  buttonSection: {
    alignItems: 'center',
    paddingBottom: 100,
    zIndex: 3,
  },
  healthButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  heartIcon: {
    padding: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '500',
    marginBottom: 30,
  },
  onboardingButton: {
    backgroundColor: '#00ff88',
    paddingHorizontal: 30,
    paddingVertical: 16,
    borderRadius: 8,
    minWidth: 200,
    alignItems: 'center',
  },
  onboardingButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
}); 