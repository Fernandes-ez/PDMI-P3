import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { styles, colors } from '../styles/globalStyles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ProgressBar from '../components/ProgressBar';
import { RootStackParamList } from '../navigation/MainTabs';
import { LearningPath } from '../types';

type LearningPathsScreenNavigationProp = StackNavigationProp<RootStackParamList, 'PathsMain'>;

interface LearningPathsScreenProps {
  navigation: LearningPathsScreenNavigationProp;
}

export default function LearningPathsScreen({ navigation }: LearningPathsScreenProps): JSX.Element {
  const [paths, setPaths] = useState<LearningPath[]>([]);

  useEffect(() => {
    loadPaths();
  }, []);

  const loadPaths = async (): Promise<void> => {
    try {
      const data = await AsyncStorage.getItem('learningPaths');
      if (data) {
        setPaths(JSON.parse(data));
      } else {
        const defaultPaths: LearningPath[] = [
          {
            id: 1,
            title: 'Trilha de Inteligência Artificial',
            description: 'Uma jornada completa do básico ao avançado em IA',
            category: 'IA',
            duration: '40 horas',
            courses: 5,
            progress: 20,
            thumbnail: '🤖',
            coursesList: [
              'Introdução à Inteligência Artificial',
              'Machine Learning Básico',
              'Deep Learning',
              'NLP e Processamento de Linguagem',
              'Projetos Práticos em IA',
            ],
          },
          {
            id: 2,
            title: 'Trilha de Gestão e Liderança',
            description: 'Desenvolva habilidades essenciais de gestão',
            category: 'Gestão',
            duration: '35 horas',
            courses: 4,
            progress: 0,
            thumbnail: '📊',
            coursesList: [
              'Gestão de Projetos Ágeis',
              'Liderança Transformadora',
              'Gestão de Equipes Remotas',
              'Estratégia Empresarial',
            ],
          },
          {
            id: 3,
            title: 'Trilha de Sustentabilidade',
            description: 'Aprenda sobre práticas sustentáveis e ESG',
            category: 'Sustentabilidade',
            duration: '30 horas',
            courses: 4,
            progress: 0,
            thumbnail: '🌱',
            coursesList: [
              'Sustentabilidade Empresarial',
              'Economia Circular',
              'ESG e Investimentos',
              'Mudanças Climáticas',
            ],
          },
          {
            id: 4,
            title: 'Trilha de Soft Skills',
            description: 'Desenvolva habilidades interpessoais essenciais',
            category: 'Soft Skills',
            duration: '25 horas',
            courses: 3,
            progress: 0,
            thumbnail: '💼',
            coursesList: [
              'Comunicação Eficaz',
              'Trabalho em Equipe',
              'Gestão do Tempo',
            ],
          },
        ];
        await AsyncStorage.setItem('learningPaths', JSON.stringify(defaultPaths));
        setPaths(defaultPaths);
      }
    } catch (error) {
      console.error('Erro ao carregar trilhas:', error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.subtitle}>
          Explore trilhas personalizadas de aprendizado
        </Text>
        <ScrollView showsVerticalScrollIndicator={false}>
          {paths.length > 0 ? (
            paths.map((path) => (
              <TouchableOpacity
                key={path.id}
                style={styles.card}
                onPress={() => navigation.navigate('PathDetail', { pathId: path.id })}
              >
                <View style={styles.row}>
                  <Text style={{ fontSize: 56, marginRight: 16 }}>
                    {path.thumbnail}
                  </Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.cardTitle}>{path.title}</Text>
                    <Text
                      style={[styles.cardText, { fontSize: 12, marginBottom: 12 }]}
                      numberOfLines={2}
                    >
                      {path.description}
                    </Text>
                    <View
                      style={{
                        flexDirection: 'row',
                        marginBottom: 12,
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
                          {path.category}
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
                          {path.courses} cursos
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
                          {path.duration}
                        </Text>
                      </View>
                    </View>
                    {path.progress > 0 && (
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
                            {path.progress}%
                          </Text>
                        </View>
                        <ProgressBar progress={path.progress} height={8} />
                      </View>
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>
                Nenhuma trilha disponível no momento.
              </Text>
            </View>
          )}
        </ScrollView>
      </View>
    </View>
  );
}

