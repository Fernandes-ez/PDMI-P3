import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { styles, colors } from '../styles/globalStyles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ProgressBar from '../components/ProgressBar';
import { RootStackParamList } from '../navigation/MainTabs';
import { Course } from '../types';

type CourseDetailScreenRouteProp = RouteProp<RootStackParamList, 'CourseDetail'>;
type CourseDetailScreenNavigationProp = StackNavigationProp<RootStackParamList, 'CourseDetail'>;

interface CourseDetailScreenProps {
  route: CourseDetailScreenRouteProp;
  navigation: CourseDetailScreenNavigationProp;
}

interface Module {
  id: number;
  title: string;
  duration: string;
  completed: boolean;
}

export default function CourseDetailScreen({ route, navigation }: CourseDetailScreenProps): JSX.Element {
  const { courseId } = route.params;
  const [course, setCourse] = useState<Course | null>(null);
  const [userProgress, setUserProgress] = useState<number>(0);

  useEffect(() => {
    loadCourse();
    loadProgress();
  }, [courseId]);

  const loadCourse = async (): Promise<void> => {
    try {
      const data = await AsyncStorage.getItem('courses');
      if (data) {
        const courses: Course[] = JSON.parse(data);
        const foundCourse = courses.find((c) => c.id === courseId);
        setCourse(foundCourse || null);
      }
    } catch (error) {
      console.error('Erro ao carregar curso:', error);
    }
  };

  const loadProgress = async (): Promise<void> => {
    try {
      const progressData = await AsyncStorage.getItem(`courseProgress_${courseId}`);
      if (progressData) {
        setUserProgress(parseInt(progressData));
      } else if (course) {
        setUserProgress(course.progress || 0);
      }
    } catch (error) {
      console.error('Erro ao carregar progresso:', error);
    }
  };

  useEffect(() => {
    if (course) {
      loadProgress();
    }
  }, [course]);

  const handleStartCourse = async (): Promise<void> => {
    try {
      await AsyncStorage.setItem(`courseProgress_${courseId}`, '0');
      setUserProgress(0);
      Alert.alert('Sucesso', 'Curso iniciado! Continue seus estudos.');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível iniciar o curso.');
    }
  };

  const handleUpdateProgress = async (newProgress: number): Promise<void> => {
    try {
      await AsyncStorage.setItem(`courseProgress_${courseId}`, newProgress.toString());
      setUserProgress(newProgress);
      if (newProgress >= 100) {
        Alert.alert('Parabéns!', 'Você concluiu este curso!');
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível atualizar o progresso.');
    }
  };

  if (!course) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <Text style={{ color: colors.text }}>Carregando...</Text>
      </View>
    );
  }

  const modules: Module[] = [
    { id: 1, title: 'Módulo 1: Introdução', duration: '2h', completed: userProgress > 25 },
    { id: 2, title: 'Módulo 2: Conceitos Fundamentais', duration: '2h', completed: userProgress > 50 },
    { id: 3, title: 'Módulo 3: Práticas Avançadas', duration: '2h', completed: userProgress > 75 },
    { id: 4, title: 'Módulo 4: Projeto Final', duration: '2h', completed: userProgress >= 100 },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={{ alignItems: 'center', marginBottom: 24 }}>
          <Text style={{ fontSize: 80, marginBottom: 16 }}>{course.thumbnail}</Text>
          <Text style={styles.title}>{course.title}</Text>
          <View
            style={{
              flexDirection: 'row',
              marginTop: 12,
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            <View
              style={{
                backgroundColor: colors.primary + '30',
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 6,
                margin: 4,
              }}
            >
              <Text style={{ color: colors.primary, fontSize: 12 }}>{course.category}</Text>
            </View>
            <View
              style={{
                backgroundColor: colors.border,
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 6,
                margin: 4,
              }}
            >
              <Text style={{ color: colors.textSecondary, fontSize: 12 }}>
                {course.level}
              </Text>
            </View>
            <View
              style={{
                backgroundColor: colors.border,
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 6,
                margin: 4,
              }}
            >
              <Text style={{ color: colors.textSecondary, fontSize: 12 }}>
                {course.duration}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Sobre o Curso</Text>
          <Text style={styles.cardText}>{course.description}</Text>
        </View>

        {userProgress > 0 && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Seu Progresso</Text>
            <ProgressBar progress={userProgress} height={12} showLabel={true} />
          </View>
        )}

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Estrutura do Curso</Text>
          {modules.map((module, index) => (
            <View
              key={module.id}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 12,
                borderBottomWidth: index < modules.length - 1 ? 1 : 0,
                borderBottomColor: colors.border,
              }}
            >
              <View
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  backgroundColor: module.completed ? colors.success : colors.border,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 12,
                }}
              >
                {module.completed && (
                  <Text style={{ color: colors.white, fontSize: 12 }}>✓</Text>
                )}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ color: colors.text, fontSize: 14 }}>{module.title}</Text>
                <Text style={{ color: colors.textSecondary, fontSize: 12 }}>
                  {module.duration}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View style={{ marginTop: 16, marginBottom: 32 }}>
          {userProgress === 0 ? (
            <TouchableOpacity style={styles.button} onPress={handleStartCourse}>
              <Text style={styles.buttonText}>Iniciar Curso</Text>
            </TouchableOpacity>
          ) : userProgress < 100 ? (
            <>
              <TouchableOpacity
                style={styles.button}
                onPress={() => {
                  const newProgress = Math.min(userProgress + 25, 100);
                  handleUpdateProgress(newProgress);
                }}
              >
                <Text style={styles.buttonText}>Avançar Módulo (+25%)</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.buttonSecondary]}
                onPress={() => handleUpdateProgress(100)}
              >
                <Text style={[styles.buttonText, styles.buttonSecondaryText]}>
                  Concluir Curso
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <View style={[styles.card, { backgroundColor: colors.success + '20' }]}>
              <Text style={[styles.cardTitle, { color: colors.success, textAlign: 'center' }]}>
                ✓ Curso Concluído!
              </Text>
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

