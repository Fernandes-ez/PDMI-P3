import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { styles, colors } from '../styles/globalStyles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RootStackParamList } from '../navigation/MainTabs';
import { Course } from '../types';

type CoursesScreenNavigationProp = StackNavigationProp<RootStackParamList, 'CoursesMain'>;

interface CoursesScreenProps {
  navigation: CoursesScreenNavigationProp;
}

export default function CoursesScreen({ navigation }: CoursesScreenProps): JSX.Element {
  const [courses, setCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    loadCourses();
  }, []);

  useEffect(() => {
    filterCourses();
  }, [searchQuery, courses]);

  const loadCourses = async (): Promise<void> => {
    try {
      const data = await AsyncStorage.getItem('courses');
      if (data) {
        const parsedCourses: Course[] = JSON.parse(data);
        setCourses(parsedCourses);
        setFilteredCourses(parsedCourses);
      } else {
        const defaultCourses: Course[] = [
          {
            id: 1,
            title: 'Introdução à Inteligência Artificial',
            description: 'Aprenda os fundamentos da IA e machine learning',
            category: 'IA',
            duration: '8 horas',
            level: 'Iniciante',
            thumbnail: '🤖',
            progress: 45,
          },
          {
            id: 2,
            title: 'Gestão de Projetos Ágeis',
            description: 'Metodologias ágeis para gestão de projetos',
            category: 'Gestão',
            duration: '6 horas',
            level: 'Intermediário',
            thumbnail: '📊',
            progress: 30,
          },
          {
            id: 3,
            title: 'Sustentabilidade Empresarial',
            description: 'Como implementar práticas sustentáveis nas empresas',
            category: 'Sustentabilidade',
            duration: '10 horas',
            level: 'Iniciante',
            thumbnail: '🌱',
            progress: 0,
          },
          {
            id: 4,
            title: 'Comunicação Eficaz',
            description: 'Desenvolva habilidades de comunicação e apresentação',
            category: 'Soft Skills',
            duration: '5 horas',
            level: 'Iniciante',
            thumbnail: '💬',
            progress: 0,
          },
          {
            id: 5,
            title: 'Análise de Dados com Python',
            description: 'Aprenda a analisar dados usando Python',
            category: 'Tecnologia',
            duration: '12 horas',
            level: 'Intermediário',
            thumbnail: '🐍',
            progress: 0,
          },
          {
            id: 6,
            title: 'Liderança Transformadora',
            description: 'Desenvolva habilidades de liderança e gestão de equipes',
            category: 'Soft Skills',
            duration: '7 horas',
            level: 'Avançado',
            thumbnail: '👔',
            progress: 0,
          },
        ];
        await AsyncStorage.setItem('courses', JSON.stringify(defaultCourses));
        setCourses(defaultCourses);
        setFilteredCourses(defaultCourses);
      }
    } catch (error) {
      console.error('Erro ao carregar cursos:', error);
    }
  };

  const filterCourses = (): void => {
    if (!searchQuery.trim()) {
      setFilteredCourses(courses);
      return;
    }

    const filtered = courses.filter(
      (course) =>
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredCourses(filtered);
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <TextInput
          style={[styles.input, { marginBottom: 20 }]}
          placeholder="Buscar cursos..."
          placeholderTextColor={colors.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />

        <ScrollView showsVerticalScrollIndicator={false}>
          {filteredCourses.length > 0 ? (
            filteredCourses.map((course) => (
              <TouchableOpacity
                key={course.id}
                style={styles.card}
                onPress={() =>
                  navigation.navigate('CourseDetail', { courseId: course.id })
                }
              >
                <View style={styles.row}>
                  <Text style={{ fontSize: 48, marginRight: 16 }}>
                    {course.thumbnail}
                  </Text>
                  <View style={{ flex: 1 }}>
                    <View style={styles.row}>
                      <Text style={styles.cardTitle} numberOfLines={1}>
                        {course.title}
                      </Text>
                    </View>
                    <Text
                      style={[styles.cardText, { fontSize: 12, marginBottom: 8 }]}
                      numberOfLines={2}
                    >
                      {course.description}
                    </Text>
                    <View
                      style={{
                        flexDirection: 'row',
                        marginBottom: 8,
                        flexWrap: 'wrap',
                      }}
                    >
                      <View
                        style={{
                          backgroundColor: colors.primary + '30',
                          paddingHorizontal: 8,
                          paddingVertical: 4,
                          borderRadius: 4,
                          marginRight: 8,
                          marginBottom: 4,
                        }}
                      >
                        <Text style={{ color: colors.primary, fontSize: 10 }}>
                          {course.category}
                        </Text>
                      </View>
                      <View
                        style={{
                          backgroundColor: colors.border,
                          paddingHorizontal: 8,
                          paddingVertical: 4,
                          borderRadius: 4,
                          marginRight: 8,
                          marginBottom: 4,
                        }}
                      >
                        <Text style={{ color: colors.textSecondary, fontSize: 10 }}>
                          {course.level}
                        </Text>
                      </View>
                      <View
                        style={{
                          backgroundColor: colors.border,
                          paddingHorizontal: 8,
                          paddingVertical: 4,
                          borderRadius: 4,
                          marginBottom: 4,
                        }}
                      >
                        <Text style={{ color: colors.textSecondary, fontSize: 10 }}>
                          {course.duration}
                        </Text>
                      </View>
                    </View>
                    {course.progress && course.progress > 0 && (
                      <View>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginBottom: 4,
                          }}
                        >
                          <Text style={{ color: colors.textSecondary, fontSize: 12 }}>
                            Progresso
                          </Text>
                          <Text style={{ color: colors.textSecondary, fontSize: 12 }}>
                            {course.progress}%
                          </Text>
                        </View>
                        <View
                          style={[
                            styles.progressBar,
                            {
                              height: 6,
                              marginBottom: 0,
                            },
                          ]}
                        >
                          <View
                            style={[
                              styles.progressFill,
                              {
                                width: `${course.progress}%`,
                              },
                            ]}
                          />
                        </View>
                      </View>
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>
                Nenhum curso encontrado para "{searchQuery}"
              </Text>
            </View>
          )}
        </ScrollView>
      </View>
    </View>
  );
}

