import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';


export default function UserItem({ user, onPress }) {
return (
<TouchableOpacity style={styles.item} onPress={() => onPress(user)}>
<View>
<Text style={styles.name}>{user.nome}</Text>
<Text style={styles.email}>{user.email}</Text>
</View>
</TouchableOpacity>
);
}


const styles = StyleSheet.create({
item: {
padding: 12,
borderBottomWidth: 1,
borderColor: '#eee',
backgroundColor: '#fff'
},
name: { fontSize: 16, fontWeight: '600' },
email: { fontSize: 13, color: '#666', marginTop: 4 }
});