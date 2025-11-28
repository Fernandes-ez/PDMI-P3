import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Button,
} from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import { StackNavigationProp } from '@react-navigation/stack';
import { styles, colors } from '../../styles/globalStyles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthStackParamList } from '../../navigation/AuthStack';
import { UserData } from '../../types';

type RegisterScreenNavigationProp = StackNavigationProp<AuthStackParamList, 'Register'>;

interface RegisterScreenProps {
  navigation: RegisterScreenNavigationProp;
  onLogin: (userData: UserData) => Promise<void>;
}

interface FormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  interest: string;
}

interface FormErrors {
  name?: string | null;
  email?: string | null;
  password?: string | null;
  confirmPassword?: string | null;
  interest?: string | null;
}

interface InterestOption {
  label: string;
  value: string;
}

export default function RegisterScreen({ navigation, onLogin }: RegisterScreenProps): JSX.Element {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    interest: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const interests: InterestOption[] = [
    { label: 'Selecione uma área', value: '' },
    { label: 'Inteligência Artificial', value: 'IA' },
    { label: 'Gestão', value: 'Gestão' },
    { label: 'Sustentabilidade', value: 'Sustentabilidade' },
    { label: 'Soft Skills', value: 'Soft Skills' },
    { label: 'Tecnologia', value: 'Tecnologia' },
  ];

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email é obrigatório';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Senha é obrigatória';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Senha deve ter no mínimo 6 caracteres';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Senhas não coincidem';
    }

    if (!formData.interest) {
      newErrors.interest = 'Selecione uma área de interesse';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async (): Promise<void> => {
    if (!validateForm()) {
      return;
    }

    try {
      const userData: UserData = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        interest: formData.interest,
        createdAt: new Date().toISOString(),
        progress: {
          coursesCompleted: 0,
          pathsCompleted: 0,
          totalHours: 0,
        },
      };

      await AsyncStorage.setItem('userData', JSON.stringify(userData));
      Alert.alert('Sucesso', 'Conta criada com sucesso!', [
        {
          text: 'OK',
          onPress: () => onLogin(userData),
        },
      ]);
    } catch (error) {
      Alert.alert('Erro', 'Erro ao criar conta. Tente novamente.');
      console.error(error);
    }
  };

  const updateField = (field: keyof FormData, value: string): void => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: null });
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          padding: 20,
          paddingTop: 40,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Criar Conta</Text>
        <Text style={styles.subtitle}>Preencha seus dados para começar</Text>

        <Text style={styles.label}>Nome Completo</Text>
        <TextInput
          style={[styles.input, errors.name && styles.inputError]}
          placeholder="Seu nome"
          placeholderTextColor={colors.textSecondary}
          value={formData.name}
          onChangeText={(text: string) => updateField('name', text)}
          autoCapitalize="words"
        />
        {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={[styles.input, errors.email && styles.inputError]}
          placeholder="seu@email.com"
          placeholderTextColor={colors.textSecondary}
          value={formData.email}
          onChangeText={(text: string) => updateField('email', text)}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />
        {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

        <Text style={styles.label}>Senha</Text>
        <TextInput
          style={[styles.input, errors.password && styles.inputError]}
          placeholder="Mínimo 6 caracteres"
          placeholderTextColor={colors.textSecondary}
          value={formData.password}
          onChangeText={(text: string) => updateField('password', text)}
          secureTextEntry
          autoCapitalize="none"
        />
        {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

        <Text style={styles.label}>Confirmar Senha</Text>
        <TextInput
          style={[styles.input, errors.confirmPassword && styles.inputError]}
          placeholder="Digite a senha novamente"
          placeholderTextColor={colors.textSecondary}
          value={formData.confirmPassword}
          onChangeText={(text: string) => updateField('confirmPassword', text)}
          secureTextEntry
          autoCapitalize="none"
        />
        {errors.confirmPassword && (
          <Text style={styles.errorText}>{errors.confirmPassword}</Text>
        )}

        <Text style={styles.label}>Área de Interesse</Text>
        <View
          style={{
            marginBottom: errors.interest ? 4 : 16,
          }}
        >
          <RNPickerSelect
            onValueChange={(value: string) => updateField('interest', value)}
            items={interests.slice(1).map((interest) => ({
              label: interest.label,
              value: interest.value,
            }))}
            placeholder={{
              label: 'Selecione uma área de interesse',
              value: '',
            }}
            value={formData.interest}
            style={{
              inputIOS: {
                ...styles.input,
                borderColor: errors.interest ? colors.error : colors.border,
                color: colors.text,
              },
              inputAndroid: {
                ...styles.input,
                borderColor: errors.interest ? colors.error : colors.border,
                color: colors.text,
              },
              placeholder: {
                color: colors.textSecondary,
              },
            }}
          />
        </View>
        {errors.interest && <Text style={styles.errorText}>{errors.interest}</Text>}

        <Button
          title="Criar Conta"
          onPress={handleRegister}
          color={colors.primary}
        />

        <View style={{ marginTop: 12 }}>
          <Button
            title="Já tenho uma conta"
            onPress={() => navigation.goBack()}
            color={colors.primaryLight}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

