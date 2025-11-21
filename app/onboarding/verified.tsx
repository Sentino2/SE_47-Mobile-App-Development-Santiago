import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Dimensions, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { CheckCircle } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

export default function VerifiedScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['rgba(255, 140, 0, 0.15)', 'rgba(255, 140, 0, 0.08)', '#1a1a1a', '#2d2d2d']}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <CheckCircle size={Math.max(60, width * 0.15)} color="#ffffff" />
          </View>
          
          <Text style={styles.title}>Email Verified!</Text>
          <Text style={styles.subtitle}>
            Great! Your email has been successfully verified. You're now ready to set up your car profile.
          </Text>
          
          <TouchableOpacity
            style={styles.continueButton}
            onPress={() => router.push('./car-brand')}
            activeOpacity={0.8}
          >
            <Text style={styles.continueButtonText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  gradient: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Math.max(40, width * 0.1),
    paddingTop: Platform.OS === 'ios' ? 120 : 100,
  },
  iconContainer: {
    marginBottom: Math.max(30, height * 0.035),
  },
  title: {
    fontSize: Math.max(20, width * 0.06),
    fontWeight: '400',
    color: '#ffffff',
    marginBottom: Math.max(12, height * 0.015),
    textAlign: 'center',
    letterSpacing: -0.2,
  },
  subtitle: {
    fontSize: Math.max(12, width * 0.035),
    color: '#cccccc',
    textAlign: 'center',
    lineHeight: Math.max(18, width * 0.045),
    marginBottom: Math.max(60, height * 0.07),
    fontWeight: '300',
  },
  continueButton: {
    backgroundColor: 'transparent',
    paddingHorizontal: Math.max(32, width * 0.08),
    paddingVertical: Math.max(12, height * 0.015),
    borderRadius: Math.max(6, width * 0.015),
    minWidth: Math.max(180, width * 0.45),
    minHeight: Math.max(40, height * 0.05),
    justifyContent: 'center',
    borderWidth: 0.5,
    borderColor: '#ffffff',
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 50 : 40,
    left: Math.max(30, width * 0.08),
    right: Math.max(30, width * 0.08),
  },
  continueButtonText: {
    color: '#ffffff',
    fontSize: Math.max(11, width * 0.03),
    fontWeight: '300',
    textAlign: 'center',
    letterSpacing: 0.2,
  },
}); 