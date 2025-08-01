import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
  StatusBar,
  FlatList,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import FilterOverlay from '../components/FilterOverlay';
import CatererDetailScreen from './CatererDetailScreen';

const { width, height } = Dimensions.get('window');

interface Caterer {
  id: string;
  name: string;
  description: string;
  image: string;
  rating: number;
  price: string;
  cuisine: string;
  location: string;
  isFavorite: boolean;
  isTopRated: boolean;
}

interface HomeScreenProps {
  onLogout?: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onLogout }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('Tous');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [showFilterOverlay, setShowFilterOverlay] = useState(false);
  const [currentFilters, setCurrentFilters] = useState({});
  const [showDetailScreen, setShowDetailScreen] = useState(false);
  const [selectedCaterer, setSelectedCaterer] = useState<any>(null);

  const filters = ['Tous', 'Français', 'Italien', 'Asiatique', 'Végétarien', 'Halal'];

  const caterers: Caterer[] = [
    {
      id: '1',
      name: 'Le Gourmet Parisien',
      description: 'Cuisine française raffinée pour vos événements d\'exception',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      rating: 4.9,
      price: '€€€',
      cuisine: 'Français',
      location: 'Paris',
      isFavorite: false,
      isTopRated: true,
    },
    {
      id: '2',
      name: 'Dolce Vita',
      description: 'Saveurs authentiques d\'Italie pour votre mariage',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      rating: 4.8,
      price: '€€',
      cuisine: 'Italien',
      location: 'Lyon',
      isFavorite: true,
      isTopRated: true,
    },
    {
      id: '3',
      name: 'Sakura Sushi',
      description: 'Cuisine japonaise moderne et élégante',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      rating: 4.7,
      price: '€€€',
      cuisine: 'Asiatique',
      location: 'Marseille',
      isFavorite: false,
      isTopRated: true,
    },
    {
      id: '4',
      name: 'Green Garden',
      description: 'Cuisine végétarienne créative et colorée',
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      rating: 4.6,
      price: '€€',
      cuisine: 'Végétarien',
      location: 'Bordeaux',
      isFavorite: true,
      isTopRated: false,
    },
    {
      id: '5',
      name: 'Oasis Halal',
      description: 'Cuisine halal traditionnelle et moderne',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      rating: 4.5,
      price: '€€',
      cuisine: 'Halal',
      location: 'Toulouse',
      isFavorite: false,
      isTopRated: false,
    },
  ];

  const toggleFavorite = (catererId: string) => {
    setFavorites(prev => 
      prev.includes(catererId) 
        ? prev.filter(id => id !== catererId)
        : [...prev, catererId]
    );
  };

  const filteredCaterers = caterers.filter(caterer => {
    const matchesSearch = caterer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         caterer.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'Tous' || caterer.cuisine === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const handleCatererPress = (caterer: Caterer) => {
    // Créer un objet détaillé pour la page de détails
    const detailedCaterer = {
      id: caterer.id,
      name: caterer.name,
      description: caterer.description,
      longDescription: `Chez ${caterer.name}, nous nous engageons à créer des expériences culinaires inoubliables pour vos événements les plus importants. Notre équipe de chefs passionnés utilise les meilleurs ingrédients locaux et saisonniers pour créer des plats qui racontent votre histoire.`,
      images: [
        caterer.image,
        'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      ],
      rating: caterer.rating,
      reviewCount: Math.floor(Math.random() * 100) + 50,
      price: caterer.price,
      cuisine: caterer.cuisine,
      location: caterer.location,
      experience: 'Plus de 10 ans d\'expérience dans la restauration événementielle. Spécialisés dans les mariages, anniversaires et événements d\'entreprise.',
      specialties: ['Cuisine traditionnelle', 'Plats végétariens', 'Desserts maison', 'Service traiteur'],
      services: [
        'Préparation sur place',
        'Service complet',
        'Décoration de table',
        'Gestion des boissons',
        'Nettoyage inclus',
      ],
      contact: {
        phone: '+33 1 23 45 67 89',
        email: 'contact@' + caterer.name.toLowerCase().replace(/\s+/g, '') + '.fr',
        website: 'www.' + caterer.name.toLowerCase().replace(/\s+/g, '') + '.fr',
      },
      availability: {
        monday: true,
        tuesday: true,
        wednesday: true,
        thursday: true,
        friday: true,
        saturday: true,
        sunday: true,
      },
    };
    
    setSelectedCaterer(detailedCaterer);
    setShowDetailScreen(true);
  };

  const handleFilterApply = (filters: any) => {
    setCurrentFilters(filters);
    // Ici vous pourriez appliquer les filtres avancés
    console.log('Filtres appliqués:', filters);
  };

  const handleContact = () => {
    Alert.alert('Contact', 'Fonctionnalité de contact à implémenter');
  };

  const handleBook = () => {
    Alert.alert('Réservation', 'Fonctionnalité de réservation à implémenter');
  };

  const renderCatererCard = ({ item }: { item: Caterer }) => (
    <TouchableOpacity style={styles.card} onPress={() => handleCatererPress(item)}>
      <View style={styles.cardImageContainer}>
        <Image source={{ uri: item.image }} style={styles.cardImage} />
        <TouchableOpacity 
          style={styles.favoriteButton}
          onPress={() => toggleFavorite(item.id)}
        >
          <Ionicons 
            name={favorites.includes(item.id) ? "heart" : "heart-outline"} 
            size={20} 
            color={favorites.includes(item.id) ? "#FF6B6B" : "white"} 
          />
        </TouchableOpacity>
        {item.isTopRated && (
          <View style={styles.topRatedBadge}>
            <Ionicons name="star" size={16} color="#FFD700" />
            <Text style={styles.topRatedText}>Top</Text>
          </View>
        )}
      </View>
      
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>{item.name}</Text>
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={16} color="#FFD700" />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
        </View>
        
        <Text style={styles.cardDescription}>{item.description}</Text>
        
        <View style={styles.cardFooter}>
          <View style={styles.cuisineTag}>
            <Text style={styles.cuisineText}>{item.cuisine}</Text>
          </View>
          <Text style={styles.priceText}>{item.price}</Text>
          <Text style={styles.locationText}>{item.location}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  if (showDetailScreen && selectedCaterer) {
    return (
      <CatererDetailScreen
        caterer={selectedCaterer}
        onBack={() => setShowDetailScreen(false)}
        onContact={handleContact}
        onBook={handleBook}
      />
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Header */}
      <LinearGradient
        colors={['#FF6B6B', '#FF8E8E']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.welcomeText}>Bonjour !</Text>
            <Text style={styles.subtitleText}>Trouvez votre traiteur idéal</Text>
          </View>
          <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
            <Ionicons name="log-out-outline" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Barre de recherche */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Rechercher un traiteur..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color="#666" />
            </TouchableOpacity>
          )}
        </View>
        
        {/* Bouton Filtrer */}
        <TouchableOpacity 
          style={styles.filterButton}
          onPress={() => setShowFilterOverlay(true)}
        >
          <Ionicons name="options-outline" size={20} color="#FF6B6B" />
          <Text style={styles.filterButtonText}>Filtrer</Text>
        </TouchableOpacity>
      </View>

      {/* Filtres */}
      <View style={styles.filtersContainer}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersScroll}
        >
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterChip,
                selectedFilter === filter && styles.filterButtonActive
              ]}
              onPress={() => setSelectedFilter(filter)}
            >
              <Text style={[
                styles.filterText,
                selectedFilter === filter && styles.filterTextActive
              ]}>
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Liste des traiteurs */}
      <FlatList
        data={filteredCaterers}
        renderItem={renderCatererCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.cardsContainer}
        showsVerticalScrollIndicator={false}
      />

      {/* Overlay de filtres */}
      <FilterOverlay
        visible={showFilterOverlay}
        onClose={() => setShowFilterOverlay(false)}
        onApply={handleFilterApply}
        currentFilters={currentFilters}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  subtitleText: {
    fontSize: 16,
    color: 'white',
    opacity: 0.9,
  },
  logoutButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 50,
    borderWidth: 1,
    borderColor: '#e9ecef',
    marginRight: 10,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#FF6B6B',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF6B6B',
    marginLeft: 6,
  },
  filtersContainer: {
    backgroundColor: 'white',
    paddingVertical: 15,
  },
  filtersScroll: {
    paddingHorizontal: 20,
  },
  filterChip: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f8f9fa',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  filterButtonActive: {
    backgroundColor: '#FF6B6B',
    borderColor: '#FF6B6B',
  },
  filterText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  filterTextActive: {
    color: 'white',
  },
  cardsContainer: {
    padding: 20,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  cardImageContainer: {
    position: 'relative',
    height: 200,
  },
  cardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  favoriteButton: {
    position: 'absolute',
    top: 15,
    right: 15,
    width: 35,
    height: 35,
    borderRadius: 17.5,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  topRatedBadge: {
    position: 'absolute',
    top: 15,
    left: 15,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  topRatedText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  cardContent: {
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginLeft: 4,
  },
  cardDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cuisineTag: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  cuisineText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  priceText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#28a745',
  },
  locationText: {
    fontSize: 12,
    color: '#666',
  },
});

export default HomeScreen; 