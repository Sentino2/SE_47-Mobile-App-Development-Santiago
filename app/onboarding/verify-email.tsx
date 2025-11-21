import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Dimensions, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ArrowLeft, Mail, RefreshCw } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

export default function VerifyEmailScreen() {
  const [isResending, setIsResending] = useState(false);

  const handleResend = () => {
    setIsResending(true);
    // Simulate resend delay
    setTimeout(() => {
      setIsResending(false);
    }, 2000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['rgba(255, 140, 0, 0.15)', 'rgba(255, 140, 0, 0.08)', '#1a1a1a', '#2d2d2d']}
        style={styles.gradient}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <ArrowLeft size={20} color="#ffffff" />
        </TouchableOpacity>

        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Mail size={Math.max(60, width * 0.15)} color="#ffffff" />
          </View>
          
          <Text style={styles.title}>Check Your Email</Text>
          <Text style={styles.subtitle}>
            We've sent a verification link to your email address. Please check your inbox and click the link to verify your account.
          </Text>
          
          <View style={styles.infoContainer}>
            <Text style={styles.infoText}>
              Didn't receive the email? Check your spam folder or try resending.
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.resendButton, isResending && styles.resendButtonDisabled]}
            onPress={handleResend}
            disabled={isResending}
          >
            <RefreshCw size={14} color="#FF8C00" style={[styles.resendIcon, isResending && styles.spinning]} />
            <Text style={styles.resendButtonText}>
              {isResending ? 'Resending...' : 'Resend Email'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.continueButton}
            onPress={() => router.push('./verified')}
          >
            <Text style={styles.continueButtonText}>I've Verified My Email</Text>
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
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 60 : 40,
    left: Math.max(20, width * 0.05),
    zIndex: 1,
    padding: 8,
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
    marginBottom: Math.max(25, height * 0.03),
    fontWeight: '300',
  },
  infoContainer: {
    backgroundColor: 'rgba(255, 140, 0, 0.08)',
    padding: Math.max(14, width * 0.035),
    borderRadius: Math.max(8, width * 0.02),
    marginBottom: Math.max(25, height * 0.03),
    borderWidth: 0.5,
    borderColor: 'rgba(255, 140, 0, 0.15)',
  },
  infoText: {
    color: '#FF8C00',
    fontSize: Math.max(11, width * 0.03),
    textAlign: 'center',
    fontWeight: '300',
  },
  resendButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Math.max(10, height * 0.012),
    paddingHorizontal: Math.max(16, width * 0.04),
    marginBottom: Math.max(25, height * 0.03),
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 70 : 60,
    left: 0,
    right: 0,
    justifyContent: 'center',
  },
  resendButtonDisabled: {
    opacity: 0.6,
  },
  resendIcon: {
    marginRight: Math.max(6, width * 0.015),
  },
  spinning: {
    transform: [{ rotate: '360deg' }],
  },
  resendButtonText: {
    color: '#FF8C00',
    fontSize: Math.max(11, width * 0.03),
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
    fontSize: Math.max(12, width * 0.035),
    fontWeight: '400',
    textAlign: 'center',
    letterSpacing: 0.2,
  },
}); 