import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, View, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AuthStack from './src/navigation/AuthStack';
import AppDrawer from './src/navigation/AppDrawer';
import { styles } from './src/styles/globalStyles';
import { AuthContext } from './src/context/AuthContext';
import { UserData } from './src/types';

export default function App(): JSX.Element {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async (): Promise<void> => {
    try {
      const userData = await AsyncStorage.getItem('userData');
      if (userData) {
        const parsed: UserData = JSON.parse(userData);
        if (parsed.email && parsed.password) {
          setIsAuthenticated(true);
        } else {
          await AsyncStorage.removeItem('userData');
        }
      }
    } catch (error) {
      console.error('Erro ao verificar autenticação:', error);
      try {
        await AsyncStorage.removeItem('userData');
      } catch (e) {
        console.error('Erro ao limpar dados:', e);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (userData: UserData): Promise<void> => {
    try {
      const completeUserData: UserData = {
        ...userData,
        progress: userData.progress || {
          coursesCompleted: 0,
          pathsCompleted: 0,
          totalHours: 0,
        },
        assessments: userData.assessments || [],
      };
      
      await AsyncStorage.setItem('userData', JSON.stringify(completeUserData));
      setIsAuthenticated(true);
    } catch (error) {
      console.error('Erro ao salvar dados do usuário:', error);
      Alert.alert('Erro', 'Não foi possível fazer login. Tente novamente.');
    }
  };

  const handleLogout = async (): Promise<void> => {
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

