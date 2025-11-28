import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import MainTabs from './MainTabs';
import ProfileScreen from '../screens/ProfileScreen';
import CustomDrawerContent from '../components/CustomDrawerContent';

const Drawer = createDrawerNavigator();

export default function AppDrawer({ onLogout }) {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} onLogout={onLogout} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: '#1F2937',
          width: 280,
        },
        drawerActiveTintColor: '#8B5CF6',
        drawerInactiveTintColor: '#D1D5DB',
        drawerLabelStyle: {
          fontSize: 16,
          fontWeight: '500',
        },
      }}
    >
      <Drawer.Screen 
        name="MainTabs"
        options={{ title: 'Início' }}
      >
        {(props) => <MainTabs {...props} onLogout={onLogout} />}
      </Drawer.Screen>
      <Drawer.Screen 
        name="Profile"
        options={{ 
          title: 'Meu Perfil',
        }}
      >
        {(props) => <ProfileScreen {...props} onLogout={onLogout} />}
      </Drawer.Screen>
    </Drawer.Navigator>
  );
}

