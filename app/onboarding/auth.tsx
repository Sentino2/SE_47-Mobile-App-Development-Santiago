import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, TextInput, ScrollView, Dimensions, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ArrowLeft, Mail, Lock, Eye, EyeOff, Check } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

export default function AuthScreen() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleAuth = () => {
    // Here you would implement actual authentication logic
    router.push('./verify-email');
  };

  const handleGoogleAuth = () => {
    // Here you would implement Google authentication
    router.push('./verify-email');
  };

  const handleAppleAuth = () => {
    // Here you would implement Apple authentication
    router.push('./verify-email');
  };

  const handleMicrosoftAuth = () => {
    // Here you would implement Microsoft authentication
    router.push('./verify-email');
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['rgba(255, 140, 0, 0.15)', 'rgba(255, 140, 0, 0.08)', '#1a1a1a', '#2d2d2d']}
        style={styles.gradient}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <ArrowLeft size={24} color="#ffffff" />
          </TouchableOpacity>

          <View style={styles.content}>
            <Text style={styles.title}>
              {isLogin ? "Let's Log you in" : "Let's Create Account"}
            </Text>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Email</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  placeholder="Eg: hello@gmail.com"
                  placeholderTextColor="#888888"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Password</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  placeholder="Your password"
                  placeholderTextColor="#888888"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeIcon}
                >
                  {showPassword ? <EyeOff size={20} color="#ffffff" /> : <Eye size={20} color="#ffffff" />}
                </TouchableOpacity>
              </View>
            </View>

            {isLogin && (
              <TouchableOpacity style={styles.forgotPassword}>
                <Text style={styles.forgotPasswordText}>Forgot Password</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity style={styles.authButton} onPress={handleAuth}>
              <Text style={styles.authButtonText}>
                {isLogin ? 'Login' : 'Register'}
              </Text>
            </TouchableOpacity>

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>OR</Text>
              <View style={styles.dividerLine} />
            </View>

            <TouchableOpacity style={styles.appleButton} onPress={handleAppleAuth}>
              <Text style={styles.appleButtonText}>Continue with Apple</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.googleButton} onPress={handleGoogleAuth}>
              <Text style={styles.googleButtonText}>Continue with Google</Text>
            </TouchableOpacity>

            <View style={styles.registerContainer}>
              <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
                <Text style={styles.registerText}>
                  {isLogin ? "Don't have an account " : 'Already have an account '}
                  <Text style={styles.registerLink}>
                    {isLogin ? 'Register' : 'Login'}
                  </Text>
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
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
  scrollContent: {
    flexGrow: 1,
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
    paddingHorizontal: Math.max(30, width * 0.08),
    paddingTop: Platform.OS === 'ios' ? 120 : 100,
  },
  title: {
    fontSize: Math.max(24, width * 0.07),
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: Math.max(40, height * 0.05),
    textAlign: 'left',
    letterSpacing: -0.3,
  },
  inputContainer: {
    marginBottom: Math.max(20, height * 0.025),
  },
  inputLabel: {
    color: '#ffffff',
    fontSize: Math.max(14, width * 0.04),
    fontWeight: '400',
    marginBottom: Math.max(6, height * 0.008),
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: '#ffffff',
    borderRadius: 6,
    paddingHorizontal: Math.max(14, width * 0.035),
    minHeight: Math.max(44, height * 0.055),
    backgroundColor: 'transparent',
  },
  input: {
    flex: 1,
    color: '#ffffff',
    fontSize: Math.max(14, width * 0.04),
    paddingVertical: Math.max(14, height * 0.017),
  },
  eyeIcon: {
    padding: 4,
  },
  forgotPassword: {
    alignSelf: 'flex-start',
    marginBottom: Math.max(30, height * 0.035),
  },
  forgotPasswordText: {
    color: '#FF8C00',
    fontSize: Math.max(12, width * 0.035),
    fontWeight: '400',
  },
  authButton: {
    backgroundColor: '#ffffff',
    paddingVertical: Math.max(14, height * 0.017),
    borderRadius: 6,
    marginBottom: Math.max(30, height * 0.035),
    minHeight: Math.max(44, height * 0.055),
    justifyContent: 'center',
  },
  authButtonText: {
    color: '#000000',
    fontSize: Math.max(14, width * 0.04),
    fontWeight: '500',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Math.max(30, height * 0.035),
  },
  dividerLine: {
    flex: 1,
    height: 0.5,
    backgroundColor: '#ffffff',
  },
  dividerText: {
    color: '#ffffff',
    paddingHorizontal: Math.max(16, width * 0.04),
    fontSize: Math.max(12, width * 0.035),
    fontWeight: '400',
  },
  appleButton: {
    backgroundColor: '#000000',
    paddingVertical: Math.max(14, height * 0.017),
    borderRadius: 6,
    marginBottom: Math.max(12, height * 0.015),
    borderWidth: 0.5,
    borderColor: '#ffffff',
  },
  appleButtonText: {
    color: '#ffffff',
    fontSize: Math.max(14, width * 0.04),
    fontWeight: '400',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  googleButton: {
    backgroundColor: '#000000',
    paddingVertical: Math.max(14, height * 0.017),
    borderRadius: 6,
    marginBottom: Math.max(30, height * 0.035),
    borderWidth: 0.5,
    borderColor: '#ffffff',
  },
  googleButtonText: {
    color: '#ffffff',
    fontSize: Math.max(14, width * 0.04),
    fontWeight: '400',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  registerContainer: {
    alignItems: 'center',
    marginTop: Math.max(20, height * 0.025),
  },
  registerText: {
    color: '#ffffff',
    fontSize: Math.max(12, width * 0.035),
    fontWeight: '400',
  },
  registerLink: {
    color: '#FF8C00',
    fontWeight: '400',
  },
}); 