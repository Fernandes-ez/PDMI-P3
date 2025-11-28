import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { styles, colors } from '../styles/globalStyles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ProgressBar from '../components/ProgressBar';

export default function PathDetailScreen({ route, navigation }) {
  const { pathId } = route.params;
  const [path, setPath] = useState(null);
  const [userProgress, setUserProgress] = useState(0);

  useEffect(() => {
    loadPath();
    loadProgress();
  }, [pathId]);

  const loadPath = async () => {
    try {
      const data = await AsyncStorage.getItem('learningPaths');
      if (data) {
        const paths = JSON.parse(data);
        const foundPath = paths.find((p) => p.id === pathId);
        setPath(foundPath);
      }
    } catch (error) {
      console.error('Erro ao carregar trilha:', error);
    }
  };

  const loadProgress = async () => {
    try {
      const progressData = await AsyncStorage.getItem(`pathProgress_${pathId}`);
      if (progressData) {
        setUserProgress(parseInt(progressData));
      } else if (path) {
        setUserProgress(path.progress || 0);
      }
    } catch (error) {
      console.error('Erro ao carregar progresso:', error);
    }
  };

  if (!path) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <Text style={{ color: colors.text }}>Carregando...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={{ alignItems: 'center', marginBottom: 24 }}>
          <Text style={{ fontSize: 80, marginBottom: 16 }}>{path.thumbnail}</Text>
          <Text style={styles.title}>{path.title}</Text>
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
              <Text style={{ color: colors.primary, fontSize: 12 }}>{path.category}</Text>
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
                {path.courses} cursos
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
                {path.duration}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Sobre a Trilha</Text>
          <Text style={styles.cardText}>{path.description}</Text>
        </View>

        {userProgress > 0 && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Seu Progresso</Text>
            <ProgressBar progress={userProgress} height={12} showLabel={true} />
          </View>
        )}

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Cursos da Trilha</Text>
          {path.coursesList.map((courseName, index) => (
            <View
              key={index}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 12,
                borderBottomWidth: index < path.coursesList.length - 1 ? 1 : 0,
                borderBottomColor: colors.border,
              }}
            >
              <View
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  backgroundColor: colors.primary + '30',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 12,
                }}
              >
                <Text style={{ color: colors.primary, fontSize: 12 }}>
                  {index + 1}
                </Text>
              </View>
              <Text style={{ color: colors.text, fontSize: 14, flex: 1 }}>
                {courseName}
              </Text>
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={[styles.button, { marginTop: 16, marginBottom: 32 }]}
          onPress={() => navigation.navigate('Courses')}
        >
          <Text style={styles.buttonText}>Explorar Cursos</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

