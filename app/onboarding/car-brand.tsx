import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  TextInput,
  Image,
  FlatList,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, Search } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

// Car brands data (alphabetically sorted)
const carBrands = [
  { name: 'Abarth', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/abarth.png') },
  { name: 'Acura', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/acura.png') },
  { name: 'Alfa Romeo', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/alfa-romeo.png') },
  { name: 'Aston Martin', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/aston-martin.png') },
  { name: 'Audi', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/audi.png') },
  { name: 'Bentley', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/bentley.png') },
  { name: 'BMW', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/bmw.png') },
  { name: 'Bugatti', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/bugatti.png') },
  { name: 'Buick', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/buick.png') },
  { name: 'Cadillac', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/cadillac.png') },
  { name: 'Chevrolet', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/chevrolet.png') },
  { name: 'Chrysler', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/chrysler.png') },
  { name: 'Citroën', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/citroen.png') },
  { name: 'Dodge', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/dodge.png') },
  { name: 'Ferrari', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/ferrari.png') },
  { name: 'Fiat', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/fiat.png') },
  { name: 'Ford', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/ford.png') },
  { name: 'Honda', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/honda.png') },
  { name: 'Hyundai', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/hyundai.png') },
  { name: 'Infiniti', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/infiniti.png') },
  { name: 'Jaguar', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/jaguar.png') },
  { name: 'Jeep', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/jeep.png') },
  { name: 'Kia', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/kia.png') },
  { name: 'Lamborghini', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/lamborghini.png') },
  { name: 'Land Rover', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/land-rover.png') },
  { name: 'Lexus', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/lexus.png') },
  { name: 'Lincoln', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/lincoln.png') },
  { name: 'Lotus', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/lotus.png') },
  { name: 'Maserati', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/maserati.png') },
  { name: 'Mazda', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/mazda.png') },
  { name: 'McLaren', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/mclaren.png') },
  { name: 'Mercedes-Benz', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/mercedes-benz.png') },
  { name: 'Mini', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/mini.png') },
  { name: 'Mitsubishi', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/mitsubishi.png') },
  { name: 'Nissan', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/nissan.png') },
  { name: 'Opel', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/opel.png') },
  { name: 'Peugeot', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/peugeot.png') },
  { name: 'Porsche', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/porsche.png') },
  { name: 'Renault', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/renault.png') },
  { name: 'Rolls-Royce', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/rolls-royce.png') },
  { name: 'Saab', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/saab.png') },
  { name: 'Seat', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/seat.png') },
  { name: 'Škoda', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/skoda.png') },
  { name: 'Smart', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/smart.png') },
  { name: 'Subaru', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/subaru.png') },
  { name: 'Suzuki', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/suzuki.png') },
  { name: 'Tesla', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/tesla.png') },
  { name: 'Toyota', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/toyota.png') },
  { name: 'Volkswagen', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/volkswagen.png') },
  { name: 'Volvo', logo: require('../../car storage/car-logos-dataset-master/logos/optimized/volvo.png') },
];

export default function CarBrandScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');

  const filteredBrands = useMemo(() => {
    return carBrands.filter(brand =>
      brand.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleBrandSelect = (brandName: string) => {
    setSelectedBrand(brandName);
    // Navigate to car model selection with the selected brand
    router.push('./car-model');
  };

  const renderBrandItem = ({ item }: { item: typeof carBrands[0] }) => (
    <TouchableOpacity
      style={[
        styles.brandItem,
        selectedBrand === item.name && styles.selectedBrandItem
      ]}
      onPress={() => handleBrandSelect(item.name)}
    >
      <Image source={item.logo} style={styles.brandLogo} resizeMode="contain" />
      <Text style={styles.brandName}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <LinearGradient
      colors={['rgba(255, 140, 0, 0.15)', 'rgba(255, 140, 0, 0.08)', '#1a1a1a', '#2d2d2d']}
      style={styles.container}
    >
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <ArrowLeft size={20} color="#ffffff" />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title}>Let's get to know your car</Text>
        <Text style={styles.subtitle}>Select your car brand</Text>

        <View style={styles.searchContainer}>
          <Search size={16} color="#888888" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search car brands..."
            placeholderTextColor="#888888"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <FlatList
          data={filteredBrands}
          renderItem={renderBrandItem}
          keyExtractor={(item) => item.name}
          numColumns={3}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.brandsGrid}
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 60 : 40,
    left: Math.max(20, width * 0.05),
    zIndex: 1,
    padding: 8,
  },
  content: {
    flex: 1,
    paddingHorizontal: Math.max(20, width * 0.05),
    paddingTop: Platform.OS === 'ios' ? 120 : 100,
  },
  title: {
    fontSize: Math.max(20, width * 0.06),
    fontWeight: '400',
    color: '#ffffff',
    marginBottom: Math.max(8, height * 0.01),
    textAlign: 'left',
    letterSpacing: -0.2,
  },
  subtitle: {
    fontSize: Math.max(12, width * 0.035),
    color: '#cccccc',
    marginBottom: Math.max(25, height * 0.03),
    fontWeight: '300',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: Math.max(8, width * 0.02),
    paddingHorizontal: Math.max(12, width * 0.03),
    marginBottom: Math.max(25, height * 0.03),
    borderWidth: 0.5,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  searchIcon: {
    marginRight: Math.max(8, width * 0.02),
  },
  searchInput: {
    flex: 1,
    color: '#ffffff',
    fontSize: Math.max(12, width * 0.035),
    paddingVertical: Math.max(12, height * 0.015),
    fontWeight: '300',
  },
  brandsGrid: {
    paddingBottom: Math.max(100, height * 0.12),
  },
  brandItem: {
    flex: 1,
    alignItems: 'center',
    padding: Math.max(12, width * 0.03),
    margin: Math.max(4, width * 0.01),
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: Math.max(8, width * 0.02),
    borderWidth: 0.5,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    minHeight: Math.max(80, height * 0.1),
    justifyContent: 'center',
  },
  selectedBrandItem: {
    borderColor: '#FF8C00',
    backgroundColor: 'rgba(255, 140, 0, 0.1)',
  },
  brandLogo: {
    width: Math.max(40, width * 0.1),
    height: Math.max(40, width * 0.1),
    marginBottom: Math.max(6, height * 0.008),
  },
  brandName: {
    color: '#ffffff',
    fontSize: Math.max(10, width * 0.025),
    fontWeight: '300',
    textAlign: 'center',
  },
}); 