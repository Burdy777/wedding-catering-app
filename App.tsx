import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Alert } from 'react-native';
import SplashScreen from './src/screens/SplashScreen';
import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';

type ScreenType = 'splash' | 'login' | 'home';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('splash');

  const handleSkip = () => {
    setCurrentScreen('login');
  };

  const handleBackToSplash = () => {
    setCurrentScreen('splash');
  };

  const handleLogin = (email: string, password: string) => {
    // Simulation de connexion
    if (email && password) {
      Alert.alert('Succès', 'Connexion réussie !');
      setCurrentScreen('home');
    } else {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
    }
  };

  const handleGoogleLogin = () => {
    // Simulation de connexion Google
    Alert.alert('Succès', 'Connexion Google réussie !');
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    Alert.alert(
      'Déconnexion',
      'Êtes-vous sûr de vouloir vous déconnecter ?',
      [
        {
          text: 'Annuler',
          style: 'cancel',
        },
        {
          text: 'Déconnexion',
          style: 'destructive',
          onPress: () => {
            setCurrentScreen('login');
          },
        },
      ]
    );
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onSkip={handleSkip} />;
      case 'login':
        return (
          <LoginScreen
            onLogin={handleLogin}
            onGoogleLogin={handleGoogleLogin}
            onBack={handleBackToSplash}
          />
        );
      case 'home':
        return <HomeScreen onLogout={handleLogout} />;
      default:
        return <SplashScreen onSkip={handleSkip} />;
    }
  };

  return renderScreen();
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    color: '#666',
  },
  message: {
    fontSize: 18,
    textAlign: 'center',
    color: '#FF6B6B',
    fontWeight: '600',
  },
});
