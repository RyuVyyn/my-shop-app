import React from 'react';
import { SafeAreaView, Text, FlatList, StyleSheet } from 'react-native';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const ProductListScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <Text style={styles.title}>Daftar Produk</Text>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <ProductCard product={item} width='100%' />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f4f8ff',
    paddingHorizontal: 10,
  },
  title: {
    paddingTop: 30,
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0d47a1',
    textAlign: 'center',
    marginVertical: 18,
  },
  list: {
    paddingBottom: 24,
  },
});

export default ProductListScreen;
