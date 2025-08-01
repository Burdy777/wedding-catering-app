import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  Dimensions,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

interface FilterOverlayProps {
  visible: boolean;
  onClose: () => void;
  onApply: (filters: any) => void;
  currentFilters?: any;
}

const FilterOverlay: React.FC<FilterOverlayProps> = ({
  visible,
  onClose,
  onApply,
  currentFilters = {},
}) => {
  const [selectedCuisine, setSelectedCuisine] = useState(currentFilters.cuisine || '');
  const [selectedPrice, setSelectedPrice] = useState(currentFilters.price || '');
  const [selectedRating, setSelectedRating] = useState(currentFilters.rating || '');
  const [selectedLocation, setSelectedLocation] = useState(currentFilters.location || '');

  const cuisines = ['Français', 'Italien', 'Asiatique', 'Végétarien', 'Halal', 'Méditerranéen'];
  const prices = ['€', '€€', '€€€', '€€€€'];
  const ratings = ['4.5+', '4.0+', '3.5+', '3.0+'];
  const locations = ['Paris', 'Lyon', 'Marseille', 'Bordeaux', 'Toulouse', 'Nice'];

  const handleApply = () => {
    const filters = {
      cuisine: selectedCuisine,
      price: selectedPrice,
      rating: selectedRating,
      location: selectedLocation,
    };
    onApply(filters);
    onClose();
  };

  const handleReset = () => {
    setSelectedCuisine('');
    setSelectedPrice('');
    setSelectedRating('');
    setSelectedLocation('');
  };

  const renderFilterSection = (
    title: string,
    options: string[],
    selectedValue: string,
    onSelect: (value: string) => void
  ) => (
    <View style={styles.filterSection}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.optionsContainer}>
        {options.map((option) => (
          <TouchableOpacity
            key={option}
            style={[
              styles.optionButton,
              selectedValue === option && styles.optionButtonActive,
            ]}
            onPress={() => onSelect(selectedValue === option ? '' : option)}
          >
            <Text
              style={[
                styles.optionText,
                selectedValue === option && styles.optionTextActive,
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#fff" />
        
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color="#333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Filtres</Text>
          <TouchableOpacity onPress={handleReset} style={styles.resetButton}>
            <Text style={styles.resetText}>Réinitialiser</Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {renderFilterSection('Type de cuisine', cuisines, selectedCuisine, setSelectedCuisine)}
          {renderFilterSection('Prix', prices, selectedPrice, setSelectedPrice)}
          {renderFilterSection('Note minimum', ratings, selectedRating, setSelectedRating)}
          {renderFilterSection('Localisation', locations, selectedLocation, setSelectedLocation)}
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.applyButton} onPress={handleApply}>
            <LinearGradient
              colors={['#FF6B6B', '#FF8E8E']}
              style={styles.applyButtonGradient}
            >
              <Text style={styles.applyButtonText}>Appliquer les filtres</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  resetButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  resetText: {
    fontSize: 14,
    color: '#FF6B6B',
    fontWeight: '500',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  filterSection: {
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  optionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#e9ecef',
    marginBottom: 8,
  },
  optionButtonActive: {
    backgroundColor: '#FF6B6B',
    borderColor: '#FF6B6B',
  },
  optionText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  optionTextActive: {
    color: 'white',
  },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },
  applyButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  applyButtonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  applyButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default FilterOverlay; 