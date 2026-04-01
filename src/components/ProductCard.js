// components/ProductCard.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, updateQuantity } from '../store/cartSlice';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const cartItem = items.find((item) => item.id === product.id);

  const formatRupiah = (amount) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
    }).format(amount);

  const decrement = () => {
    if (cartItem && cartItem.quantity > 1) {
      dispatch(updateQuantity({ id: product.id, quantity: cartItem.quantity - 1 }));
    }
  };

  const increment = () => {
    if (cartItem) {
      dispatch(updateQuantity({ id: product.id, quantity: cartItem.quantity + 1 }));
    } else {
      dispatch(addItem(product));
    }
  };

  return (
    <View style={[styles.card, styles.cardRow]}>
      <View style={styles.cardInfo}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>{formatRupiah(product.price)}</Text>
        <Text style={styles.stockText}>Stok tersedia: {product.stock ?? 'unlimited'}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity
          onPress={decrement}
          style={[styles.qtyButton, !cartItem || cartItem.quantity <= 1 ? styles.qtyButtonDisabled : null]}
          disabled={!cartItem || cartItem.quantity <= 1}
        >
          <Text style={styles.qtyButtonText}>-</Text>
        </TouchableOpacity>
        <Text style={styles.quantity}>{cartItem ? cartItem.quantity : 0}</Text>
        <TouchableOpacity onPress={increment} style={styles.qtyButton}>
          <Text style={styles.qtyButtonText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    margin: 8,
    flex: 1,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#bbdefb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0d47a1',
    textAlign: 'center',
    marginBottom: 8,
  },
  price: {
    fontSize: 14,
    color: '#1976d2',
    marginBottom: 8,
  },
  addedText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#0d47a1',
    marginBottom: 8,
  },
  stockText: {
    fontSize: 12,
    color: '#1976d2',
    marginBottom: 8,
  },
  btn: {
    backgroundColor: '#1976d2',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  btnAdded: {
    backgroundColor: '#0d47a1',
  },
  btnText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardInfo: {
    flex: 1,
    marginRight: 12,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  qtyButton: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#1976d2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyButtonDisabled: {
    backgroundColor: '#90caf9',
  },
  qtyButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  quantity: {
    width: 28,
    textAlign: 'center',
    color: '#0d47a1',
    fontWeight: '700',
    marginHorizontal: 8,
  },
});

export default ProductCard;
