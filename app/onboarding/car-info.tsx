import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ArrowLeft, Play, Palette, Gauge, Car, FileText, Calendar, Wrench } from 'lucide-react-native';

const carColors = [
  { id: 'white', name: 'White', hex: '#FFFFFF' },
  { id: 'black', name: 'Black', hex: '#000000' },
  { id: 'red', name: 'Red', hex: '#FF0000' },
  { id: 'blue', name: 'Blue', hex: '#0066FF' },
  { id: 'silver', name: 'Silver', hex: '#C0C0C0' },
  { id: 'gray', name: 'Gray', hex: '#808080' },
];

const engineTypes = [
  { id: 'petrol', name: 'Petrol' },
  { id: 'diesel', name: 'Diesel' },
  { id: 'electric', name: 'Electric' },
  { id: 'hybrid', name: 'Hybrid' },
  { id: 'plugin-hybrid', name: 'Plugin Hybrid' },
];

export default function CarInfoScreen() {
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedEngine, setSelectedEngine] = useState('');
  const [mileage, setMileage] = useState('');
  const [vin, setVin] = useState('');
  const [tuvDate, setTuvDate] = useState('');
  const [serviceHistory, setServiceHistory] = useState('');

  const handleContinue = () => {
    router.push('./complete');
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
            <Text style={styles.title}>Car Information</Text>
            <Text style={styles.subtitle}>Let's get the details right</Text>
          </View>

          {/* Color Selection */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Palette size={20} color="#00ff88" />
              <Text style={styles.sectionTitle}>Car Color</Text>
            </View>
            <View style={styles.colorsContainer}>
              {carColors.map((color) => (
                <TouchableOpacity
                  key={color.id}
                  style={[
                    styles.colorBubble,
                    { backgroundColor: color.hex },
                    selectedColor === color.id && styles.colorBubbleSelected
                  ]}
                  onPress={() => setSelectedColor(color.id)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.colorName}>{color.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Engine Type */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Gauge size={20} color="#00ff88" />
              <Text style={styles.sectionTitle}>Engine Type</Text>
            </View>
            <View style={styles.bubblesContainer}>
              {engineTypes.map((engine) => (
                <TouchableOpacity
                  key={engine.id}
                  style={[
                    styles.bubble,
                    selectedEngine === engine.id && styles.bubbleSelected
                  ]}
                  onPress={() => setSelectedEngine(engine.id)}
                  activeOpacity={0.7}
                >
                  <Text style={[
                    styles.bubbleText,
                    selectedEngine === engine.id && styles.bubbleTextSelected
                  ]}>
                    {engine.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Mileage */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Car size={20} color="#00ff88" />
              <Text style={styles.sectionTitle}>Current Mileage (km)</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="Enter mileage"
              placeholderTextColor="#666"
              value={mileage}
              onChangeText={setMileage}
              keyboardType="numeric"
            />
          </View>

          {/* VIN Number */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <FileText size={20} color="#00ff88" />
              <Text style={styles.sectionTitle}>VIN Number</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="Enter VIN number"
              placeholderTextColor="#666"
              value={vin}
              onChangeText={setVin}
              autoCapitalize="characters"
            />
          </View>

          {/* TÜV Date */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Calendar size={20} color="#00ff88" />
              <Text style={styles.sectionTitle}>TÜV Expiry Date</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="DD/MM/YYYY"
              placeholderTextColor="#666"
              value={tuvDate}
              onChangeText={setTuvDate}
            />
          </View>

          {/* Service History */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Wrench size={20} color="#00ff88" />
              <Text style={styles.sectionTitle}>Service History</Text>
            </View>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Add service history notes..."
              placeholderTextColor="#666"
              value={serviceHistory}
              onChangeText={setServiceHistory}
              multiline
              numberOfLines={4}
            />
          </View>

          {/* Video Placeholder */}
          <View style={styles.section}>
            <View style={styles.videoPlaceholder}>
              <Play size={40} color="#666" />
              <Text style={styles.videoPlaceholderText}>Video Tutorial</Text>
              <Text style={styles.videoPlaceholderSubtext}>Learn how to find your car details</Text>
            </View>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.continueButton}
            onPress={handleContinue}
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
    marginBottom: 30,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginLeft: 12,
  },
  colorsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  colorBubble: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: 'transparent',
  },
  colorBubbleSelected: {
    borderColor: '#00ff88',
  },
  colorName: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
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
  input: {
    backgroundColor: '#333',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    color: '#ffffff',
    fontSize: 16,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  videoPlaceholder: {
    backgroundColor: '#333',
    borderRadius: 12,
    padding: 40,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#444',
    borderStyle: 'dashed',
  },
  videoPlaceholderText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 16,
  },
  videoPlaceholderSubtext: {
    color: '#cccccc',
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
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
  continueButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
}); 