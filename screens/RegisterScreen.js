import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import api from '../services/api';

export default function RegisterScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [expoToken, setExpoToken] = useState(null);

  useEffect(() => {
    registerForPushNotificationsAsync()
      .then(token => setExpoToken(token))
      .catch(() => {});
  }, []);

  async function registerForPushNotificationsAsync() {
    let token;

    if (Device.isDevice) {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== 'granted') {
        Alert.alert('Erro', 'Permita as notificações para continuar.');
        return null;
      }

      const tokenData = await Notifications.getExpoPushTokenAsync();
      token = tokenData.data;
    } else {
      Alert.alert(
        'Atenção',
        'Notificações push só funcionam em dispositivo físico.'
      );
      return null;
    }

    return token;
  }

  async function handleRegister() {
    if (!nome || !email || !senha) {
      Alert.alert('Erro', 'Preencha todos os campos.');
      return;
    }

    const payload = { nome, email, senha, expoToken };

    try {
      await api.post('/users', payload);
      Alert.alert('Sucesso', 'Conta criada!');
      navigation.navigate('Login');
    } catch (err) {
      console.log(err);
      Alert.alert('Erro', 'Falha ao criar a conta.');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Criar Conta</Text>

      <TextInput
        placeholder="Nome"
        style={styles.input}
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <TextInput
        placeholder="Senha"
        style={styles.input}
        value={senha}
        secureTextEntry
        onChangeText={setSenha}
      />

      <Button title="Registrar" onPress={handleRegister} />

      <View style={{ height: 12 }} />

      <Button
        title="Já tenho conta"
        onPress={() => navigation.navigate('Login')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, marginBottom: 20, textAlign: 'center' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 6,
    marginBottom: 12,
  },
});
