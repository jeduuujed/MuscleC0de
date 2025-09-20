import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { allProducts } from './data';

export default function ProductDetail() {
  const { id } = useLocalSearchParams();
  const product = allProducts.find((p) => p.id === id);

  if (!product) {
    return (
      <View style={styles.center}>
        <Text style={{ fontSize: 18 }}>Product not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.category}>Category: {product.category}</Text>
      <Text style={styles.description}>{product.description}</Text>

      <Text style={styles.reviewTitle}>Reviews:</Text>
      {product.reviews.map((r, i) => (
        <Text key={i} style={styles.review}>• {r}</Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f0f4f8' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  name: { fontSize: 26, fontWeight: 'bold', marginBottom: 10, color: '#4A90E2' },
  category: { fontSize: 16, color: '#666', marginBottom: 10 },
  description: { fontSize: 18, marginBottom: 20, color: '#333' },
  reviewTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  review: { fontSize: 16, color: '#444', marginBottom: 6 },
});
