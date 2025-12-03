import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Alert, Modal, TextInput, Button, StyleSheet } from 'react-native';
import axios from 'axios';
import api from '../services/api';   // seu json-server

export default function HomeScreen({ route }) {
  const { currentUser } = route.params;
  
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [message, setMessage] = useState('');

  // --------------------------------------
  //  BUSCAR OS USUÁRIOS DO JSON-SERVER
  // --------------------------------------
  async function loadUsers() {
    try {
      const r = await api.get('/users');
      setUsers(r.data || []);
    } catch (err) {
      console.log(err);
      Alert.alert("Erro", "Falha ao buscar usuários");
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  // abre o modal
  function openModal(user) {
    setSelectedUser(user);
    setMessage('');
    setModalVisible(true);
  }

  // --------------------------------------
  //  ENVIAR NOTIFICAÇÃO VIA EXPO
  // --------------------------------------
  async function sendPush() {
    if (!selectedUser?.expoToken) {
      return Alert.alert("Erro", "Usuário não possui token de notificação.");
    }

    if (!message) {
      return Alert.alert("Erro", "Digite uma mensagem.");
    }

    const payload = {
      to: selectedUser.expoToken,
      title: `Mensagem de ${currentUser?.nome || 'Equipe'}`,
      body: message,
    };

    try {
      await axios.post("https://exp.host/--/api/v2/push/send", payload);
      Alert.alert("Sucesso", "Notificação enviada!");
      setModalVisible(false);
    } catch (err) {
      console.log(err?.response?.data || err);
      Alert.alert("Erro", "Não foi possível enviar a notificação.");
    }
  }

  // --------------------------------------
  //  COMPONENTE DE LISTA
  // --------------------------------------
  const UserItem = ({ user, onPress }) => (
    <View style={{ padding: 16, borderBottomWidth: 1, borderColor: "#ddd" }}>
      <Text style={{ fontSize: 16 }}>{user.nome}</Text>
      <Button title="Enviar mensagem" onPress={() => onPress(user)} />
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Bem-vindo(a), {currentUser?.nome}</Text>
      </View>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <UserItem user={item} onPress={openModal} />
        )}
      />

      {/* MODAL */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={{ flex: 1, padding: 20 }}>
          <Text style={{ fontSize: 20, marginBottom: 10 }}>
            Enviar notificação para
          </Text>

          <Text style={{ fontSize: 18, fontWeight: "600", marginBottom: 20 }}>
            {selectedUser?.nome}
          </Text>

          <TextInput
            placeholder="Mensagem"
            multiline
            style={styles.textArea}
            value={message}
            onChangeText={setMessage}
          />

          <Button title="Enviar" onPress={sendPush} />

          <View style={{ height: 10 }} />

          <Button title="Cancelar" onPress={() => setModalVisible(false)} />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 16,
    backgroundColor: "#f8f8f8",
  },
  headerText: {
    fontSize: 18,
    fontWeight: "600",
  },
  textArea: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 6,
    height: 120,
    marginBottom: 12,
  },
});
