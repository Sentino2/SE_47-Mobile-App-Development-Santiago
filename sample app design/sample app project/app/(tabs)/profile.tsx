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
import { Menu, MoveVertical as MoreVertical, CreditCard as Edit3 } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import DropdownMenu from '@/components/DropdownMenu';

const { width, height } = Dimensions.get('window');

export default function ProfileScreen() {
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
          <Text style={styles.title}>Porsche</Text>
          <Text style={styles.subtitle}>911 GT4 RS</Text>
          <Text style={styles.status}>Parked</Text>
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

        <View style={styles.progressSection}>
          <Text style={styles.progressTitle}>Profile Completeness</Text>
          <Text style={styles.progressPercentage}>83%</Text>
          <View style={styles.progressBar}>
            <View style={styles.progressFill} />
          </View>
          <Text style={styles.progressSubtext}>
            Complete your profile to unlock all features
          </Text>
        </View>

        <View style={styles.infoSection}>
          <View style={styles.infoCard}>
            <View style={styles.infoHeader}>
              <Text style={styles.infoTitle}>Engine Type</Text>
              <TouchableOpacity>
                <Edit3 color="#F4B942" size={18} />
              </TouchableOpacity>
            </View>
            <Text style={styles.infoValue}>4.0L Flat-6</Text>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoCardHalf}>
              <View style={styles.infoHeader}>
                <Text style={styles.infoTitle}>Mileage</Text>
                <TouchableOpacity>
                  <Edit3 color="#F4B942" size={18} />
                </TouchableOpacity>
              </View>
              <Text style={styles.infoValue}>13,574 km</Text>
            </View>

            <View style={styles.infoCardHalf}>
              <View style={styles.infoHeader}>
                <Text style={styles.infoTitle}>Avg. Consumption</Text>
                <TouchableOpacity>
                  <Edit3 color="#F4B942" size={18} />
                </TouchableOpacity>
              </View>
              <Text style={styles.infoValue}>12.8 L/100km</Text>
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
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 18,
    fontWeight: '400',
    marginBottom: 5,
  },
  status: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 14,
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
  progressSection: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  progressTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },
  progressPercentage: {
    color: '#F4B942',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 10,
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 4,
    marginBottom: 10,
  },
  progressFill: {
    height: '100%',
    width: '83%',
    backgroundColor: '#F4B942',
    borderRadius: 4,
  },
  progressSubtext: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 14,
    fontWeight: '400',
  },
  infoSection: {
    paddingHorizontal: 20,
    marginBottom: 100,
  },
  infoCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 15,
  },
  infoCardHalf: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 20,
    flex: 1,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 15,
  },
  infoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  infoTitle: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
    fontWeight: '400',
  },
  infoValue: {
    color: '#F4B942',
    fontSize: 18,
    fontWeight: '600',
  },
});