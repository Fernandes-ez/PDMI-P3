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
} from 'react-native';
import { styles, colors } from '../../styles/globalStyles';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen({ navigation, onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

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

  const handleLogin = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      // Verificar se existe usuário cadastrado
      const storedData = await AsyncStorage.getItem('userData');
      
      if (storedData) {
        const userData = JSON.parse(storedData);
        // Comparar email e senha (case sensitive para email, não para senha)
        if (userData.email.toLowerCase() === email.toLowerCase() && 
            userData.password === password) {
          // Salvar novamente para garantir persistência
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
            onChangeText={(text) => {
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
            onChangeText={(text) => {
              setPassword(text);
              if (errors.password) setErrors({ ...errors, password: null });
            }}
            secureTextEntry
            autoCapitalize="none"
          />
          {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Entrar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.buttonSecondary]}
            onPress={() => navigation.navigate('Register')}
          >
            <Text style={[styles.buttonText, styles.buttonSecondaryText]}>
              Criar Conta
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

