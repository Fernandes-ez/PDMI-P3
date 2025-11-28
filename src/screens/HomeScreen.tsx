import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { styles, colors } from '../styles/globalStyles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ProgressBar from '../components/ProgressBar';
import { RootStackParamList } from '../navigation/MainTabs';
import { UserData, Course } from '../types';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'HomeMain'>;

interface HomeScreenProps {
  navigation: HomeScreenNavigationProp;
}

interface RecentCourse {
  id: number;
  title: string;
  category: string;
  progress: number;
  thumbnail: string;
}

interface QuickStat {
  label: string;
  value: number;
  icon: string;
}

export default function HomeScreen({ navigation }: HomeScreenProps): JSX.Element {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [recentCourses, setRecentCourses] = useState<RecentCourse[]>([]);

  useEffect(() => {
    loadUserData();
    loadRecentCourses();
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

  const loadRecentCourses = async (): Promise<void> => {
    try {
      const data = await AsyncStorage.getItem('recentCourses');
      if (data) {
        setRecentCourses(JSON.parse(data));
      } else {
        setRecentCourses([
          {
            id: 1,
            title: 'Introdução à Inteligência Artificial',
            category: 'IA',
            progress: 45,
            thumbnail: '🤖',
          },
          {
            id: 2,
            title: 'Gestão de Projetos Ágeis',
            category: 'Gestão',
            progress: 30,
            thumbnail: '📊',
          },
        ]);
      }
    } catch (error) {
      console.error('Erro ao carregar cursos recentes:', error);
    }
  };

  const quickStats: QuickStat[] = [
    { label: 'Cursos Concluídos', value: userData?.progress?.coursesCompleted || 0, icon: '🎓' },
    { label: 'Horas Estudadas', value: userData?.progress?.totalHours || 0, icon: '⏱️' },
    { label: 'Trilhas Ativas', value: userData?.progress?.pathsCompleted || 0, icon: '🗺️' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={{ marginBottom: 24 }}>
          <View style={{ alignItems: 'center', marginBottom: 16 }}>
            <View
              style={{
                width: 80,
                height: 80,
                borderRadius: 40,
                backgroundColor: colors.primary,
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: 12,
                overflow: 'hidden',
              }}
            >
              <Image
                source={{
                  uri: 'https://via.placeholder.com/80x80/8B5CF6/FFFFFF?text=📚',
                }}
                style={{
                  width: 80,
                  height: 80,
                }}
                resizeMode="cover"
              />
            </View>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.title, { fontSize: 24 }]}>
                Olá, {userData?.name?.split(' ')[0] || 'Usuário'}! 👋
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => navigation.navigate('ProfileTab' as any)}
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: colors.primary + '30',
                alignItems: 'center',
                justifyContent: 'center',
                marginLeft: 12,
              }}
            >
              <Ionicons name="person" size={20} color={colors.primary} />
            </TouchableOpacity>
          </View>
          <Text style={styles.subtitle}>
            Continue sua jornada de aprendizado
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={[styles.cardTitle, { marginBottom: 16 }]}>
            Seu Progresso Geral
          </Text>
          <ProgressBar
            progress={
              userData?.progress?.coursesCompleted
                ? (userData.progress.coursesCompleted / 10) * 100
                : 0
            }
            height={12}
          />
          <Text style={[styles.cardText, { marginTop: 8 }]}>
            {userData?.progress?.coursesCompleted || 0} de 10 cursos concluídos
          </Text>
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 }}>
          {quickStats.map((stat, index) => (
            <View
              key={index}
              style={[
                styles.card,
                {
                  flex: 1,
                  marginHorizontal: 4,
                  padding: 12,
                  alignItems: 'center',
                },
              ]}
            >
              <Text style={{ fontSize: 24, marginBottom: 4 }}>{stat.icon}</Text>
              <Text style={[styles.cardTitle, { fontSize: 20, marginBottom: 4 }]}>
                {stat.value}
              </Text>
              <Text style={[styles.cardText, { fontSize: 10, textAlign: 'center' }]}>
                {stat.label}
              </Text>
            </View>
          ))}
        </View>

        <View style={{ marginBottom: 16 }}>
          <View style={styles.row}>
            <Text style={styles.cardTitle}>Continue Estudando</Text>
            <TouchableOpacity onPress={() => navigation.navigate('CoursesMain' as any)}>
              <Text style={{ color: colors.primary, fontSize: 14 }}>Ver todos</Text>
            </TouchableOpacity>
          </View>
        </View>

        {recentCourses.length > 0 ? (
          recentCourses.map((course) => (
            <TouchableOpacity
              key={course.id}
              style={styles.card}
              onPress={() =>
                navigation.navigate('CoursesMain' as any, {
                  screen: 'CourseDetail',
                  params: { courseId: course.id },
                })
              }
            >
              <View style={styles.row}>
                <Text style={{ fontSize: 40, marginRight: 12 }}>{course.thumbnail}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>{course.title}</Text>
                  <Text style={[styles.cardText, { fontSize: 12, marginBottom: 8 }]}>
                    {course.category}
                  </Text>
                  <ProgressBar progress={course.progress} height={6} />
                  <Text style={[styles.cardText, { fontSize: 12, marginTop: 4 }]}>
                    {course.progress}% concluído
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>
              Nenhum curso em andamento. Explore nossos cursos!
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={[
            styles.card,
            {
              backgroundColor: colors.primary + '20',
              borderColor: colors.primary,
              marginTop: 16,
              marginBottom: 16,
            },
          ]}
          onPress={() => navigation.navigate('SelfAssessment')}
        >
          <View style={styles.row}>
            <Text style={{ fontSize: 40, marginRight: 16 }}>📊</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.cardTitle, { color: colors.primary }]}>
                Autoavaliação de Competências
              </Text>
              <Text style={[styles.cardText, { fontSize: 12, marginTop: 4 }]}>
                Descubra seu nível e receba recomendações personalizadas
              </Text>
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { marginTop: 8, marginBottom: 32 }]}
          onPress={() => navigation.navigate('PathsMain' as any)}
        >
          <Text style={styles.buttonText}>Explorar Trilhas de Aprendizado</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

