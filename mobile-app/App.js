import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Alert } from 'react-native';
import axios from 'axios';

// IMPORTANT: Replace with your PC's IP if running on physical phone
const API_URL = 'http://127.0.0.1:8000/api'; 

export default function App() {
  const [token, setToken] = useState(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      const res = await axios.post(`${API_URL}/login/`, { username, password });
      setToken(res.data.access);
    } catch (e) { Alert.alert('Error', 'Login failed'); }
  };

  const swipe = async (type) => {
    try {
      const res = await axios.post(`${API_URL}/ops/swipe/`, { type }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      Alert.alert('Success', res.data.status);
    } catch (e) { Alert.alert('Error', e.response?.data?.error || 'Failed'); }
  };

  if (!token) return (
    <View style={styles.container}>
      <Text style={styles.title}>Gym Member App</Text>
      <TextInput style={styles.input} placeholder="Username" onChangeText={setUsername} />
      <TextInput style={styles.input} placeholder="Password" secureTextEntry onChangeText={setPassword} />
      <Button title="Login" onPress={handleLogin} />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome, {username}!</Text>
      <View style={{ marginVertical: 10 }}>
        <Button title="SWIPE IN (ENTER)" color="green" onPress={() => swipe('IN')} />
      </View>
      <View style={{ marginVertical: 10 }}>
        <Button title="SWIPE OUT (EXIT)" color="red" onPress={() => swipe('OUT')} />
      </View>
      <Button title="Logout" onPress={() => setToken(null)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 15, borderRadius: 5, backgroundColor: 'white' }
});