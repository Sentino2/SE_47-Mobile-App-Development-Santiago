import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Image,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Menu, MoveVertical as MoreVertical } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import CircularProgress from '@/components/CircularProgress';
import DropdownMenu from '@/components/DropdownMenu';

const { width, height } = Dimensions.get('window');

export default function HealthScreen() {
  const router = useRouter();
  const [dropdownVisible, setDropdownVisible] = useState(false);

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
          <Text style={styles.title}>Car Health</Text>
          <Text style={styles.subtitle}>Porsche 911 GT4 RS</Text>
        </View>

        <View style={styles.carImageContainer}>
          <Image
            source={{
              uri: 'https://images.pexels.com/photos/3874337/pexels-photo-3874337.jpeg?auto=compress&cs=tinysrgb&w=800'
            }}
            style={styles.carImage}
            resizeMode="contain"
          />
        </View>

        <View style={styles.ageSection}>
          <CircularProgress
            size={180}
            progress={0.58}
            strokeWidth={8}
            color="#F4B942"
            backgroundColor="rgba(244, 185, 66, 0.2)"
          >
            <Text style={styles.ageNumber}>5.8</Text>
            <Text style={styles.ageText}>Years</Text>
            <Text style={styles.ageSubtext}>Estimated Age</Text>
          </CircularProgress>
          <Text style={styles.registeredText}>First Registered</Text>
        </View>

        <View style={styles.metricsContainer}>
          <View style={styles.metricsRow}>
            <View style={styles.metricCard}>
              <CircularProgress
                size={80}
                progress={0.87}
                strokeWidth={6}
                color="#4CAF50"
                backgroundColor="rgba(76, 175, 80, 0.2)"
              >
                <Text style={styles.metricNumber}>87%</Text>
              </CircularProgress>
              <Text style={styles.metricLabel}>Vehicle</Text>
              <Text style={styles.metricLabel}>Reliability</Text>
            </View>

            <View style={styles.metricCard}>
              <CircularProgress
                size={80}
                progress={0.12}
                strokeWidth={6}
                color="#F44336"
                backgroundColor="rgba(244, 67, 54, 0.2)"
              >
                <Text style={styles.metricNumber}>12%</Text>
              </CircularProgress>
              <Text style={styles.metricLabel}>Car Accident</Text>
              <Text style={styles.metricLabel}>Rate</Text>
            </View>

            <View style={styles.metricCard}>
              <CircularProgress
                size={80}
                progress={1}
                strokeWidth={6}
                color="#2196F3"
                backgroundColor="rgba(33, 150, 243, 0.2)"
              >
                <Text style={styles.tuvText}>TÜV</Text>
                <Text style={styles.tuvOk}>OK</Text>
              </CircularProgress>
              <Text style={styles.metricLabel}>TÜV</Text>
              <Text style={styles.metricLabel}>Status</Text>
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
    marginBottom: 30,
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
  carImageContainer: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  carImage: {
    width: width * 0.8,
    height: '100%',
  },
  ageSection: {
    alignItems: 'center',
    marginBottom: 60,
  },
  ageNumber: {
    color: '#fff',
    fontSize: 48,
    fontWeight: '700',
  },
  ageText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
    marginTop: -5,
  },
  ageSubtext: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 12,
    fontWeight: '400',
  },
  registeredText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 16,
    fontWeight: '400',
    marginTop: 20,
  },
  metricsContainer: {
    paddingHorizontal: 20,
    marginBottom: 100,
  },
  metricsRow: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 20,
    padding: 30,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  metricCard: {
    alignItems: 'center',
    flex: 1,
  },
  metricNumber: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  tuvText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  tuvOk: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
    marginTop: -2,
  },
  metricLabel: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    fontWeight: '400',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 14,
  },
});