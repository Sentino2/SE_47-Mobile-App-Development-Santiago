import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Heart, Car, AlertTriangle, CheckCircle, TrendingUp, Settings } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

export default function DashboardScreen() {
  const router = useRouter();

  return (
    <LinearGradient
      colors={['#1a1a1a', '#2a2a2a']}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Good morning, User!</Text>
          <Text style={styles.subtitle}>Here's your car health overview</Text>
        </View>

        {/* Car Health Score */}
        <View style={styles.healthScoreContainer}>
          <View style={styles.scoreCircle}>
            <Text style={styles.scoreValue}>92</Text>
            <Text style={styles.scoreLabel}>Health Score</Text>
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <TrendingUp size={20} color="#00ff88" />
            <Text style={styles.statValue}>492 km</Text>
            <Text style={styles.statLabel}>This Week</Text>
          </View>

          <View style={styles.statCard}>
            <Car size={20} color="#F4B942" />
            <Text style={styles.statValue}>85%</Text>
            <Text style={styles.statLabel}>Fuel Level</Text>
          </View>

          <View style={styles.statCard}>
            <CheckCircle size={20} color="#4ecdc4" />
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Days Left</Text>
          </View>
        </View>

        {/* Alerts */}
        <View style={styles.alertsContainer}>
          <Text style={styles.sectionTitle}>Recent Alerts</Text>
          <View style={styles.alertCard}>
            <AlertTriangle size={16} color="#ff6b6b" />
            <Text style={styles.alertText}>Oil change due in 3 days</Text>
          </View>
          <View style={styles.alertCard}>
            <CheckCircle size={16} color="#00ff88" />
            <Text style={styles.alertText}>All systems operational</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.actionsContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.actionButton}>
              <Settings size={20} color="#F4B942" />
              <Text style={styles.actionText}>Settings</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => router.push('/onboarding/welcome')}
            >
              <Heart size={20} color="#F4B942" />
              <Text style={styles.actionText}>Onboarding</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 30,
  },
  greeting: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    color: '#cccccc',
    fontSize: 16,
    fontWeight: '400',
  },
  healthScoreContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  scoreCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(244, 185, 66, 0.1)',
    borderWidth: 4,
    borderColor: '#F4B942',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scoreValue: {
    color: '#F4B942',
    fontSize: 32,
    fontWeight: '700',
  },
  scoreLabel: {
    color: '#cccccc',
    fontSize: 12,
    fontWeight: '400',
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  statCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    width: '30%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  statValue: {
    color: '#F4B942',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    color: '#cccccc',
    fontSize: 12,
    fontWeight: '400',
  },
  alertsContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
  },
  alertCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  alertText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '400',
    marginLeft: 12,
  },
  actionsContainer: {
    paddingHorizontal: 20,
    marginBottom: 100,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 20,
    width: '48%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  actionText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
    marginTop: 8,
  },
});