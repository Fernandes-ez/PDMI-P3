import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { styles, colors } from '../styles/globalStyles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ProgressBar from '../components/ProgressBar';
import { RootStackParamList } from '../navigation/MainTabs';
import { Assessment, AssessmentResult, UserData } from '../types';

type SelfAssessmentScreenNavigationProp = StackNavigationProp<RootStackParamList, 'SelfAssessment'>;

interface SelfAssessmentScreenProps {
  navigation: SelfAssessmentScreenNavigationProp;
}

interface Answers {
  [key: number]: number;
}

export default function SelfAssessmentScreen({ navigation }: SelfAssessmentScreenProps): JSX.Element {
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [currentAssessment, setCurrentAssessment] = useState<Assessment | null>(null);
  const [answers, setAnswers] = useState<Answers>({});
  const [assessmentResults, setAssessmentResults] = useState<AssessmentResult | null>(null);
  const [savedResults, setSavedResults] = useState<{ [key: number]: AssessmentResult }>({});

  useEffect(() => {
    loadAssessments();
    loadSavedResults();
  }, []);

  const loadAssessments = async (): Promise<void> => {
    try {
      const data = await AsyncStorage.getItem('assessments');
      if (data) {
        setAssessments(JSON.parse(data));
      } else {
        const defaultAssessments: Assessment[] = [
          {
            id: 1,
            title: 'Autoavaliação de Competências Técnicas',
            category: 'Técnicas',
            description: 'Avalie suas habilidades técnicas e conhecimentos em áreas específicas',
            questions: [
              {
                id: 1,
                text: 'Qual é o seu nível de conhecimento em programação?',
                options: [
                  { value: 1, label: 'Iniciante - Conheço o básico' },
                  { value: 2, label: 'Intermediário - Consigo desenvolver projetos simples' },
                  { value: 3, label: 'Avançado - Domino múltiplas linguagens' },
                  { value: 4, label: 'Expert - Lidero projetos complexos' },
                ],
              },
              {
                id: 2,
                text: 'Como você avalia sua capacidade de análise de dados?',
                options: [
                  { value: 1, label: 'Iniciante - Não tenho experiência' },
                  { value: 2, label: 'Intermediário - Consigo analisar dados básicos' },
                  { value: 3, label: 'Avançado - Uso ferramentas de análise avançadas' },
                  { value: 4, label: 'Expert - Crio modelos preditivos complexos' },
                ],
              },
              {
                id: 3,
                text: 'Qual é o seu nível de conhecimento em Inteligência Artificial?',
                options: [
                  { value: 1, label: 'Iniciante - Só conheço o conceito' },
                  { value: 2, label: 'Intermediário - Já usei ferramentas de IA' },
                  { value: 3, label: 'Avançado - Desenvolvo projetos com IA' },
                  { value: 4, label: 'Expert - Pesquiso e inovo em IA' },
                ],
              },
              {
                id: 4,
                text: 'Como você avalia suas habilidades em gestão de projetos?',
                options: [
                  { value: 1, label: 'Iniciante - Nunca gerenciei projetos' },
                  { value: 2, label: 'Intermediário - Gerenciei projetos pequenos' },
                  { value: 3, label: 'Avançado - Gerenciei projetos complexos' },
                  { value: 4, label: 'Expert - Certificado em metodologias ágeis' },
                ],
              },
              {
                id: 5,
                text: 'Qual é o seu nível de conhecimento em sustentabilidade empresarial?',
                options: [
                  { value: 1, label: 'Iniciante - Conheço apenas o básico' },
                  { value: 2, label: 'Intermediário - Aplico conceitos básicos' },
                  { value: 3, label: 'Avançado - Implemento práticas sustentáveis' },
                  { value: 4, label: 'Expert - Lidero estratégias de ESG' },
                ],
              },
            ],
          },
          {
            id: 2,
            title: 'Autoavaliação de Soft Skills',
            category: 'Soft Skills',
            description: 'Avalie suas habilidades interpessoais e comportamentais',
            questions: [
              {
                id: 1,
                text: 'Como você avalia sua capacidade de comunicação?',
                options: [
                  { value: 1, label: 'Preciso melhorar' },
                  { value: 2, label: 'Comunico-me bem em situações simples' },
                  { value: 3, label: 'Comunico-me bem na maioria das situações' },
                  { value: 4, label: 'Sou excelente comunicador' },
                ],
              },
              {
                id: 2,
                text: 'Qual é o seu nível de trabalho em equipe?',
                options: [
                  { value: 1, label: 'Prefiro trabalhar sozinho' },
                  { value: 2, label: 'Trabalho bem em equipe quando necessário' },
                  { value: 3, label: 'Gosto de trabalhar em equipe' },
                  { value: 4, label: 'Lidero equipes eficientemente' },
                ],
              },
              {
                id: 3,
                text: 'Como você lida com pressão e prazos?',
                options: [
                  { value: 1, label: 'Tenho dificuldade' },
                  { value: 2, label: 'Lido com dificuldade' },
                  { value: 3, label: 'Lido bem na maioria das vezes' },
                  { value: 4, label: 'Excelente em gestão de tempo e pressão' },
                ],
              },
              {
                id: 4,
                text: 'Qual é o seu nível de liderança?',
                options: [
                  { value: 1, label: 'Nunca liderei' },
                  { value: 2, label: 'Liderei pequenos grupos' },
                  { value: 3, label: 'Tenho experiência em liderança' },
                  { value: 4, label: 'Sou líder experiente' },
                ],
              },
              {
                id: 5,
                text: 'Como você avalia sua capacidade de resolver problemas?',
                options: [
                  { value: 1, label: 'Preciso de ajuda frequentemente' },
                  { value: 2, label: 'Resolvo problemas simples sozinho' },
                  { value: 3, label: 'Resolvo a maioria dos problemas' },
                  { value: 4, label: 'Resolvo problemas complexos facilmente' },
                ],
              },
            ],
          },
        ];
        await AsyncStorage.setItem('assessments', JSON.stringify(defaultAssessments));
        setAssessments(defaultAssessments);
      }
    } catch (error) {
      console.error('Erro ao carregar avaliações:', error);
    }
  };

  const loadSavedResults = async (): Promise<void> => {
    try {
      const data = await AsyncStorage.getItem('assessmentResults');
      if (data) {
        const results: { [key: number]: AssessmentResult } = JSON.parse(data);
        setSavedResults(results);
      }
    } catch (error) {
      console.error('Erro ao carregar resultados:', error);
    }
  };

  const startAssessment = (assessment: Assessment): void => {
    setCurrentAssessment(assessment);
    setAnswers({});
    setAssessmentResults(null);
  };

  const selectAnswer = (questionId: number, value: number): void => {
    setAnswers({ ...answers, [questionId]: value });
  };

  const calculateResults = (): void => {
    if (!currentAssessment) return;

    const totalQuestions = currentAssessment.questions.length;
    const maxScore = totalQuestions * 4;
    let totalScore = 0;

    currentAssessment.questions.forEach((question) => {
      totalScore += answers[question.id] || 0;
    });

    const percentage = (totalScore / maxScore) * 100;
    let level: string = 'Iniciante';
    let recommendations: string[] = [];

    if (percentage >= 75) {
      level = 'Avançado';
      recommendations = [
        'Continue se desenvolvendo em áreas de especialização',
        'Considere compartilhar seu conhecimento através de mentoria',
        'Explore certificações avançadas',
      ];
    } else if (percentage >= 50) {
      level = 'Intermediário';
      recommendations = [
        'Continue praticando e aprofundando conhecimentos',
        'Participe de projetos desafiadores',
        'Busque cursos avançados na sua área',
      ];
    } else {
      level = 'Iniciante';
      recommendations = [
        'Comece com cursos introdutórios',
        'Pratique regularmente',
        'Busque mentoria ou tutoria',
        'Explore nossos cursos básicos',
      ];
    }

    const results: AssessmentResult = {
      assessmentId: currentAssessment.id,
      assessmentTitle: currentAssessment.title,
      category: currentAssessment.category,
      score: totalScore,
      maxScore: maxScore,
      percentage: percentage.toFixed(1),
      level: level,
      date: new Date().toISOString(),
      recommendations: recommendations,
    };

    setAssessmentResults(results);
    saveResults(results);
  };

  const saveResults = async (results: AssessmentResult): Promise<void> => {
    try {
      const existingResults = await AsyncStorage.getItem('assessmentResults');
      let allResults: { [key: number]: AssessmentResult } = existingResults ? JSON.parse(existingResults) : {};
      allResults[results.assessmentId] = results;
      await AsyncStorage.setItem('assessmentResults', JSON.stringify(allResults));

      const userData = await AsyncStorage.getItem('userData');
      if (userData) {
        const user: UserData = JSON.parse(userData);
        if (!user.assessments) {
          user.assessments = [];
        }
        const existingIndex = user.assessments.findIndex(
          (a) => a.assessmentId === results.assessmentId
        );
        if (existingIndex >= 0) {
          user.assessments[existingIndex] = results;
        } else {
          user.assessments.push(results);
        }
        await AsyncStorage.setItem('userData', JSON.stringify(user));
      }
      setSavedResults(allResults);
    } catch (error) {
      console.error('Erro ao salvar resultados:', error);
    }
  };

  const handleSubmit = (): void => {
    if (!currentAssessment) return;

    const allAnswered = currentAssessment.questions.every(
      (q) => answers[q.id] !== undefined
    );

    if (!allAnswered) {
      Alert.alert('Atenção', 'Por favor, responda todas as questões antes de finalizar.');
      return;
    }

    calculateResults();
  };

  const resetAssessment = (): void => {
    setCurrentAssessment(null);
    setAnswers({});
    setAssessmentResults(null);
  };

  if (assessmentResults && currentAssessment) {
    return (
      <ScrollView style={styles.container}>
        <View style={styles.content}>
          <View style={{ alignItems: 'center', marginBottom: 24 }}>
            <Text style={[styles.title, { fontSize: 32, color: colors.primary }]}>✓</Text>
            <Text style={styles.title}>Avaliação Concluída!</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>{assessmentResults.assessmentTitle}</Text>
            <Text style={[styles.cardText, { marginBottom: 16 }]}>
              Categoria: {assessmentResults.category}
            </Text>

            <View style={{ marginBottom: 16 }}>
              <Text style={styles.cardTitle}>Seu Nível: {assessmentResults.level}</Text>
              <ProgressBar
                progress={parseFloat(assessmentResults.percentage)}
                height={16}
                showLabel={true}
              />
              <Text style={[styles.cardText, { marginTop: 8 }]}>
                Pontuação: {assessmentResults.score}/{assessmentResults.maxScore} (
                {assessmentResults.percentage}%)
              </Text>
            </View>

            <View style={{ marginTop: 20 }}>
              <Text style={[styles.cardTitle, { marginBottom: 12 }]}>
                Recomendações Personalizadas
              </Text>
              {assessmentResults.recommendations.map((rec, index) => (
                <View
                  key={index}
                  style={{
                    flexDirection: 'row',
                    marginBottom: 12,
                    paddingLeft: 8,
                  }}
                >
                  <Text style={{ color: colors.primary, marginRight: 8 }}>•</Text>
                  <Text style={[styles.cardText, { flex: 1 }]}>{rec}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={{ flexDirection: 'row', marginTop: 16, marginBottom: 32 }}>
            <TouchableOpacity
              style={[styles.button, { flex: 1, marginRight: 8 }]}
              onPress={() => {
                resetAssessment();
                navigation.navigate('CoursesMain');
              }}
            >
              <Text style={styles.buttonText}>Explorar Cursos</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.buttonSecondary, { flex: 1, marginLeft: 8 }]}
              onPress={resetAssessment}
            >
              <Text style={[styles.buttonText, styles.buttonSecondaryText]}>
                Nova Avaliação
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    );
  }

  if (currentAssessment) {
    const currentQuestionIndex = currentAssessment.questions.findIndex(
      (q) => !answers[q.id]
    );
    const currentQuestion =
      currentQuestionIndex >= 0
        ? currentAssessment.questions[currentQuestionIndex]
        : currentAssessment.questions[currentAssessment.questions.length - 1];
    const progress =
      (Object.keys(answers).length / currentAssessment.questions.length) * 100;

    return (
      <ScrollView style={styles.container}>
        <View style={styles.content}>
          <View style={{ marginBottom: 24 }}>
            <View style={styles.row}>
              <TouchableOpacity onPress={resetAssessment}>
                <Text style={{ color: colors.primary, fontSize: 16 }}>← Voltar</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.title}>{currentAssessment.title}</Text>
            <Text style={styles.subtitle}>{currentAssessment.description}</Text>
            <ProgressBar progress={progress} height={12} showLabel={true} />
            <Text style={[styles.cardText, { marginTop: 8, fontSize: 12 }]}>
              Questão {Object.keys(answers).length + 1} de{' '}
              {currentAssessment.questions.length}
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={[styles.cardTitle, { marginBottom: 20, fontSize: 18 }]}>
              {currentQuestion.text}
            </Text>

            {currentQuestion.options.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={{
                  backgroundColor:
                    answers[currentQuestion.id] === option.value
                      ? colors.primary + '30'
                      : colors.surface,
                  borderWidth: 2,
                  borderColor:
                    answers[currentQuestion.id] === option.value
                      ? colors.primary
                      : colors.border,
                  borderRadius: 8,
                  padding: 16,
                  marginBottom: 12,
                }}
                onPress={() => selectAnswer(currentQuestion.id, option.value)}
              >
                <Text
                  style={{
                    color:
                      answers[currentQuestion.id] === option.value
                        ? colors.primary
                        : colors.text,
                    fontSize: 14,
                    fontWeight:
                      answers[currentQuestion.id] === option.value ? '600' : '400',
                  }}
                >
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {Object.keys(answers).length === currentAssessment.questions.length && (
            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
              <Text style={styles.buttonText}>Finalizar Avaliação</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Autoavaliação de Competências</Text>
        <Text style={styles.subtitle}>
          Avalie suas habilidades e receba recomendações personalizadas de cursos e
          trilhas
        </Text>

        {assessments.length > 0 ? (
          assessments.map((assessment) => {
            const savedResult = savedResults[assessment.id];
            return (
              <TouchableOpacity
                key={assessment.id}
                style={styles.card}
                onPress={() => startAssessment(assessment)}
              >
                <View style={styles.row}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.cardTitle}>{assessment.title}</Text>
                    <Text style={[styles.cardText, { fontSize: 12, marginTop: 4 }]}>
                      {assessment.description}
                    </Text>
                    <View
                      style={{
                        backgroundColor: colors.primary + '30',
                        paddingHorizontal: 8,
                        paddingVertical: 4,
                        borderRadius: 4,
                        alignSelf: 'flex-start',
                        marginTop: 8,
                      }}
                    >
                      <Text style={{ color: colors.primary, fontSize: 10 }}>
                        {assessment.category}
                      </Text>
                    </View>
                  </View>
                  {savedResult && (
                    <View style={{ alignItems: 'flex-end', marginLeft: 12 }}>
                      <Text style={{ color: colors.success, fontSize: 12 }}>✓ Feita</Text>
                      <Text style={{ color: colors.textSecondary, fontSize: 10 }}>
                        {savedResult.level}
                      </Text>
                    </View>
                  )}
                </View>
              </TouchableOpacity>
            );
          })
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>
              Nenhuma avaliação disponível no momento.
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

