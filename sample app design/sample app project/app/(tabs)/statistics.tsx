import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Menu, MoveVertical as MoreVertical, TrendingUp, Calendar, Fuel, Clock } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import CircularProgress from '@/components/CircularProgress';
import DropdownMenu from '@/components/DropdownMenu';

const { width } = Dimensions.get('window');

export default function StatisticsScreen() {
  const router = useRouter();
  const [dropdownVisible, setDropdownVisible] = useState(false);

  const weeklyData = [
    { day: 'Mon', distance: 45, fuel: 3.2 },
    { day: 'Tue', distance: 78, fuel: 5.8 },
    { day: 'Wed', distance: 23, fuel: 1.9 },
    { day: 'Thu', distance: 67, fuel: 4.7 },
    { day: 'Fri', distance: 89, fuel: 6.1 },
    { day: 'Sat', distance: 156, fuel: 11.2 },
    { day: 'Sun', distance: 34, fuel: 2.4 },
  ];

  const maxDistance = Math.max(...weeklyData.map(d => d.distance));

  return (
    <LinearGradient
      colors={['#1a1a1a', '#2a2a2a']}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setDropdownVisible(true)}>
            <Menu color="#F4B942" size={24} />
          </TouchableOpacity>
          <TouchableOpacity>
            <MoreVertical color="#fff" size={24} />
          </TouchableOpacity>
        </View>

        <View style={styles.titleSection}>
          <Text style={styles.title}>Statistics</Text>
          <Text style={styles.subtitle}>Porsche 911 GT4 RS</Text>
        </View>

        <View style={styles.summaryCards}>
          <View style={styles.summaryRow}>
            <View style={styles.summaryCard}>
              <View style={styles.summaryIcon}>
                <TrendingUp color="#F4B942" size={20} />
              </View>
              <Text style={styles.summaryValue}>492 km</Text>
              <Text style={styles.summaryLabel}>This Week</Text>
            </View>

            <View style={styles.summaryCard}>
              <View style={styles.summaryIcon}>
                <Fuel color="#4CAF50" size={20} />
              </View>
              <Text style={styles.summaryValue}>35.3 L</Text>
              <Text style={styles.summaryLabel}>Fuel Used</Text>
            </View>
          </View>

          <View style={styles.summaryRow}>
            <View style={styles.summaryCard}>
              <View style={styles.summaryIcon}>
                <Clock color="#2196F3" size={20} />
              </View>
              <Text style={styles.summaryValue}>8.2 hrs</Text>
              <Text style={styles.summaryLabel}>Drive Time</Text>
            </View>

            <View style={styles.summaryCard}>
              <View style={styles.summaryIcon}>
                <Calendar color="#FF9800" size={20} />
              </View>
              <Text style={styles.summaryValue}>7 days</Text>
              <Text style={styles.summaryLabel}>Active Days</Text>
            </View>
          </View>
        </View>

        <View style={styles.chartSection}>
          <Text style={styles.chartTitle}>Weekly Distance</Text>
          <View style={styles.chart}>
            {weeklyData.map((data, index) => (
              <View key={index} style={styles.chartBar}>
                <View style={styles.barContainer}>
                  <View 
                    style={[
                      styles.bar, 
                      { height: (data.distance / maxDistance) * 120 }
                    ]} 
                  />
                </View>
                <Text style={styles.barValue}>{data.distance}</Text>
                <Text style={styles.barLabel}>{data.day}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.efficiencySection}>
          <Text style={styles.sectionTitle}>Efficiency Metrics</Text>
          
          <View style={styles.efficiencyCards}>
            <View style={styles.efficiencyCard}>
              <CircularProgress
                size={100}
                progress={0.78}
                strokeWidth={8}
                color="#4CAF50"
                backgroundColor="rgba(76, 175, 80, 0.2)"
              >
                <Text style={styles.efficiencyNumber}>78%</Text>
                <Text style={styles.efficiencyUnit}>Eco</Text>
              </CircularProgress>
              <Text style={styles.efficiencyLabel}>Eco Driving</Text>
            </View>

            <View style={styles.efficiencyCard}>
              <CircularProgress
                size={100}
                progress={0.65}
                strokeWidth={8}
                color="#FF9800"
                backgroundColor="rgba(255, 152, 0, 0.2)"
              >
                <Text style={styles.efficiencyNumber}>65%</Text>
                <Text style={styles.efficiencyUnit}>Avg</Text>
              </CircularProgress>
              <Text style={styles.efficiencyLabel}>Avg Speed</Text>
            </View>

            <View style={styles.efficiencyCard}>
              <CircularProgress
                size={100}
                progress={0.92}
                strokeWidth={8}
                color="#2196F3"
                backgroundColor="rgba(33, 150, 243, 0.2)"
              >
                <Text style={styles.efficiencyNumber}>92%</Text>
                <Text style={styles.efficiencyUnit}>Score</Text>
              </CircularProgress>
              <Text style={styles.efficiencyLabel}>Safety Score</Text>
            </View>
          </View>
        </View>
      </ScrollView>
      
      <DropdownMenu 
        visible={dropdownVisible} 
        onClose={() => setDropdownVisible(false)} 
      />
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
    marginBottom: 20,
  },
  backText: {
    color: '#F4B942',
    fontSize: 16,
    fontWeight: '500',
    position: 'absolute',
    left: 35,
  },
  titleSection: {
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  title: {
    color: '#fff',
    fontSize: 36,
    fontWeight: '700',
    marginBottom: 5,
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 16,
    fontWeight: '400',
  },
  summaryCards: {
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 15,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  summaryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(244, 185, 66, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  summaryValue: {
    color: '#F4B942',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 5,
  },
  summaryLabel: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    fontWeight: '400',
    textAlign: 'center',
  },
  chartSection: {
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  chartTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 20,
  },
  chart: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 200,
  },
  chartBar: {
    alignItems: 'center',
    flex: 1,
  },
  barContainer: {
    height: 120,
    justifyContent: 'flex-end',
    marginBottom: 10,
  },
  bar: {
    backgroundColor: '#F4B942',
    width: 20,
    borderRadius: 10,
    minHeight: 10,
  },
  barValue: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 5,
  },
  barLabel: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 10,
    fontWeight: '400',
  },
  efficiencySection: {
    paddingHorizontal: 20,
    marginBottom: 100,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 20,
  },
  efficiencyCards: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 20,
    padding: 30,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  efficiencyCard: {
    alignItems: 'center',
    flex: 1,
  },
  efficiencyNumber: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  efficiencyUnit: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    fontWeight: '400',
    marginTop: -2,
  },
  efficiencyLabel: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    fontWeight: '400',
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 14,
  },
});