import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import api from '../services/api';


export default function LoginScreen({ navigation }) {
const [email, setEmail] = useState('');
const [senha, setSenha] = useState('');


async function handleLogin() {
if (!email || !senha) return Alert.alert('Erro', 'Preencha email e senha');
try {
const r = await api.get(`/users?email=${encodeURIComponent(email)}&senha=${encodeURIComponent(senha)}`);
if (r.data && r.data.length === 1) {
const user = r.data[0];
navigation.reset({ index:0, routes:[{ name:'Home', params:{ currentUser: user } }] });
} else {
Alert.alert('Erro', 'Credenciais inválidas');
}
} catch (err) {
console.log(err);
Alert.alert('Erro', 'Falha na conexão');
}
}


return (
<View style={styles.container}>
<Text style={styles.title}>Login</Text>
<TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" />
<TextInput placeholder="Senha" style={styles.input} value={senha} onChangeText={setSenha} secureTextEntry />
<Button title="Entrar" onPress={handleLogin} />
<View style={{height:12}} />
<Button title="Criar conta" onPress={() => navigation.navigate('Register')} />
</View>
);
}


const styles = StyleSheet.create({
container: { flex:1, padding:20, justifyContent:'center' },
title: { fontSize:24, marginBottom:20, textAlign:'center' },
input: { borderWidth:1, borderColor:'#ccc', padding:10, marginBottom:12, borderRadius:6 }
});