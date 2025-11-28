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

export default function RegisterScreen({ navigation, onLogin }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    interest: '',
  });
  const [errors, setErrors] = useState({});

  const interests = [
    { label: 'Selecione uma área', value: '' },
    { label: 'Inteligência Artificial', value: 'IA' },
    { label: 'Gestão', value: 'Gestão' },
    { label: 'Sustentabilidade', value: 'Sustentabilidade' },
    { label: 'Soft Skills', value: 'Soft Skills' },
    { label: 'Tecnologia', value: 'Tecnologia' },
  ];

  const validateForm = () => {
    const newErrors = {};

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

  const handleRegister = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      const userData = {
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

  const updateField = (field, value) => {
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
          onChangeText={(text) => updateField('name', text)}
          autoCapitalize="words"
        />
        {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={[styles.input, errors.email && styles.inputError]}
          placeholder="seu@email.com"
          placeholderTextColor={colors.textSecondary}
          value={formData.email}
          onChangeText={(text) => updateField('email', text)}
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
          onChangeText={(text) => updateField('password', text)}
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
          onChangeText={(text) => updateField('confirmPassword', text)}
          secureTextEntry
          autoCapitalize="none"
        />
        {errors.confirmPassword && (
          <Text style={styles.errorText}>{errors.confirmPassword}</Text>
        )}

        <Text style={styles.label}>Área de Interesse</Text>
        <View
          style={[
            styles.input,
            {
              padding: 0,
              marginBottom: errors.interest ? 4 : 16,
              borderColor: errors.interest ? colors.error : colors.border,
            },
          ]}
        >
          <View style={{ padding: 14 }}>
            <Text style={{ color: formData.interest ? colors.text : colors.textSecondary }}>
              {interests.find((i) => i.value === formData.interest)?.label ||
                'Selecione uma área'}
            </Text>
          </View>
        </View>
        {errors.interest && <Text style={styles.errorText}>{errors.interest}</Text>}
        
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 16 }}>
          {interests.slice(1).map((interest) => (
            <TouchableOpacity
              key={interest.value}
              onPress={() => updateField('interest', interest.value)}
              style={{
                backgroundColor:
                  formData.interest === interest.value ? colors.primary : colors.surface,
                padding: 10,
                borderRadius: 8,
                margin: 4,
                borderWidth: 1,
                borderColor:
                  formData.interest === interest.value ? colors.primary : colors.border,
              }}
            >
              <Text
                style={{
                  color:
                    formData.interest === interest.value ? colors.white : colors.text,
                  fontSize: 12,
                }}
              >
                {interest.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.button} onPress={handleRegister}>
          <Text style={styles.buttonText}>Criar Conta</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.buttonSecondary]}
          onPress={() => navigation.goBack()}
        >
          <Text style={[styles.buttonText, styles.buttonSecondaryText]}>
            Já tenho uma conta
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

