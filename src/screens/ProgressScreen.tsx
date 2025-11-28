import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
} from 'react-native';
import { styles, colors } from '../styles/globalStyles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ProgressBar from '../components/ProgressBar';
import TimelineProgress from '../components/TimelineProgress';
import { UserData, Course, LearningPath, WeeklyProgress } from '../types';

interface ProgressData {
  totalCourses: number;
  completedCourses: number;
  totalPaths: number;
  completedPaths: number;
  totalHours: number;
  weeklyProgress: WeeklyProgress[];
}

interface Stat {
  label: string;
  value: string;
  progress: number;
  icon: string;
}

export default function ProgressScreen(): JSX.Element {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [progressData, setProgressData] = useState<ProgressData>({
    totalCourses: 0,
    completedCourses: 0,
    totalPaths: 0,
    completedPaths: 0,
    totalHours: 0,
    weeklyProgress: [],
  });

  useEffect(() => {
    loadUserProgress();
  }, []);

  const loadUserProgress = async (): Promise<void> => {
    try {
      const user = await AsyncStorage.getItem('userData');
      if (user) {
        const userObj: UserData = JSON.parse(user);
        setUserData(userObj);
      }

      const courses = await AsyncStorage.getItem('courses');
      const paths = await AsyncStorage.getItem('learningPaths');
      
      let completedCourses = 0;
      let totalCourses = 0;
      let totalHours = 0;
      const weeklyProgress: WeeklyProgress[] = [];

      if (courses) {
        const coursesList: Course[] = JSON.parse(courses);
        totalCourses = coursesList.length;
        
        for (const course of coursesList) {
          const courseProgress = await AsyncStorage.getItem(`courseProgress_${course.id}`);
          if (courseProgress && parseInt(courseProgress) >= 100) {
            completedCourses++;
          }
          if (courseProgress) {
            const hours = parseFloat(course.duration.replace(' horas', '').replace(' horas', ''));
            totalHours += hours * (parseInt(courseProgress) / 100);
          }
        }
      }

      if (paths) {
        const pathsList: LearningPath[] = JSON.parse(paths);
        let completedPaths = 0;
        for (const path of pathsList) {
          const pathProgress = await AsyncStorage.getItem(`pathProgress_${path.id}`);
          if (pathProgress && parseInt(pathProgress) >= 100) {
            completedPaths++;
          }
        }
        setProgressData((prev) => ({
          ...prev,
          totalPaths: pathsList.length,
          completedPaths,
        }));
      }

      for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        weeklyProgress.push({
          date: date.toLocaleDateString('pt-BR', { weekday: 'short' }),
          hours: Math.floor(Math.random() * 3) + (i === 0 ? 2 : 0),
        });
      }

      setProgressData((prev) => ({
        ...prev,
        totalCourses,
        completedCourses,
        totalHours: Math.round(totalHours),
        weeklyProgress,
      }));
    } catch (error) {
      console.error('Erro ao carregar progresso:', error);
    }
  };

  const stats: Stat[] = [
    {
      label: 'Cursos Concluídos',
      value: `${progressData.completedCourses}/${progressData.totalCourses}`,
      progress: progressData.totalCourses
        ? (progressData.completedCourses / progressData.totalCourses) * 100
        : 0,
      icon: '🎓',
    },
    {
      label: 'Trilhas Concluídas',
      value: `${progressData.completedPaths}/${progressData.totalPaths}`,
      progress: progressData.totalPaths
        ? (progressData.completedPaths / progressData.totalPaths) * 100
        : 0,
      icon: '🗺️',
    },
    {
      label: 'Horas Estudadas',
      value: `${progressData.totalHours}h`,
      progress: (progressData.totalHours / 100) * 100,
      icon: '⏱️',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Meu Progresso</Text>
        <Text style={styles.subtitle}>Acompanhe sua jornada de aprendizado</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Linha do Tempo de Estudos</Text>
          <TimelineProgress weeklyData={progressData.weeklyProgress} />
        </View>

        {stats.map((stat, index) => (
          <View key={index} style={styles.card}>
            <View style={styles.row}>
              <Text style={{ fontSize: 32, marginRight: 12 }}>{stat.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{stat.label}</Text>
                <Text style={[styles.cardText, { fontSize: 20, marginVertical: 8 }]}>
                  {stat.value}
                </Text>
                <ProgressBar progress={stat.progress} height={10} />
              </View>
            </View>
          </View>
        ))}

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Atividade Semanal</Text>
          <View style={{ marginTop: 16 }}>
            {progressData.weeklyProgress.map((day, index) => (
              <View
                key={index}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 12,
                }}
              >
                <View style={{ width: 60 }}>
                  <Text style={{ color: colors.textSecondary, fontSize: 12 }}>
                    {day.date}
                  </Text>
                </View>
                <View style={{ flex: 1, marginHorizontal: 12 }}>
                  <View
                    style={[
                      styles.progressBar,
                      {
                        height: 20,
                        backgroundColor: colors.border,
                      },
                    ]}
                  >
                    <View
                      style={[
                        styles.progressFill,
                        {
                          width: `${(day.hours / 3) * 100}%`,
                          backgroundColor: colors.primary,
                          height: '100%',
                        },
                      ]}
                    />
                  </View>
                </View>
                <Text style={{ color: colors.text, fontSize: 12, width: 40 }}>
                  {day.hours}h
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: colors.primary + '20', marginBottom: 32 }]}>
          <Text style={[styles.cardTitle, { color: colors.primary, textAlign: 'center' }]}>
            Continue estudando para alcançar seus objetivos! 🚀
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

