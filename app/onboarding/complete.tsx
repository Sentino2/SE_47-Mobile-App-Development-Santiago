import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { CheckCircle, Car } from 'lucide-react-native';

export default function CompleteScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#1a1a1a', '#2d2d2d']}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <CheckCircle size={80} color="#00ff88" />
          </View>
          
          <Text style={styles.title}>You're all set!</Text>
          <Text style={styles.subtitle}>
            Your car profile has been successfully created. You can now start monitoring your car's health and track maintenance schedules.
          </Text>
          
          <View style={styles.featuresContainer}>
            <View style={styles.feature}>
              <Car size={20} color="#00ff88" />
              <Text style={styles.featureText}>Car profile created</Text>
            </View>
            <View style={styles.feature}>
              <CheckCircle size={20} color="#00ff88" />
              <Text style={styles.featureText}>Health monitoring enabled</Text>
            </View>
            <View style={styles.feature}>
              <CheckCircle size={20} color="#00ff88" />
              <Text style={styles.featureText}>Maintenance tracking ready</Text>
            </View>
          </View>
          
          <TouchableOpacity
            style={styles.startButton}
            onPress={() => router.push('/(tabs)')}
            activeOpacity={0.8}
          >
            <Text style={styles.startButtonText}>Start Monitoring</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  iconContainer: {
    marginBottom: 40,
    padding: 20,
    borderRadius: 50,
    backgroundColor: 'rgba(0, 255, 136, 0.1)',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#cccccc',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
  },
  featuresContainer: {
    width: '100%',
    marginBottom: 50,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  featureText: {
    color: '#ffffff',
    fontSize: 16,
    marginLeft: 12,
  },
  startButton: {
    backgroundColor: '#00ff88',
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 12,
    minWidth: 200,
  },
  startButtonText: {
    color: '#000000',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
}); 