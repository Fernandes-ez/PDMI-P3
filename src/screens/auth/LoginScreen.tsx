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
  Image,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { styles, colors } from '../../styles/globalStyles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthStackParamList } from '../../navigation/AuthStack';
import { UserData } from '../../types';

type LoginScreenNavigationProp = StackNavigationProp<AuthStackParamList, 'Login'>;

interface LoginScreenProps {
  navigation: LoginScreenNavigationProp;
  onLogin: (userData: UserData) => Promise<void>;
}

interface FormErrors {
  email?: string | null;
  password?: string | null;
}

export default function LoginScreen({ navigation, onLogin }: LoginScreenProps): JSX.Element {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!email.trim()) {
      newErrors.email = 'Email é obrigatório';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email inválido';
    }

    if (!password.trim()) {
      newErrors.password = 'Senha é obrigatória';
    } else if (password.length < 6) {
      newErrors.password = 'Senha deve ter no mínimo 6 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (): Promise<void> => {
    if (!validateForm()) {
      return;
    }

    try {
      const storedData = await AsyncStorage.getItem('userData');
      
      if (storedData) {
        const userData: UserData = JSON.parse(storedData);
        if (userData.email.toLowerCase() === email.toLowerCase() && 
            userData.password === password) {
          await AsyncStorage.setItem('userData', JSON.stringify(userData));
          onLogin(userData);
        } else {
          Alert.alert('Erro', 'Email ou senha inválidos');
        }
      } else {
        Alert.alert(
          'Usuário não encontrado', 
          'Por favor, cadastre-se primeiro criando uma conta.',
          [
            {
              text: 'OK',
              onPress: () => navigation.navigate('Register'),
            },
          ]
        );
      }
    } catch (error) {
      Alert.alert('Erro', 'Erro ao fazer login. Tente novamente.');
      console.error('Erro no login:', error);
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
          justifyContent: 'center',
          padding: 20,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={{ alignItems: 'center', marginBottom: 40 }}>
          <View
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: colors.primary,
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: 16,
            }}
          >
            <Text style={{ fontSize: 40 }}>📚</Text>
          </View>
          <Text style={[styles.title, { fontSize: 32, color: colors.primary }]}>
            SkillUpPlus
          </Text>
          <Text style={[styles.title, { fontSize: 24, marginTop: 4 }]}>
            2030+
          </Text>
          <Text style={[styles.subtitle, { marginTop: 16, textAlign: 'center' }]}>
            Requalificação Profissional para o Futuro
          </Text>
        </View>

        <View>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={[styles.input, errors.email && styles.inputError]}
            placeholder="seu@email.com"
            placeholderTextColor={colors.textSecondary}
            value={email}
            onChangeText={(text: string) => {
              setEmail(text);
              if (errors.email) setErrors({ ...errors, email: null });
            }}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />
          {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={[styles.input, errors.password && styles.inputError]}
            placeholder="••••••"
            placeholderTextColor={colors.textSecondary}
            value={password}
            onChangeText={(text: string) => {
              setPassword(text);
              if (errors.password) setErrors({ ...errors, password: null });
            }}
            secureTextEntry
            autoCapitalize="none"
          />
          {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

          <Button
            title="Entrar"
            onPress={handleLogin}
            color={colors.primary}
          />

          <View style={{ marginTop: 12 }}>
            <Button
              title="Criar Conta"
              onPress={() => navigation.navigate('Register')}
              color={colors.primaryLight}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

