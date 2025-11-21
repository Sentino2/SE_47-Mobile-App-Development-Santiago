import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Menu, ArrowUpDown, TrendingUp, Fuel, Clock, Calendar, BarChart3 } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

export default function StatisticsScreen() {
  const router = useRouter();

  return (
    <LinearGradient
      colors={['#1a1a1a', '#2a2a2a']}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.menuButton}>
            <Menu size={20} color="#F4B942" />
          </TouchableOpacity>
          <View style={styles.titleContainer}>
            <Text style={styles.mainTitle}>Statistics</Text>
            <Text style={styles.carModel}>Porsche 911 GT4 RS</Text>
          </View>
          <TouchableOpacity style={styles.sortButton}>
            <ArrowUpDown size={20} color="#ffffff" />
          </TouchableOpacity>
        </View>

        {/* Key Statistics */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <TrendingUp size={20} color="#F4B942" />
            <Text style={styles.statValue}>492 km</Text>
            <Text style={styles.statLabel}>This Week</Text>
          </View>

          <View style={styles.statCard}>
            <Fuel size={20} color="#00ff88" />
            <Text style={[styles.statValue, { color: '#00ff88' }]}>35.3 L</Text>
            <Text style={styles.statLabel}>Fuel Used</Text>
          </View>

          <View style={styles.statCard}>
            <Clock size={20} color="#4ecdc4" />
            <Text style={[styles.statValue, { color: '#4ecdc4' }]}>8.2 hrs</Text>
            <Text style={styles.statLabel}>Drive Time</Text>
          </View>

          <View style={styles.statCard}>
            <Calendar size={20} color="#F4B942" />
            <Text style={styles.statValue}>7 days</Text>
            <Text style={styles.statLabel}>Active Days</Text>
          </View>
        </View>

        {/* Weekly Distance Chart */}
        <View style={styles.chartContainer}>
          <Text style={styles.sectionTitle}>Weekly Distance</Text>
          <View style={styles.barChart}>
            <View style={[styles.bar, { height: 45 }]} />
            <View style={[styles.bar, { height: 78 }]} />
            <View style={[styles.bar, { height: 23 }]} />
            <View style={[styles.bar, { height: 67 }]} />
            <View style={[styles.bar, { height: 89 }]} />
            <View style={[styles.bar, { height: 156 }]} />
            <View style={[styles.bar, { height: 34 }]} />
          </View>
          <View style={styles.dayLabels}>
            <Text style={styles.dayLabel}>Mon</Text>
            <Text style={styles.dayLabel}>Tue</Text>
            <Text style={styles.dayLabel}>Wed</Text>
            <Text style={styles.dayLabel}>Thu</Text>
            <Text style={styles.dayLabel}>Fri</Text>
            <Text style={styles.dayLabel}>Sat</Text>
            <Text style={styles.dayLabel}>Sun</Text>
          </View>
        </View>

        {/* Efficiency Metrics */}
        <View style={styles.efficiencyContainer}>
          <Text style={styles.sectionTitle}>Efficiency Metrics</Text>
          <View style={styles.metricsRow}>
            <View style={styles.metricCircle}>
              <View style={[styles.circle, { borderColor: '#00ff88' }]}>
                <Text style={[styles.circleValue, { color: '#00ff88' }]}>78%</Text>
                <Text style={styles.circleLabel}>Eco</Text>
              </View>
              <Text style={styles.metricTitle}>Eco Driving</Text>
            </View>

            <View style={styles.metricCircle}>
              <View style={[styles.circle, { borderColor: '#F4B942' }]}>
                <Text style={[styles.circleValue, { color: '#F4B942' }]}>65%</Text>
                <Text style={styles.circleLabel}>Avg</Text>
              </View>
              <Text style={styles.metricTitle}>Avg Speed</Text>
            </View>

            <View style={styles.metricCircle}>
              <View style={[styles.circle, { borderColor: '#4ecdc4' }]}>
                <Text style={[styles.circleValue, { color: '#4ecdc4' }]}>92%</Text>
                <Text style={styles.circleLabel}>Score</Text>
              </View>
              <Text style={styles.metricTitle}>Safety Score</Text>
            </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 30,
  },
  menuButton: {
    padding: 8,
  },
  titleContainer: {
    alignItems: 'center',
  },
  mainTitle: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 4,
  },
  carModel: {
    color: '#cccccc',
    fontSize: 14,
    fontWeight: '400',
  },
  sortButton: {
    padding: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  statCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    width: '48%',
    marginBottom: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  statValue: {
    color: '#F4B942',
    fontSize: 20,
    fontWeight: '700',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    color: '#cccccc',
    fontSize: 12,
    fontWeight: '400',
  },
  chartContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 20,
  },
  barChart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 120,
    marginBottom: 10,
  },
  barRow: {
    alignItems: 'center',
    flex: 1,
  },
  bar: {
    width: 20,
    backgroundColor: '#F4B942',
    borderRadius: 4,
    marginBottom: 8,
  },
  barLabel: {
    color: '#cccccc',
    fontSize: 12,
    fontWeight: '400',
  },
  dayLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  dayLabel: {
    color: '#cccccc',
    fontSize: 12,
    fontWeight: '400',
    flex: 1,
    textAlign: 'center',
  },
  efficiencyContainer: {
    paddingHorizontal: 20,
    marginBottom: 100,
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metricCircle: {
    alignItems: 'center',
    flex: 1,
  },
  circle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  circleValue: {
    fontSize: 16,
    fontWeight: '700',
  },
  circleLabel: {
    color: '#cccccc',
    fontSize: 10,
    fontWeight: '400',
    marginTop: 2,
  },
  metricTitle: {
    color: '#cccccc',
    fontSize: 12,
    fontWeight: '400',
    textAlign: 'center',
  },
});