import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';

const carMakes = [
  { id: 'sport', name: 'Sport' },
  { id: 'luxury', name: 'Luxury' },
  { id: 'standard', name: 'Standard' },
  { id: 'performance', name: 'Performance' },
  { id: 'electric', name: 'Electric' },
  { id: 'hybrid', name: 'Hybrid' },
];

const carVariants = [
  { id: 'base', name: 'Base' },
  { id: 'premium', name: 'Premium' },
  { id: 'sport', name: 'Sport' },
  { id: 'luxury', name: 'Luxury' },
  { id: 'performance', name: 'Performance' },
  { id: 'limited', name: 'Limited Edition' },
];

const years = Array.from({ length: 25 }, (_, i) => 2024 - i);

export default function CarDetailsScreen() {
  const [selectedMake, setSelectedMake] = useState('');
  const [selectedVariant, setSelectedVariant] = useState('');
  const [selectedYear, setSelectedYear] = useState('');

  const handleMakeSelect = (makeId: string) => {
    setSelectedMake(makeId);
  };

  const handleVariantSelect = (variantId: string) => {
    setSelectedVariant(variantId);
  };

  const handleYearSelect = (year: number) => {
    setSelectedYear(year.toString());
  };

  const handleContinue = () => {
    if (selectedMake && selectedVariant && selectedYear) {
      router.push('./cta');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#1a1a1a', '#2d2d2d']}
        style={styles.gradient}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <ArrowLeft size={24} color="#ffffff" />
        </TouchableOpacity>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Text style={styles.title}>Car Details</Text>
            <Text style={styles.subtitle}>Tell us more about your car</Text>
          </View>

          {/* Make Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Car Make</Text>
            <View style={styles.bubblesContainer}>
              {carMakes.map((make) => (
                <TouchableOpacity
                  key={make.id}
                  style={[
                    styles.bubble,
                    selectedMake === make.id && styles.bubbleSelected
                  ]}
                  onPress={() => handleMakeSelect(make.id)}
                  activeOpacity={0.7}
                >
                  <Text style={[
                    styles.bubbleText,
                    selectedMake === make.id && styles.bubbleTextSelected
                  ]}>
                    {make.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Variants Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Variants</Text>
            <View style={styles.bubblesContainer}>
              {carVariants.map((variant) => (
                <TouchableOpacity
                  key={variant.id}
                  style={[
                    styles.bubble,
                    selectedVariant === variant.id && styles.bubbleSelected
                  ]}
                  onPress={() => handleVariantSelect(variant.id)}
                  activeOpacity={0.7}
                >
                  <Text style={[
                    styles.bubbleText,
                    selectedVariant === variant.id && styles.bubbleTextSelected
                  ]}>
                    {variant.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Year Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>First Registration Year</Text>
            <View style={styles.bubblesContainer}>
              {years.map((year) => (
                <TouchableOpacity
                  key={year}
                  style={[
                    styles.bubble,
                    selectedYear === year.toString() && styles.bubbleSelected
                  ]}
                  onPress={() => handleYearSelect(year)}
                  activeOpacity={0.7}
                >
                  <Text style={[
                    styles.bubbleText,
                    selectedYear === year.toString() && styles.bubbleTextSelected
                  ]}>
                    {year}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity
            style={[
              styles.continueButton,
              (!selectedMake || !selectedVariant || !selectedYear) && styles.continueButtonDisabled
            ]}
            onPress={handleContinue}
            disabled={!selectedMake || !selectedVariant || !selectedYear}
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
  },
  gradient: {
    flex: 1,
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: 20,
    zIndex: 1,
    padding: 8,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    paddingTop: 100,
    paddingBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#cccccc',
    textAlign: 'center',
  },
  section: {
    marginBottom: 40,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
  },
  bubblesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  bubble: {
    backgroundColor: '#333',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  bubbleSelected: {
    borderColor: '#00ff88',
    backgroundColor: 'rgba(0, 255, 136, 0.1)',
  },
  bubbleText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
  },
  bubbleTextSelected: {
    color: '#00ff88',
    fontWeight: 'bold',
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  continueButton: {
    backgroundColor: '#00ff88',
    paddingVertical: 16,
    borderRadius: 12,
  },
  continueButtonDisabled: {
    backgroundColor: '#444',
  },
  continueButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
}); 