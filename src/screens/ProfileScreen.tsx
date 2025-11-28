import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import { StackNavigationProp } from '@react-navigation/stack';
import { styles, colors } from '../styles/globalStyles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ProgressBar from '../components/ProgressBar';
import { RootStackParamList } from '../navigation/MainTabs';
import { UserData, AssessmentResult } from '../types';

type ProfileScreenNavigationProp = StackNavigationProp<RootStackParamList, 'ProfileMain'>;

interface ProfileScreenProps {
  navigation: ProfileScreenNavigationProp;
  onLogout: () => Promise<void>;
}

interface EditData {
  name: string;
  email: string;
  interest: string;
  password: string;
  newPassword: string;
  confirmPassword: string;
}

interface FormErrors {
  name?: string | null;
  email?: string | null;
  password?: string | null;
  newPassword?: string | null;
  confirmPassword?: string | null;
}

interface InterestOption {
  label: string;
  value: string;
}

export default function ProfileScreen({ navigation, onLogout }: ProfileScreenProps): JSX.Element {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [isEditingPassword, setIsEditingPassword] = useState<boolean>(false);
  const [editData, setEditData] = useState<EditData>({
    name: '',
    email: '',
    interest: '',
    password: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [assessmentHistory, setAssessmentHistory] = useState<AssessmentResult[]>([]);

  useEffect(() => {
    loadUserData();
    loadAssessmentHistory();
  }, []);

  const loadUserData = async (): Promise<void> => {
    try {
      const data = await AsyncStorage.getItem('userData');
      if (data) {
        const user: UserData = JSON.parse(data);
        setUserData(user);
        setEditData({
          name: user.name || '',
          email: user.email || '',
          interest: user.interest || '',
          password: '',
          newPassword: '',
          confirmPassword: '',
        });
      }
    } catch (error) {
      console.error('Erro ao carregar dados do usuário:', error);
    }
  };

  const loadAssessmentHistory = async (): Promise<void> => {
    try {
      const resultsData = await AsyncStorage.getItem('assessmentResults');
      if (resultsData) {
        const results: { [key: number]: AssessmentResult } = JSON.parse(resultsData);
        setAssessmentHistory(Object.values(results));
      }
    } catch (error) {
      console.error('Erro ao carregar histórico de avaliações:', error);
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!editData.name.trim()) {
      newErrors.name = 'Nome é obrigatório';
    }

    if (!editData.email.trim()) {
      newErrors.email = 'Email é obrigatório';
    } else if (!/\S+@\S+\.\S+/.test(editData.email)) {
      newErrors.email = 'Email inválido';
    }

    if (isEditingPassword) {
      if (!editData.password.trim()) {
        newErrors.password = 'Senha atual é obrigatória';
      }

      if (!editData.newPassword.trim()) {
        newErrors.newPassword = 'Nova senha é obrigatória';
      } else if (editData.newPassword.length < 6) {
        newErrors.newPassword = 'Senha deve ter no mínimo 6 caracteres';
      }

      if (editData.newPassword !== editData.confirmPassword) {
        newErrors.confirmPassword = 'Senhas não coincidem';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async (): Promise<void> => {
    if (!validateForm() || !userData) {
      return;
    }

    try {
      if (isEditingPassword) {
        if (userData.password !== editData.password) {
          Alert.alert('Erro', 'Senha atual incorreta');
          return;
        }
      }

      const updatedData: UserData = {
        ...userData,
        name: editData.name,
        email: editData.email,
        interest: editData.interest,
      };

      if (isEditingPassword && editData.newPassword) {
        updatedData.password = editData.newPassword;
      }

      await AsyncStorage.setItem('userData', JSON.stringify(updatedData));
      setUserData(updatedData);
      setIsEditing(false);
      setIsEditingPassword(false);
      setEditData({
        ...editData,
        password: '',
        newPassword: '',
        confirmPassword: '',
      });
      setErrors({});
      Alert.alert('Sucesso', 'Perfil atualizado com sucesso!');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar as alterações.');
      console.error(error);
    }
  };

  const handleLogout = (): void => {
    Alert.alert(
      'Confirmar Logout',
      'Deseja realmente sair da sua conta?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: async () => {
            await onLogout();
          },
        },
      ]
    );
  };

  const updateField = (field: keyof EditData, value: string): void => {
    setEditData({ ...editData, [field]: value });
    if (errors[field as keyof FormErrors]) {
      setErrors({ ...errors, [field]: null });
    }
  };

  const interests: InterestOption[] = [
    { label: 'Inteligência Artificial', value: 'IA' },
    { label: 'Gestão', value: 'Gestão' },
    { label: 'Sustentabilidade', value: 'Sustentabilidade' },
    { label: 'Soft Skills', value: 'Soft Skills' },
    { label: 'Tecnologia', value: 'Tecnologia' },
  ];

  if (!userData) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <Text style={{ color: colors.text }}>Carregando...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={{ alignItems: 'center', marginBottom: 32 }}>
          <View
            style={{
              width: 120,
              height: 120,
              borderRadius: 60,
              backgroundColor: colors.primary,
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 16,
            }}
          >
            <Text style={{ fontSize: 48, color: colors.white }}>
              {userData.name?.charAt(0)?.toUpperCase() || 'U'}
            </Text>
          </View>
          {isEditing ? (
            <>
              <Text style={styles.label}>Nome Completo</Text>
              <TextInput
                style={[styles.input, { width: '100%', marginBottom: 8 }, errors.name && styles.inputError]}
                placeholder="Seu nome"
                placeholderTextColor={colors.textSecondary}
                value={editData.name}
                onChangeText={(text: string) => updateField('name', text)}
                autoCapitalize="words"
              />
              {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}

              <Text style={styles.label}>Email</Text>
              <TextInput
                style={[styles.input, { width: '100%', marginBottom: 8 }, errors.email && styles.inputError]}
                placeholder="seu@email.com"
                placeholderTextColor={colors.textSecondary}
                value={editData.email}
                onChangeText={(text: string) => updateField('email', text)}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
              {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
            </>
          ) : (
            <>
              <Text style={styles.title}>{userData.name}</Text>
              <Text style={styles.subtitle}>{userData.email}</Text>
            </>
          )}
        </View>

        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.cardTitle}>Área de Interesse</Text>
            {!isEditing && (
              <TouchableOpacity onPress={() => setIsEditing(true)}>
                <Text style={{ color: colors.primary, fontSize: 14, fontWeight: '600' }}>
                  Editar Perfil
                </Text>
              </TouchableOpacity>
            )}
          </View>
          {isEditing ? (
            <>
              <Text style={styles.label}>Área de Interesse</Text>
              <View style={{ marginTop: 8, marginBottom: 16 }}>
                <RNPickerSelect
                  onValueChange={(value: string) => updateField('interest', value)}
                  items={interests.map((interest) => ({
                    label: interest.label,
                    value: interest.value,
                  }))}
                  placeholder={{
                    label: 'Selecione uma área de interesse',
                    value: '',
                  }}
                  value={editData.interest}
                  style={{
                    inputIOS: {
                      ...styles.input,
                      color: colors.text,
                    },
                    inputAndroid: {
                      ...styles.input,
                      color: colors.text,
                    },
                    placeholder: {
                      color: colors.textSecondary,
                    },
                  }}
                />
              </View>

              <TouchableOpacity
                style={{
                  marginTop: 16,
                  padding: 12,
                  borderTopWidth: 1,
                  borderTopColor: colors.border,
                }}
                onPress={() => setIsEditingPassword(!isEditingPassword)}
              >
                <Text style={{ color: colors.primary, fontSize: 14, fontWeight: '600' }}>
                  {isEditingPassword ? '▲ Ocultar alteração de senha' : '▼ Alterar senha'}
                </Text>
              </TouchableOpacity>

              {isEditingPassword && (
                <>
                  <Text style={styles.label}>Senha Atual</Text>
                  <TextInput
                    style={[styles.input, errors.password && styles.inputError]}
                    placeholder="Digite sua senha atual"
                    placeholderTextColor={colors.textSecondary}
                    value={editData.password}
                    onChangeText={(text: string) => updateField('password', text)}
                    secureTextEntry
                    autoCapitalize="none"
                  />
                  {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

                  <Text style={styles.label}>Nova Senha</Text>
                  <TextInput
                    style={[styles.input, errors.newPassword && styles.inputError]}
                    placeholder="Mínimo 6 caracteres"
                    placeholderTextColor={colors.textSecondary}
                    value={editData.newPassword}
                    onChangeText={(text: string) => updateField('newPassword', text)}
                    secureTextEntry
                    autoCapitalize="none"
                  />
                  {errors.newPassword && <Text style={styles.errorText}>{errors.newPassword}</Text>}

                  <Text style={styles.label}>Confirmar Nova Senha</Text>
                  <TextInput
                    style={[styles.input, errors.confirmPassword && styles.inputError]}
                    placeholder="Digite a nova senha novamente"
                    placeholderTextColor={colors.textSecondary}
                    value={editData.confirmPassword}
                    onChangeText={(text: string) => updateField('confirmPassword', text)}
                    secureTextEntry
                    autoCapitalize="none"
                  />
                  {errors.confirmPassword && (
                    <Text style={styles.errorText}>{errors.confirmPassword}</Text>
                  )}
                </>
              )}

              <View style={{ flexDirection: 'row', marginTop: 20 }}>
                <TouchableOpacity
                  style={[styles.button, { flex: 1, marginRight: 8 }]}
                  onPress={handleSave}
                >
                  <Text style={styles.buttonText}>Salvar Alterações</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.button, styles.buttonSecondary, { flex: 1, marginLeft: 8 }]}
                  onPress={() => {
                    setIsEditing(false);
                    setIsEditingPassword(false);
                    setEditData({
                      name: userData.name || '',
                      email: userData.email || '',
                      interest: userData.interest || '',
                      password: '',
                      newPassword: '',
                      confirmPassword: '',
                    });
                    setErrors({});
                  }}
                >
                  <Text style={[styles.buttonText, styles.buttonSecondaryText]}>Cancelar</Text>
                </TouchableOpacity>
              </View>
            </>
          ) : (
            <View
              style={{
                backgroundColor: colors.primary + '30',
                padding: 12,
                borderRadius: 8,
                marginTop: 8,
              }}
            >
              <Text style={{ color: colors.primary, fontSize: 14 }}>
                {interests.find((i) => i.value === userData.interest)?.label ||
                  'Não selecionado'}
              </Text>
            </View>
          )}
        </View>

        {assessmentHistory.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Histórico de Autoavaliações</Text>
            {assessmentHistory.map((assessment, index) => (
              <View
                key={index}
                style={{
                  padding: 12,
                  borderRadius: 8,
                  backgroundColor: colors.surface,
                  marginTop: 8,
                  borderWidth: 1,
                  borderColor: colors.border,
                }}
              >
                <Text style={{ color: colors.text, fontSize: 14, fontWeight: '600' }}>
                  {assessment.assessmentTitle}
                </Text>
                <View style={styles.row}>
                  <Text style={{ color: colors.textSecondary, fontSize: 12 }}>
                    Nível: {assessment.level}
                  </Text>
                  <Text style={{ color: colors.textSecondary, fontSize: 12 }}>
                    {assessment.percentage}%
                  </Text>
                </View>
                <Text style={{ color: colors.textSecondary, fontSize: 10, marginTop: 4 }}>
                  {new Date(assessment.date).toLocaleDateString('pt-BR')}
                </Text>
              </View>
            ))}
            <TouchableOpacity
              style={[styles.button, { marginTop: 16 }]}
              onPress={() => navigation.navigate('HomeMain' as any, { screen: 'SelfAssessment' } as any)}
            >
              <Text style={styles.buttonText}>Nova Autoavaliação</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Estatísticas</Text>
          <View style={{ marginTop: 16 }}>
            <View style={{ marginBottom: 16 }}>
              <View style={styles.row}>
                <Text style={[styles.cardText, { flex: 1 }]}>Cursos Concluídos</Text>
                <Text style={[styles.cardText, { fontWeight: '600' }]}>
                  {userData.progress?.coursesCompleted || 0}
                </Text>
              </View>
              <ProgressBar
                progress={
                  userData.progress?.coursesCompleted
                    ? (userData.progress.coursesCompleted / 10) * 100
                    : 0
                }
                height={8}
              />
            </View>

            <View style={{ marginBottom: 16 }}>
              <View style={styles.row}>
                <Text style={[styles.cardText, { flex: 1 }]}>Trilhas Concluídas</Text>
                <Text style={[styles.cardText, { fontWeight: '600' }]}>
                  {userData.progress?.pathsCompleted || 0}
                </Text>
              </View>
              <ProgressBar
                progress={
                  userData.progress?.pathsCompleted
                    ? (userData.progress.pathsCompleted / 5) * 100
                    : 0
                }
                height={8}
              />
            </View>

            <View>
              <View style={styles.row}>
                <Text style={[styles.cardText, { flex: 1 }]}>Horas Estudadas</Text>
                <Text style={[styles.cardText, { fontWeight: '600' }]}>
                  {userData.progress?.totalHours || 0}h
                </Text>
              </View>
              <ProgressBar
                progress={
                  userData.progress?.totalHours ? (userData.progress.totalHours / 100) * 100 : 0
                }
                height={8}
              />
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Informações da Conta</Text>
          <View style={{ marginTop: 12 }}>
            <Text style={[styles.cardText, { marginBottom: 8 }]}>
              Membro desde:{' '}
              {userData.createdAt
                ? new Date(userData.createdAt).toLocaleDateString('pt-BR', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                  })
                : 'Data não disponível'}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={[
            styles.button,
            {
              backgroundColor: colors.error,
              marginTop: 16,
              marginBottom: 32,
            },
          ]}
          onPress={handleLogout}
        >
          <Text style={styles.buttonText}>Sair da Conta</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

