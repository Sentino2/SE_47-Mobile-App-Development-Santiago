import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Dimensions, ScrollView, Image, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';

const { width, height } = Dimensions.get('window');

const slides = [
  {
    id: 1,
    image: require('@/assets/images/getstarted1.png'),
    title: 'Beyond the road',
    subtitle: 'Stay in the loop and discover new articles and exclusive events',
  },
  {
    id: 2,
    image: require('@/assets/images/blurred-nightlights-city.jpg'),
    title: 'Proactive Care',
    subtitle: 'Never miss a service appointment with automated reminders',
  },
  {
    id: 3,
    image: require('@/assets/images/details-car-with-sunset-sky-reflecting-it.jpg'),
    title: 'Data Driven',
    subtitle: 'Get detailed analytics about your car\'s performance and efficiency',
  }
];

export default function WelcomeScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);

  const handleScroll = (event: any) => {
    const contentOffset = event.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffset / width);
    setCurrentIndex(index);
  };

  const scrollToIndex = (index: number) => {
    scrollViewRef.current?.scrollTo({
      x: index * width,
      animated: true,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.sliderContainer}>
        <ScrollView
          ref={scrollViewRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          contentContainerStyle={styles.scrollContent}
        >
          {slides.map((slide, index) => (
            <View key={slide.id} style={styles.slide}>
              <Image source={slide.image} style={styles.backgroundImage} />
              <LinearGradient
                colors={['rgba(255,69,0,0.2)', 'rgba(0,0,0,0.9)']}
                style={styles.overlay}
              >
                <View style={styles.content}>
                  <View style={styles.textContainer}>
                    <Text style={styles.title}>{slide.title}</Text>
                    <Text style={styles.subtitle}>{slide.subtitle}</Text>
                  </View>
                </View>
              </LinearGradient>
            </View>
          ))}
        </ScrollView>

        {/* Pagination Dots */}
        <View style={styles.paginationContainer}>
          {slides.map((_, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.paginationDot,
                currentIndex === index && styles.paginationDotActive
              ]}
              onPress={() => scrollToIndex(index)}
            />
          ))}
        </View>

        {/* Get Started Button */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push('./auth')}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Log in or register</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  sliderContainer: {
    flex: 1,
    position: 'relative',
  },
  scrollContent: {
    flexGrow: 1,
  },
  slide: {
    width,
    height: '100%',
    position: 'relative',
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-end',
  },
  content: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: Platform.OS === 'ios' ? 120 : 100,
    paddingHorizontal: Math.max(30, width * 0.08),
  },
  textContainer: {
    alignItems: 'flex-start',
    width: '100%',
  },
  title: {
    fontSize: Math.max(28, width * 0.08),
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: Math.max(12, height * 0.015),
    textAlign: 'left',
    letterSpacing: -0.5,
    lineHeight: Math.max(32, width * 0.09),
  },
  subtitle: {
    fontSize: Math.max(14, width * 0.04),
    color: '#ffffff',
    textAlign: 'left',
    lineHeight: Math.max(18, width * 0.05),
    opacity: 0.9,
    fontWeight: '400',
    marginBottom: Math.max(20, height * 0.025),
  },
  paginationContainer: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 130 : 110,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  paginationDot: {
    width: Math.max(6, width * 0.015),
    height: Math.max(6, width * 0.015),
    borderRadius: Math.max(3, width * 0.008),
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginHorizontal: Math.max(3, width * 0.008),
  },
  paginationDotActive: {
    backgroundColor: '#ffffff',
    width: Math.max(18, width * 0.045),
  },
  buttonContainer: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 50 : 40,
    left: Math.max(30, width * 0.08),
    right: Math.max(30, width * 0.08),
  },
  button: {
    backgroundColor: 'transparent',
    paddingVertical: Math.max(16, height * 0.02),
    paddingHorizontal: Math.max(24, width * 0.06),
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: Math.max(48, height * 0.06),
  },
  buttonText: {
    color: '#ffffff',
    fontSize: Math.max(16, width * 0.045),
    fontWeight: '600',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
}); 