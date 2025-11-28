import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { DrawerContentScrollView, DrawerContentComponentProps } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { styles, colors } from '../styles/globalStyles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserData } from '../types';

interface CustomDrawerContentProps extends DrawerContentComponentProps {
  onLogout: () => Promise<void>;
}

export default function CustomDrawerContent(props: CustomDrawerContentProps): JSX.Element {
  const [userData, setUserData] = useState<UserData | null>(null);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async (): Promise<void> => {
    try {
      const data = await AsyncStorage.getItem('userData');
      if (data) {
        setUserData(JSON.parse(data));
      }
    } catch (error) {
      console.error('Erro ao carregar dados do usuário:', error);
    }
  };

  const handleLogout = (): void => {
    Alert.alert(
      'Confirmar Logout',
      'Deseja realmente sair?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: () => {
            props.onLogout();
          },
        },
      ]
    );
  };

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={{
        flex: 1,
        backgroundColor: colors.surface,
      }}
    >
      <View style={{ padding: 20, borderBottomWidth: 1, borderBottomColor: colors.border }}>
        <View style={{ marginBottom: 12 }}>
          <Text style={[styles.title, { fontSize: 24, color: colors.primary }]}>
            SkillUpPlus
          </Text>
          <Text style={[styles.subtitle, { fontSize: 14, marginTop: -4 }]}>
            2030+
          </Text>
        </View>
        {userData && (
          <View>
            <Text style={{ color: colors.text, fontSize: 16, fontWeight: '600' }}>
              {userData.name}
            </Text>
            <Text style={{ color: colors.textSecondary, fontSize: 12 }}>
              {userData.email}
            </Text>
          </View>
        )}
      </View>

      <View style={{ flex: 1, paddingTop: 10 }}>
        <TouchableOpacity
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            padding: 16,
            borderRadius: 8,
            marginHorizontal: 12,
            marginVertical: 4,
            backgroundColor:
              props.state.index === 0 ? colors.primary + '20' : 'transparent',
          }}
          onPress={() => props.navigation.navigate('MainTabs')}
        >
          <Ionicons
            name="home-outline"
            size={24}
            color={props.state.index === 0 ? colors.primary : colors.textSecondary}
          />
          <Text
            style={{
              color: props.state.index === 0 ? colors.primary : colors.textSecondary,
              fontSize: 16,
              marginLeft: 12,
              fontWeight: props.state.index === 0 ? '600' : '400',
            }}
          >
            Início
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            padding: 16,
            borderRadius: 8,
            marginHorizontal: 12,
            marginVertical: 4,
            backgroundColor:
              props.state.index === 1 ? colors.primary + '20' : 'transparent',
          }}
          onPress={() => {
            props.navigation.navigate('MainTabs', {
              screen: 'Profile',
            });
          }}
        >
          <Ionicons
            name="person-outline"
            size={24}
            color={props.state.index === 1 ? colors.primary : colors.textSecondary}
          />
          <Text
            style={{
              color: props.state.index === 1 ? colors.primary : colors.textSecondary,
              fontSize: 16,
              marginLeft: 12,
              fontWeight: props.state.index === 1 ? '600' : '400',
            }}
          >
            Meu Perfil
          </Text>
        </TouchableOpacity>
      </View>

      <View style={{ padding: 20, borderTopWidth: 1, borderTopColor: colors.border }}>
        <TouchableOpacity
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            padding: 16,
            borderRadius: 8,
            backgroundColor: colors.error + '20',
          }}
          onPress={handleLogout}
        >
          <Ionicons name="log-out-outline" size={24} color={colors.error} />
          <Text
            style={{
              color: colors.error,
              fontSize: 16,
              marginLeft: 12,
              fontWeight: '600',
            }}
          >
            Sair
          </Text>
        </TouchableOpacity>
      </View>
    </DrawerContentScrollView>
  );
}

