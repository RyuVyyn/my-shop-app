// screens/CartScreen.js
import React from 'react';
import { SafeAreaView, FlatList, Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart, removeItem, updateQuantity } from '../store/cartSlice';
import CartItem from '../components/CartItem';

const CartScreen = () => {
  const dispatch = useDispatch();
  const items = useSelector(state => state.cart.items);
  const total = useSelector(state => state.cart.total);
  const itemCount = useSelector(state => state.cart.itemCount);

  const formatRupiah = (amount) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
    }).format(amount);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Text style={styles.title}>Keranjang ({itemCount} item)</Text>
      <FlatList
        data={items}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <CartItem
            item={item}
            onRemove={(id) => dispatch(removeItem(id))}
            onQuantityChange={(id, qty) => dispatch(updateQuantity({ id, quantity: qty }))}
          />
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>Keranjang kosong, tambahkan produk.</Text>}
      />
      <View style={styles.footer}>
        <Text style={styles.total}>Total: {formatRupiah(total)}</Text>
        <TouchableOpacity
          style={styles.clearBtn}
          onPress={() => dispatch(clearCart())}
          disabled={items.length === 0}
        >
          <Text style={styles.clearText}>Kosongkan Keranjang</Text>
        </TouchableOpacity>
      </View>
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
    marginVertical: 16,
  },
  list: {
    paddingBottom: 16,
  },
  empty: {
    textAlign: 'center',
    color: '#1976d2',
    fontSize: 16,
    marginTop: 40,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#bbdefb',
    paddingVertical: 16,
    paddingHorizontal: 12,
    backgroundColor: '#ffffff',
  },
  total: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0d47a1',
    marginBottom: 12,
    textAlign: 'center',
  },
  clearBtn: {
    backgroundColor: '#0d47a1',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  clearText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default CartScreen;