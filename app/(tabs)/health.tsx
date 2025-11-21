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
import { ArrowLeft, ArrowUpDown, Folder } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

export default function CarProfileScreen() {
  const router = useRouter();

  return (
    <LinearGradient
      colors={['#1a1a1a', '#2a2a2a']}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton}>
            <ArrowLeft size={20} color="#F4B942" />
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.sortButton}>
            <ArrowUpDown size={20} color="#ffffff" />
          </TouchableOpacity>
        </View>

        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.mainTitle}>Porsche</Text>
          <Text style={styles.carModel}>911 GT4 RS</Text>
          <Text style={styles.status}>Parked</Text>
        </View>

        {/* Car Image */}
        <View style={styles.carImageContainer}>
          <Image
            source={require('@/assets/images/Checkcarhealthimage.png')}
            style={styles.carImage}
            resizeMode="contain"
          />
        </View>

        {/* Profile Completeness */}
        <View style={styles.completenessContainer}>
          <Text style={styles.completenessTitle}>Profile Completeness</Text>
          <Text style={styles.completenessScore}>83%</Text>
          <View style={styles.progressBar}>
            <View style={styles.progressFill} />
          </View>
          <Text style={styles.completenessSubtitle}>
            Complete your profile to unlock all features
          </Text>
        </View>

        {/* Information Cards */}
        <View style={styles.cardsContainer}>
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Engine Type</Text>
              <Folder size={16} color="#F4B942" />
            </View>
            <Text style={styles.cardValue}>4.0L Flat-6</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Mileage</Text>
              <Folder size={16} color="#F4B942" />
            </View>
            <Text style={styles.cardValue}>13 574 km</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Avg. Consumption</Text>
              <Folder size={16} color="#F4B942" />
            </View>
            <Text style={styles.cardValue}>12.5 L/100km</Text>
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
    paddingBottom: 20,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backText: {
    color: '#F4B942',
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 8,
  },
  sortButton: {
    padding: 8,
  },
  titleSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  mainTitle: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 4,
  },
  carModel: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  status: {
    color: '#cccccc',
    fontSize: 14,
    fontWeight: '400',
  },
  carImageContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  carImage: {
    width: width * 0.8,
    height: height * 0.3,
    resizeMode: 'contain',
  },
  completenessContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  completenessTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },
  completenessScore: {
    color: '#F4B942',
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 10,
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 4,
    marginBottom: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    width: '83%',
    backgroundColor: '#F4B942',
    borderRadius: 4,
  },
  completenessSubtitle: {
    color: '#cccccc',
    fontSize: 14,
    fontWeight: '400',
  },
  cardsContainer: {
    paddingHorizontal: 20,
    marginBottom: 100,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardTitle: {
    color: '#cccccc',
    fontSize: 14,
    fontWeight: '400',
  },
  cardValue: {
    color: '#F4B942',
    fontSize: 16,
    fontWeight: '600',
  },
});