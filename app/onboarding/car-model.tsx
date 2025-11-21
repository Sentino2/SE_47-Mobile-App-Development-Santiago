import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';

const carModels = [
  { id: '911', name: '911', type: 'Sports Car' },
  { id: 'gti', name: 'GTI', type: 'Hot Hatch' },
  { id: 'ibiza', name: 'Ibiza', type: 'Compact' },
  { id: 'm3', name: 'M3', type: 'Performance' },
  { id: 'c63', name: 'C63 AMG', type: 'Performance' },
  { id: 'rs6', name: 'RS6', type: 'Estate' },
  { id: 'model3', name: 'Model 3', type: 'Electric' },
  { id: 'civic', name: 'Civic', type: 'Compact' },
  { id: 'mustang', name: 'Mustang', type: 'Muscle Car' },
  { id: 'corvette', name: 'Corvette', type: 'Sports Car' },
  { id: 'prius', name: 'Prius', type: 'Hybrid' },
  { id: 'accord', name: 'Accord', type: 'Sedan' },
];

export default function CarModelScreen() {
  const [selectedModel, setSelectedModel] = useState('');

  const handleModelSelect = (modelId: string) => {
    setSelectedModel(modelId);
  };

  const handleContinue = () => {
    if (selectedModel) {
      router.push('./car-details');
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

        <View style={styles.header}>
          <Text style={styles.title}>Select your car model</Text>
          <Text style={styles.subtitle}>Choose the model that matches your vehicle</Text>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.modelsContainer}>
            {carModels.map((model) => (
              <TouchableOpacity
                key={model.id}
                style={[
                  styles.modelBubble,
                  selectedModel === model.id && styles.modelBubbleSelected
                ]}
                onPress={() => handleModelSelect(model.id)}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.modelName,
                  selectedModel === model.id && styles.modelNameSelected
                ]}>
                  {model.name}
                </Text>
                <Text style={[
                  styles.modelType,
                  selectedModel === model.id && styles.modelTypeSelected
                ]}>
                  {model.type}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity
            style={[
              styles.continueButton,
              !selectedModel && styles.continueButtonDisabled
            ]}
            onPress={handleContinue}
            disabled={!selectedModel}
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
  header: {
    paddingTop: 100,
    paddingHorizontal: 20,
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
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  modelsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingBottom: 20,
  },
  modelBubble: {
    width: '48%',
    backgroundColor: '#333',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    minHeight: 100,
    justifyContent: 'center',
  },
  modelBubbleSelected: {
    borderColor: '#00ff88',
    backgroundColor: 'rgba(0, 255, 136, 0.1)',
  },
  modelName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
    textAlign: 'center',
  },
  modelNameSelected: {
    color: '#00ff88',
  },
  modelType: {
    fontSize: 12,
    color: '#cccccc',
    textAlign: 'center',
  },
  modelTypeSelected: {
    color: '#00ff88',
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