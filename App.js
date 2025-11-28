import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, View, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AuthStack from './src/navigation/AuthStack';
import AppDrawer from './src/navigation/AppDrawer';
import { styles } from './src/styles/globalStyles';
import { AuthContext } from './src/context/AuthContext';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const userData = await AsyncStorage.getItem('userData');
      if (userData) {
        // Verificar se os dados são válidos
        const parsed = JSON.parse(userData);
        if (parsed.email && parsed.password) {
          setIsAuthenticated(true);
        } else {
          // Limpar dados inválidos
          await AsyncStorage.removeItem('userData');
        }
      }
    } catch (error) {
      console.error('Erro ao verificar autenticação:', error);
      // Limpar dados corrompidos
      try {
        await AsyncStorage.removeItem('userData');
      } catch (e) {
        console.error('Erro ao limpar dados:', e);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (userData) => {
    try {
      // Garantir que os dados estão completos
      const completeUserData = {
        ...userData,
        progress: userData.progress || {
          coursesCompleted: 0,
          pathsCompleted: 0,
          totalHours: 0,
        },
        assessments: userData.assessments || [],
      };
      
      // Salvar dados do usuário
      await AsyncStorage.setItem('userData', JSON.stringify(completeUserData));
      setIsAuthenticated(true);
    } catch (error) {
      console.error('Erro ao salvar dados do usuário:', error);
      Alert.alert('Erro', 'Não foi possível fazer login. Tente novamente.');
    }
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('userData');
      setIsAuthenticated(false);
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#8B5CF6" />
      </View>
    );
  }

  return (
    <AuthContext.Provider value={{ onLogout: handleLogout }}>
      <NavigationContainer>
        <StatusBar style="light" />
        {isAuthenticated ? (
          <AppDrawer onLogout={handleLogout} />
        ) : (
          <AuthStack onLogin={handleLogin} />
        )}
      </NavigationContainer>
    </AuthContext.Provider>
  );
}

