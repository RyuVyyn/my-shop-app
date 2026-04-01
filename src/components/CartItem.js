// CartItem.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const CartItem = ({ item, onRemove, onQuantityChange }) => {
  const formatRupiah = (amount) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
    }).format(amount);

  const decrement = () => {
    if (item.quantity > 1) {
      onQuantityChange(item.id, item.quantity - 1);
    }
  };

  const increment = () => {
    onQuantityChange(item.id, item.quantity + 1);
  };

  return (
    <View style={styles.item}>
      <View style={styles.details}>
        <Text style={styles.name}>{item.name}</Text>
        <View style={styles.qtyRow}>
          <TouchableOpacity style={styles.qtyButton} onPress={decrement}>
            <Text style={styles.qtyButtonText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.quantity}>{item.quantity}</Text>
          <TouchableOpacity style={styles.qtyButton} onPress={increment}>
            <Text style={styles.qtyButtonText}>+</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.price}>{formatRupiah(item.price * item.quantity)}</Text>
      </View>
      <TouchableOpacity onPress={() => onRemove(item.id)} style={styles.removeBtn}>
        <Text style={styles.removeText}>Hapus</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    padding: 14,
    marginVertical: 8,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#bbdefb',
  },
  details: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0d47a1',
    marginBottom: 8,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  qtyButton: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: '#1976d2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  quantity: {
    width: 40,
    textAlign: 'center',
    fontSize: 16,
    color: '#0d47a1',
    fontWeight: '700',
  },
  price: {
    fontSize: 14,
    color: '#0d47a1',
    fontWeight: 'bold',
  },
  removeBtn: {
    backgroundColor: '#d32f2f',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginLeft: 10,
  },
  removeText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
});

export default CartItem;
