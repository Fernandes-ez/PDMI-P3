import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import CoursesScreen from '../screens/CoursesScreen';
import LearningPathsScreen from '../screens/LearningPathsScreen';
import ProgressScreen from '../screens/ProgressScreen';
import ProfileScreen from '../screens/ProfileScreen';
import CourseDetailScreen from '../screens/CourseDetailScreen';
import PathDetailScreen from '../screens/PathDetailScreen';
import SelfAssessmentScreen from '../screens/SelfAssessmentScreen';
import { colors } from '../styles/globalStyles';

export type RootStackParamList = {
  HomeMain: undefined;
  SelfAssessment: undefined;
  CoursesMain: undefined;
  CourseDetail: { courseId: number };
  PathsMain: undefined;
  PathDetail: { pathId: number };
  ProgressMain: undefined;
  ProfileMain: undefined;
};

export type TabParamList = {
  Home: undefined;
  Courses: undefined;
  Paths: undefined;
  Progress: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createStackNavigator<RootStackParamList>();

interface MainTabsProps {
  onLogout: () => Promise<void>;
}

function HomeStack(): JSX.Element {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1F2937',
        },
        headerTintColor: '#F9FAFB',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="HomeMain" 
        component={HomeScreen}
        options={{ title: 'SkillUpPlus 2030+' }}
      />
      <Stack.Screen 
        name="SelfAssessment" 
        component={SelfAssessmentScreen}
        options={{ title: 'Autoavaliação' }}
      />
    </Stack.Navigator>
  );
}

function CoursesStack(): JSX.Element {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1F2937',
        },
        headerTintColor: '#F9FAFB',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="CoursesMain" 
        component={CoursesScreen}
        options={{ title: 'Cursos' }}
      />
      <Stack.Screen 
        name="CourseDetail" 
        component={CourseDetailScreen}
        options={{ title: 'Detalhes do Curso' }}
      />
    </Stack.Navigator>
  );
}

function LearningPathsStack(): JSX.Element {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1F2937',
        },
        headerTintColor: '#F9FAFB',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="PathsMain" 
        component={LearningPathsScreen}
        options={{ title: 'Trilhas de Aprendizado' }}
      />
      <Stack.Screen 
        name="PathDetail" 
        component={PathDetailScreen}
        options={{ title: 'Detalhes da Trilha' }}
      />
    </Stack.Navigator>
  );
}

function ProgressStack(): JSX.Element {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1F2937',
        },
        headerTintColor: '#F9FAFB',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="ProgressMain" 
        component={ProgressScreen}
        options={{ title: 'Meu Progresso' }}
      />
    </Stack.Navigator>
  );
}

function ProfileStack({ onLogout }: MainTabsProps): JSX.Element {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1F2937',
        },
        headerTintColor: '#F9FAFB',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="ProfileMain"
        options={{ title: 'Meu Perfil' }}
      >
        {(props) => <ProfileScreen {...props} onLogout={onLogout} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

export default function MainTabs({ onLogout }: MainTabsProps): JSX.Element {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Courses') {
            iconName = focused ? 'library' : 'library-outline';
          } else if (route.name === 'Paths') {
            iconName = focused ? 'layers' : 'layers-outline';
          } else if (route.name === 'Progress') {
            iconName = focused ? 'stats-chart' : 'stats-chart-outline';
          } else {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName as any} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: 1,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeStack}
        options={{ tabBarLabel: 'Início' }}
      />
      <Tab.Screen 
        name="Courses" 
        component={CoursesStack}
        options={{ tabBarLabel: 'Cursos' }}
      />
      <Tab.Screen 
        name="Paths" 
        component={LearningPathsStack}
        options={{ tabBarLabel: 'Trilhas' }}
      />
      <Tab.Screen 
        name="Progress" 
        component={ProgressStack}
        options={{ tabBarLabel: 'Progresso' }}
      />
      <Tab.Screen 
        name="Profile" 
        options={{ title: 'Perfil', tabBarLabel: 'Perfil' }}
      >
        {(props) => <ProfileStack {...props} onLogout={onLogout} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

