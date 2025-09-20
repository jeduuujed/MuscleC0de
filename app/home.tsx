import React from 'react';
import { ScrollView, Text, StyleSheet, TouchableOpacity, View, Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { auth } from '../config/firebaseConfig';
import { signOut } from 'firebase/auth';

export default function Home() {
  const router = useRouter();

  // Logout
  const handleLogout = () => signOut(auth);

  // Email support
  const emailSupport = () => Linking.openURL('mailto:support@yourstore.com');

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      {/* 🔑 Logout button */}
      <TouchableOpacity style={styles.logout} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      {/* 🔑 Card: Products */}
      <View style={styles.card}>
        <Text style={styles.heading}>Store</Text>
        <Text style={styles.text}>The brand that will not fail you</Text>

        {/* ✅ Go to products page */}
        <TouchableOpacity style={styles.button} onPress={() => router.push('/products')}>
          <Text style={styles.buttonText}>Go to Products</Text>
        </TouchableOpacity>
      </View>

      {/* 🔑 Card: Wishlist */}
      <View style={styles.card}>
        <Text style={styles.heading}>Wishlist</Text>
        

        <TouchableOpacity style={styles.button} onPress={() => router.push('/wishlist')}>
          <Text style={styles.buttonText}>View Wishlist</Text>
        </TouchableOpacity>
      </View>

      {/* 🔑 Card: Support */}
      <View style={styles.card}>
        <Text style={styles.heading}>24/7 Customer Support</Text>

        <TouchableOpacity style={styles.button} onPress={emailSupport}>
          <Text style={styles.buttonText}>Email Support</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const PRIMARY = '#4A90E2';

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f0f4f8' },
  logout: {
    alignSelf: 'flex-end',
    backgroundColor: '#ff4d4d',
    padding: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    marginBottom: 20,
  },
  logoutText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 20, marginBottom: 15, elevation: 2 },
  heading: { fontSize: 20, fontWeight: 'bold', color: PRIMARY, marginBottom: 6 },
  text: { fontSize: 16, color: '#444', lineHeight: 22, marginBottom: 10 },
  button: { backgroundColor: PRIMARY, padding: 10, borderRadius: 8, alignSelf: 'flex-start' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
